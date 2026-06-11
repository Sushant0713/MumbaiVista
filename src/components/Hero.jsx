import { useState, useEffect } from 'react'
import Navbar from './Navbar'

// Import images from assets relative to the components folder
import backgroundImage from '../assets/HeroPNGs/Background.png'
import buildingsImage from '../assets/HeroPNGs/Buildings.png'
import mainBuildingImage from '../assets/HeroPNGs/MainBuilding.png'
import realEstateTextImg from '../assets/HeroPNGs/realestate_text.png'

// MainBuilding.png uses the full canvas height; Buildings.png places the same
// towers in the lower ~43% — scale from the bottom so both layers align.
// Increase scene scale so the skyline fills the viewport similar to reference
const SCENE_SCALE = 1.05
// Make the landmark building larger to better match the reference crop
const MAIN_BUILDING_FIT = 1.2

function Hero({ onContentLoaded }) {
  const [imagesLoaded, setImagesLoaded] = useState(false)
  const [progress, setProgress] = useState(0)
  
  // Animation triggers
  const [showBuildings, setShowBuildings] = useState(false)
  const [showMainBuilding, setShowMainBuilding] = useState(false)
  const [showContent, setShowContent] = useState(false)

  // Mouse parallax position
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  // 1. Preload images
  useEffect(() => {
    const images = [backgroundImage, buildingsImage, mainBuildingImage, realEstateTextImg]
    let loadedCount = 0

    images.forEach((src) => {
      const img = new Image()
      img.src = src
      img.onload = () => {
        loadedCount++
        setProgress(Math.round((loadedCount / images.length) * 100))
        if (loadedCount === images.length) {
          setTimeout(() => {
            setImagesLoaded(true)
          }, 800) // Smooth buffer for loader
        }
      }
      img.onerror = () => {
        // Fallback in case of loading error
        loadedCount++
        setProgress(Math.round((loadedCount / images.length) * 100))
        if (loadedCount === images.length) {
          setImagesLoaded(true)
        }
      }
    })
  }, [])

  // 2. Trigger sequential animations after images are loaded
  useEffect(() => {
    if (imagesLoaded) {
      // Step 1: Buildings slide up
      const t1 = setTimeout(() => setShowBuildings(true), 200)
      // Step 2: Main building slides up
      const t2 = setTimeout(() => setShowMainBuilding(true), 900)
      // Step 3: Text and header fade in
      const t3 = setTimeout(() => {
        setShowContent(true)
        if (onContentLoaded) onContentLoaded(true)
      }, 1600)

      return () => {
        clearTimeout(t1)
        clearTimeout(t2)
        clearTimeout(t3)
      }
    }
  }, [imagesLoaded, onContentLoaded])

  // 3. Listen to mouse movement for 3D parallax effect
  useEffect(() => {
    if (!imagesLoaded) return

    const handleMouseMove = (e) => {
      // Calculate offset relative to window center (-0.5 to 0.5)
      const x = e.clientX / window.innerWidth - 0.5
      const y = e.clientY / window.innerHeight - 0.5
      setMousePos({ x, y })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [imagesLoaded])

  return (
    <>
      {/* ================= PRELOADER LOADING SCREEN ================= */}
      <div 
        className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 transition-all duration-1000 ease-in-out ${
          imagesLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <div className="text-center px-4">
          <div className="relative w-64 h-1 bg-slate-900 rounded-full overflow-hidden mx-auto shadow-inner">
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-3 text-slate-500 text-xs font-mono tracking-wider">
            {progress}% Loaded
          </div>
        </div>
      </div>

      {/* ================= HERO PARALLAX SCENE CONTAINER ================= */}
      <section className="relative w-full h-screen overflow-hidden bg-black select-none">

        {/* ── NAVBAR ── */}
        <Navbar visible={showContent} />

        {/* 1. Background — full-bleed cover fills the entire viewport */}
        <div className="absolute inset-0 w-full h-full">
          <img
            src={backgroundImage}
            alt="Sky Background"
            className="absolute inset-0 w-full h-full object-cover object-[center_250%] pointer-events-none brightness-100"
          />
        </div>

        {/*
          2 & 3: Buildings + MainBuilding share one scene container so they stay
          pixel-aligned. MainBuilding gets an extra bottom-anchored scale so its
          taller artwork matches the skyline slot in Buildings.png.
        */}
        <div
          className="absolute bottom-0 left-1/2 pointer-events-none"
          style={{
            width: '98vw',
            height: '100vh',
            transformOrigin: 'bottom center',
            transform: `translateX(-50%) scale(${SCENE_SCALE})`,
          }}
        >
          {/* 2. Buildings Skyline */}
          <div
            className="absolute inset-0"
            style={{
              transform: `translate3d(${mousePos.x * -10}px, ${showBuildings ? '0px' : '120%'}, 0)`,
              opacity: showBuildings ? 1 : 0,
              transition: 'transform 1800ms cubic-bezier(0.16,1,0.3,1), opacity 800ms ease',
            }}
          >
            <img
              src={buildingsImage}
              alt="City Buildings Skyline"
              className="w-[100%] h-[110%] object-fill pointer-events-none brightness-[1.6]"
            />
          </div>

          {/* 3. Main Landmark Building — scaled to match Buildings skyline slot */}
          <div
            className="absolute inset-0"
            style={{
              transformOrigin: 'bottom center',
              transform: `translate3d(${mousePos.x * -18}px, ${showMainBuilding ? '0px' : '120%'}, 0) scale(${MAIN_BUILDING_FIT})`,
              opacity: showMainBuilding ? 1 : 0,
              transition: 'transform 1800ms cubic-bezier(0.16,1,0.3,1), opacity 800ms ease',
            }}
          >
            <img
              src={mainBuildingImage}
              alt="Main Tower"
              className="w-[60%] h-[132%] object-contain mx-auto pointer-events-none brightness-[1.5]"
            />
          </div>
        </div>

        {/* ── Text Overlay (REAL ESTATE IN MUMBAI Image) ── */}
        <div 
          className={`absolute left-4 md:left-8 lg:left-12 top-[24%] md:top-[20%] z-20 max-w-[280px] sm:max-w-[360px] md:max-w-[480px] lg:max-w-[620px] select-none pointer-events-auto transition-all duration-1000 ease-out
            ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <img
            src={realEstateTextImg}
            alt="Real Estate in Mumbai"
            className="w-full h-auto object-contain pointer-events-none filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.7)]"
          />

          {/* View Property Button */}
          <div className="mt-8 md:mt-10">
            <a
              href="#properties"
              className="inline-flex items-center gap-3 px-6 py-3 border border-gold-ref/40 rounded-full text-[10px] md:text-[11px] font-bold tracking-[0.2em] text-white uppercase transition-all duration-300 hover:border-gold-ref hover:bg-gold-ref/10 group"
            >
              {/* Circular play icon */}
              <span className="relative flex items-center justify-center w-6.5 h-6.5 rounded-full border border-gold-ref/70 group-hover:scale-105 transition-transform duration-300">
                <svg className="w-2.5 h-2.5 text-gold-ref fill-current ml-0.5" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </span>
              <span>View Property</span>
            </a>
          </div>
        </div>

        {/* Subtle bottom vignette to ground the scene */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/50 to-transparent z-10 pointer-events-none" />
      </section>
    </>
  )
}

export default Hero
