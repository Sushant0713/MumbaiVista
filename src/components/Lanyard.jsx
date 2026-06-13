/* eslint-disable react/no-unknown-property */
'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, extend, useFrame } from '@react-three/fiber';
import { useGLTF, useTexture, Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';

import cardGLB from './card.glb';
import lanyard from './lanyard.png';

import * as THREE from 'three';
import './Lanyard.css';

extend({ MeshLineGeometry, MeshLineMaterial });

// 1x1 transparent pixel — lets useTexture be called unconditionally when a
// front/back image isn't supplied.
const BLANK_PIXEL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==';

// The card model's front face is UV-mapped to the LEFT half of the texture
// atlas and the back face to the RIGHT half (measured from card.glb). Each
// custom image is composited into its own half so the two faces render
// independently, aspect-preserving (no stretching).
const FRONT_UV_RECT = { x: 0, y: 0, w: 0.5, h: 0.755 };
const BACK_UV_RECT = { x: 0.5, y: 0, w: 0.5, h: 0.757 };

export default function Lanyard({
  position = [0, 0, 30],
  gravity = [0, -40, 0],
  fov = 20,
  transparent = true,
  frontImage = null,
  backImage = null,
  imageFit = 'cover',
  lanyardImage = null,
  lanyardWidth = 1,
  isMobileView = false,
  dragOffset = { x: 0, y: 0 },
  containerSize = { width: 0, height: 0 },
  cardSize = { width: 0, height: 0 }
}) {
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="lanyard-wrapper">
      <Canvas
        camera={{ position: position, fov: fov }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: transparent }}
        onCreated={({ gl }) => gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)}
      >
        <ambientLight intensity={Math.PI} />
        <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
          <Band
            isMobile={isMobile}
            frontImage={frontImage}
            backImage={backImage}
            imageFit={imageFit}
            lanyardImage={lanyardImage}
            lanyardWidth={lanyardWidth}
            isMobileView={isMobileView}
            dragOffset={dragOffset}
            containerSize={containerSize}
            cardSize={cardSize}
          />
        </Physics>
        <Environment blur={0.75}>
          <Lightformer
            intensity={2}
            color="white"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={10}
            color="white"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}

function Band({
  maxSpeed = 50,
  minSpeed = 0,
  isMobile = false,
  frontImage = null,
  backImage = null,
  imageFit = 'cover',
  lanyardImage = null,
  lanyardWidth = 1,
  isMobileView = false,
  dragOffset = { x: 0, y: 0 },
  containerSize = { width: 0, height: 0 },
  cardSize = { width: 0, height: 0 }
}) {
  const band = useRef(),
    fixed = useRef(),
    j1 = useRef(),
    j2 = useRef(),
    j3 = useRef(),
    card = useRef();
  
  const formBand = useRef();
  const formP0 = useRef(null);
  const formP1 = useRef(null);
  const formP2 = useRef(null);
  const formP3 = useRef(null);

  const [formCurve] = useState(
    () =>
      new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
  );

  const vec = new THREE.Vector3(),
    ang = new THREE.Vector3(),
    rot = new THREE.Vector3(),
    dir = new THREE.Vector3();
  const segmentProps = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 4, linearDamping: 4 };
  const { nodes, materials } = useGLTF(cardGLB);
  const texture = useTexture(lanyardImage || lanyard);
  
  // useTexture must be called unconditionally; use a blank pixel when an image
  // isn't supplied for a given face, then skip compositing it below.
  const frontTex = useTexture(frontImage || BLANK_PIXEL);
  const backTex = useTexture(backImage || BLANK_PIXEL);

  // Composite the front/back images into the card's texture atlas (front = left
  // half, back = right half). Each image is drawn aspect-preserving (no stretch).
  const cardMap = useMemo(() => {
    const baseMap = materials.base.map;
    if (!frontImage && !backImage) return baseMap;

    const baseImg = baseMap.image;
    const W = baseImg.width;
    const H = baseImg.height;
    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    if (!ctx) return baseMap;
    // Keep the original baked atlas for the card edges and any untouched face.
    ctx.drawImage(baseImg, 0, 0, W, H);

    const drawFitted = (img, rect) => {
      const rx = rect.x * W;
      const ry = rect.y * H;
      const rw = rect.w * W;
      const rh = rect.h * H;
      const pick = imageFit === 'contain' ? Math.min : Math.max;
      const scale = pick(rw / img.width, rh / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      const dx = rx + (rw - dw) / 2;
      const dy = ry + (rh - dh) / 2;
      ctx.save();
      ctx.beginPath();
      ctx.rect(rx, ry, rw, rh);
      ctx.clip();
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.restore();
    };

    if (frontImage && frontTex.image) drawFitted(frontTex.image, FRONT_UV_RECT);
    if (backImage && backTex.image) drawFitted(backTex.image, BACK_UV_RECT);

    const composite = new THREE.CanvasTexture(canvas);
    composite.colorSpace = THREE.SRGBColorSpace;
    composite.flipY = baseMap.flipY;
    composite.anisotropy = 16;
    composite.needsUpdate = true;
    return composite;
  }, [frontImage, backImage, imageFit, frontTex, backTex, materials.base.map]);
  
  const [curve] = useState(
    () =>
      new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()])
  );
  const [dragged, drag] = useState(false);
  const [hovered, hover] = useState(false);

  const segmentLength = isMobileView ? 0.3 : 1;
  useRopeJoint(fixed, j1, [[0, 0, 0], [0, 0, 0], segmentLength]);
  useRopeJoint(j1, j2, [[0, 0, 0], [0, 0, 0], segmentLength]);
  useRopeJoint(j2, j3, [[0, 0, 0], [0, 0, 0], segmentLength]);
  useSphericalJoint(j3, card, [
    [0, 0, 0],
    [0, 2.13, 0]
  ]);

  useEffect(() => {
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => void (document.body.style.cursor = 'auto');
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (isMobileView && containerSize.width && containerSize.height) {
      const { width: vpW, height: vpH } = state.viewport;
      const ndcX = (2 * dragOffset.x) / containerSize.width;
      const ndcY = -0.04 - (2 * dragOffset.y) / containerSize.height;
      const threeX = ndcX * (vpW / 2);
      const threeY = ndcY * (vpH / 2);
      const cardVpH = (cardSize.height / containerSize.height) * vpH;
      
      const anchorX = threeX;
      const anchorY = threeY - cardVpH / 2;
      const anchorZ = 0;
      
      fixed.current?.setTranslation({ x: anchorX, y: anchorY, z: anchorZ });
      [j1, j2, j3, card, fixed].forEach(ref => ref.current?.wakeUp());

      // CONTACT FORM STRING CALCULATION
      // P0: String anchor point shifted lower to avoid overlapping bg text "ENQUIRY"
      // Slides horizontally to follow the card, creating an elastic diagonal swing!
      const targetP0 = new THREE.Vector3(threeX * 0.75, vpH * 0.32, 0);

      // P3: Top center slot of the contact form card
      const targetP3 = new THREE.Vector3(threeX, threeY + cardVpH / 2, 0);

      // Dynamic sag/slack simulation
      const maxLen = 2.2;
      const dist = targetP0.distanceTo(targetP3);
      const slack = Math.max(0, maxLen - dist);
      const sag = slack * 0.45;

      // Define target control points in between with sag
      const targetP1 = new THREE.Vector3(
        targetP0.x + 0.3 * (targetP3.x - targetP0.x),
        targetP0.y + 0.3 * (targetP3.y - targetP0.y) - sag,
        0
      );
      const targetP2 = new THREE.Vector3(
        targetP0.x + 0.7 * (targetP3.x - targetP0.x),
        targetP0.y + 0.7 * (targetP3.y - targetP0.y) - sag,
        0
      );

      // Initialize refs if null
      if (!formP0.current) formP0.current = new THREE.Vector3().copy(targetP0);
      if (!formP1.current) formP1.current = new THREE.Vector3().copy(targetP1);
      if (!formP2.current) formP2.current = new THREE.Vector3().copy(targetP2);
      if (!formP3.current) formP3.current = new THREE.Vector3().copy(targetP3);

      // Lerp points for smooth inertial drag and trailing lag
      formP0.current.lerp(targetP0, delta * 15);
      formP1.current.lerp(targetP1, delta * 7);
      formP2.current.lerp(targetP2, delta * 7);
      formP3.current.lerp(targetP3, delta * 15);

      // Update the curve points
      formCurve.points[0].copy(formP0.current);
      formCurve.points[1].copy(formP1.current);
      formCurve.points[2].copy(formP2.current);
      formCurve.points[3].copy(formP3.current);

      if (formBand.current) {
        formBand.current.geometry.setPoints(formCurve.getPoints(isMobile ? 16 : 32));
        if (formBand.current.material) {
          const baseWidth = lanyardWidth * 0.16;
          const currentDist = formP0.current.distanceTo(formP3.current);
          const stretchRatio = Math.max(1, currentDist / 1.5);
          formBand.current.material.lineWidth = baseWidth / Math.sqrt(stretchRatio);
        }
      }
    }

    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach(ref => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({ x: vec.x - dragged.x, y: vec.y - dragged.y, z: vec.z - dragged.z });
    }
    if (fixed.current) {
      [j1, j2].forEach(ref => {
        if (!ref.current.lerped) ref.current.lerped = new THREE.Vector3().copy(ref.current.translation());
        const clampedDistance = Math.max(0.1, Math.min(1, ref.current.lerped.distanceTo(ref.current.translation())));
        ref.current.lerped.lerp(
          ref.current.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });
      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped);
      curve.points[2].copy(j1.current.lerped);
      curve.points[3].copy(fixed.current.translation());
      band.current.geometry.setPoints(curve.getPoints(isMobile ? 16 : 32));
      
      if (band.current && band.current.material) {
        const baseWidth = isMobileView ? lanyardWidth * 0.18 : lanyardWidth;
        const pFixed = fixed.current.translation();
        const pJ3 = j3.current.translation();
        const currentDist = new THREE.Vector3(pFixed.x, pFixed.y, pFixed.z).distanceTo(
          new THREE.Vector3(pJ3.x, pJ3.y, pJ3.z)
        );
        const normalLen = isMobileView ? 0.9 : 3.0;
        const stretchRatio = Math.max(1, currentDist / normalLen);
        band.current.material.lineWidth = baseWidth / Math.sqrt(stretchRatio);
      }

      ang.copy(card.current.angvel());
      rot.copy(card.current.rotation());
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z });
    }
  });

  curve.curveType = 'chordal';
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;

  const groupX = isMobileView ? 0 : (isMobile ? 0 : 2.8);
  const groupY = isMobileView ? 0 : 4.0;

  const j1Pos = isMobileView ? 0.25 : 0.5;
  const j2Pos = isMobileView ? 0.5 : 1.0;
  const j3Pos = isMobileView ? 0.75 : 1.5;
  const cardPos = isMobileView ? 1.0 : 2.0;

  return (
    <>
      <group position={[groupX, groupY, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[j1Pos, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[j2Pos, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[j3Pos, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[cardPos, 0, 0]} ref={card} {...segmentProps} type={dragged ? 'kinematicPosition' : 'dynamic'}>
          <CuboidCollider args={[1.14, 1.6, 0.01]} />
          <group
            scale={3.04}
            position={[0, -1.7, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={e => (e.target.releasePointerCapture(e.pointerId), drag(false))}
            onPointerDown={e => (
              e.target.setPointerCapture(e.pointerId),
              drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())))
            )}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                map={cardMap}
                map-anisotropy={16}
                clearcoat={isMobile ? 0 : 1}
                clearcoatRoughness={0.15}
                roughness={0.9}
                metalness={0.8}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          useMap
          map={texture}
          repeat={[-4, 1]}
          lineWidth={isMobileView ? lanyardWidth * 0.18 : lanyardWidth}
        />
      </mesh>
      {isMobileView && (
        <mesh ref={formBand}>
          <meshLineGeometry />
          <meshLineMaterial
            color="#ffffff"
            opacity={0.45}
            transparent={true}
            depthTest={false}
            resolution={isMobile ? [1000, 2000] : [1000, 1000]}
            lineWidth={isMobileView ? lanyardWidth * 0.16 : lanyardWidth * 1.3}
          />
        </mesh>
      )}
    </>
  );
}

// Preload the card model to ensure fast loading times when mounted
useGLTF.preload(cardGLB);
