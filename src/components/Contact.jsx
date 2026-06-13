import { useState, useRef, useEffect, useMemo } from 'react'
import Lanyard from './Lanyard'

// Custom hook to generate crisp high-DPI canvas textures for the 3D card faces
function useCardTextures() {
  const [textures, setTextures] = useState({ front: null, back: null })

  useEffect(() => {
    // Front Canvas
    const canvasF = document.createElement('canvas')
    canvasF.width = 512
    canvasF.height = 724
    const ctxF = canvasF.getContext('2d')
    if (ctxF) {
      // Background slate-50
      ctxF.fillStyle = '#f8fafc'
      ctxF.fillRect(0, 0, 512, 724)

      // Outer border slate-200
      ctxF.strokeStyle = '#e2e8f0'
      ctxF.lineWidth = 12
      ctxF.strokeRect(6, 6, 500, 712)

      // Subtle gold inner border
      ctxF.strokeStyle = 'rgba(197, 168, 106, 0.3)'
      ctxF.lineWidth = 2
      ctxF.strokeRect(20, 20, 472, 684)

      // Brand Title
      ctxF.textAlign = 'center'
      ctxF.fillStyle = '#C5A86A' // Gold
      ctxF.font = 'bold 42px sans-serif'
      ctxF.fillText('MUMBAIVISTA', 256, 92)

      ctxF.fillStyle = '#64748b' // slate-500
      ctxF.font = 'bold italic 21px serif'
      ctxF.fillText('Private Sales Gallery', 256, 128)

      // Gold Divider Line
      ctxF.beginPath()
      ctxF.moveTo(80, 155)
      ctxF.lineTo(432, 155)
      ctxF.strokeStyle = '#C5A86A'
      ctxF.lineWidth = 2.5
      ctxF.stroke()

      // Details drawing helper
      const drawLabel = (text, y) => {
        ctxF.textAlign = 'center'
        ctxF.fillStyle = '#94a3b8' // slate-400
        ctxF.font = 'bold 16px sans-serif'
        ctxF.fillText(text.toUpperCase(), 256, y)
      }

      const drawVal = (text, y, font = 'bold 22px sans-serif', color = '#334155') => {
        ctxF.textAlign = 'center'
        ctxF.fillStyle = color
        ctxF.font = font
        ctxF.fillText(text, 256, y)
      }

      // Address
      drawLabel('ADDRESS', 200)
      drawVal('Linking Road, Santacruz West,', 230)
      drawVal('Mumbai, Maharashtra 400054', 255)

      // Phone
      drawLabel('DIRECT LINES', 320)
      drawVal('+91 22 8765 4321', 352, 'bold 22px sans-serif', '#1e293b')
      drawVal('+91 98765 43210', 380, 'bold 22px sans-serif', '#1e293b')

      // Email
      drawLabel('EMAIL INQUIRY', 440)
      drawVal('sales@mumbaivista.com', 472, 'bold 22px sans-serif', '#C5A86A')

      // Follow Us
      drawLabel('FOLLOW US', 540)
      drawVal('@mumbaivista', 572, 'bold 22px sans-serif', '#334155')

      // Bottom watermark
      ctxF.fillStyle = 'rgba(197, 168, 106, 0.08)'
      ctxF.font = 'bold 80px sans-serif'
      ctxF.fillText('MV', 256, 680)
    }

    // Back Canvas (Map representation)
    const canvasB = document.createElement('canvas')
    canvasB.width = 512
    canvasB.height = 724
    const ctxB = canvasB.getContext('2d')
    if (ctxB) {
      // Background slate-100
      ctxB.fillStyle = '#f1f5f9'
      ctxB.fillRect(0, 0, 512, 724)

      // Border
      ctxB.strokeStyle = '#e2e8f0'
      ctxB.lineWidth = 12
      ctxB.strokeRect(6, 6, 500, 712)

      // Grid watermark
      ctxB.strokeStyle = 'rgba(197, 168, 106, 0.05)'
      ctxB.lineWidth = 1.5
      for (let i = 20; i < 500; i += 25) {
        ctxB.beginPath()
        ctxB.moveTo(i, 20)
        ctxB.lineTo(i, 704)
        ctxB.stroke()

        ctxB.beginPath()
        ctxB.moveTo(20, i)
        ctxB.lineTo(492, i)
        ctxB.stroke()
      }

      // Stylized roads
      ctxB.strokeStyle = '#cbd5e1'
      ctxB.lineCap = 'round'
      
      ctxB.lineWidth = 20;
      ctxB.beginPath()
      ctxB.moveTo(50, 150)
      ctxB.lineTo(462, 350)
      ctxB.stroke()

      ctxB.lineWidth = 14;
      ctxB.beginPath()
      ctxB.moveTo(120, 680)
      ctxB.lineTo(450, 200)
      ctxB.stroke()

      ctxB.lineWidth = 8;
      ctxB.beginPath()
      ctxB.moveTo(220, 50)
      ctxB.lineTo(260, 680)
      ctxB.stroke()

      // Pin location
      const mx = 270
      const my = 260

      // Radar pulse
      ctxB.fillStyle = 'rgba(197, 168, 106, 0.15)'
      ctxB.beginPath()
      ctxB.arc(mx, my, 55, 0, 2 * Math.PI)
      ctxB.fill()

      ctxB.fillStyle = 'rgba(197, 168, 106, 0.3)'
      ctxB.beginPath()
      ctxB.arc(mx, my, 35, 0, 2 * Math.PI)
      ctxB.fill()

      // Pin body
      ctxB.fillStyle = '#C5A86A'
      ctxB.beginPath()
      ctxB.arc(mx, my - 25, 20, 0, 2 * Math.PI)
      ctxB.fill()

      ctxB.beginPath()
      ctxB.moveTo(mx - 20, my - 25)
      ctxB.lineTo(mx, my)
      ctxB.lineTo(mx + 20, my - 25)
      ctxB.fill()

      ctxB.fillStyle = '#ffffff'
      ctxB.beginPath()
      ctxB.arc(mx, my - 25, 8, 0, 2 * Math.PI)
      ctxB.fill()

      // Labels
      ctxB.fillStyle = '#1e293b'
      ctxB.font = 'bold 22px sans-serif'
      ctxB.textAlign = 'center'
      ctxB.fillText('MumbaiVista', mx, my - 70)

      ctxB.fillStyle = '#64748b'
      ctxB.font = '14px sans-serif'
      ctxB.fillText('Click & Drag to Rotate', 256, 620)
      ctxB.fillText('3D Interactive Lanyard', 256, 645)
    }

    setTextures({
      front: canvasF.toDataURL(),
      back: canvasB.toDataURL()
    })
  }, [])

  return textures
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interest: '',
    budget: '',
    message: '',
  })
  
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const containerRef = useRef(null)
  const cardRef = useRef(null)
  const [isLanyardVisible, setIsLanyardVisible] = useState(false)
  const cardTextures = useCardTextures()

  // Responsive state
  const [isMobileView, setIsMobileView] = useState(false)

  // Dragging state
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  // Drop-in animation state (mobile view only)
  const [dropY, setDropY] = useState(0)
  const dropYRef = useRef(0)
  const isAnimatingRef = useRef(false)

  // Target drag offset ref for smooth follow
  const targetDragOffsetRef = useRef({ x: 0, y: 0 })

  // Dimensions state
  const [containerSize, setContainerSize] = useState({ width: 0, height: 0 })
  const [cardSize, setCardSize] = useState({ width: 0, height: 0 })

  // Listen to window size and container size
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1024)
      if (containerRef.current) {
        setContainerSize({
          width: containerRef.current.clientWidth,
          height: containerRef.current.clientHeight,
        })
      }
      if (cardRef.current) {
        setCardSize({
          width: cardRef.current.clientWidth,
          height: cardRef.current.clientHeight,
        })
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Keep measuring card size when mobile view changes or form transitions
  useEffect(() => {
    if (isMobileView && cardRef.current) {
      setCardSize({
        width: cardRef.current.clientWidth,
        height: cardRef.current.clientHeight,
      })
    }
  }, [isMobileView, submitSuccess])

  // IntersectionObserver to handle scroll-triggered mounting and unmounting of the 3D Canvas
  useEffect(() => {
    if (!containerRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsLanyardVisible(true)
        } else {
          setIsLanyardVisible(false) // Unmount when scrolled out of view so it resets and falls again
        }
      },
      {
        threshold: 0.1, // Trigger as soon as 10% of the contact section enters the viewport
      }
    )

    observer.observe(containerRef.current)

    return () => {
      observer.disconnect()
    }
  }, [])

  // Trigger drop-in spring animation on mobile view when section enters viewport
  useEffect(() => {
    if (!isMobileView) {
      setDropY(0)
      dropYRef.current = 0
      isAnimatingRef.current = false
      return
    }

    let delayTimeout
    if (isLanyardVisible) {
      const startHeight = typeof window !== 'undefined' ? -window.innerHeight : -800
      dropYRef.current = startHeight
      setDropY(startHeight)

      delayTimeout = setTimeout(() => {
        isAnimatingRef.current = true
        let y = startHeight
        let vy = 0
        const targetY = 0
        const stiffness = 0.12
        const damping = 0.65
        let lastTime = performance.now()

        const animate = (time) => {
          if (!isAnimatingRef.current) return

          const dt = Math.min((time - lastTime) / 16.666, 2)
          lastTime = time

          const displacement = y - targetY
          const springForce = -stiffness * displacement
          const dampingForce = -damping * vy
          const acceleration = springForce + dampingForce

          vy += acceleration * dt
          y += vy * dt

          if (Math.abs(y - targetY) < 0.1 && Math.abs(vy) < 0.1) {
            y = targetY
            vy = 0
            isAnimatingRef.current = false
            setDropY(0)
            dropYRef.current = 0
            return
          }

          dropYRef.current = y
          setDropY(y)
          requestAnimationFrame(animate)
        }

        requestAnimationFrame(animate)
      }, 350) // 350ms delay to let the section scroll into view
    } else {
      isAnimatingRef.current = false
      setDropY(0)
      dropYRef.current = 0
    }

    return () => {
      clearTimeout(delayTimeout)
      isAnimatingRef.current = false
    }
  }, [isLanyardVisible, isMobileView])

  // Handle dragging state changes to stop drop-in animation
  useEffect(() => {
    if (isDragging) {
      isAnimatingRef.current = false
      setDropY(0)
      dropYRef.current = 0
    }
  }, [isDragging])

  // Drag Event Handlers
  const handleDragStart = (e) => {
    const targetTag = e.target.tagName.toLowerCase()
    if (['input', 'textarea', 'select', 'button', 'option'].includes(targetTag)) {
      return
    }
    if (e.target.closest('input, textarea, select, button')) {
      return
    }

    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY

    setIsDragging(true)
    
    // Stop the drop animation if active, and set the drag offset to include the current animated Y position to prevent jumps
    const currentDropY = dropYRef.current
    isAnimatingRef.current = false
    setDropY(0)
    dropYRef.current = 0
    
    const adjustedDragOffsetY = dragOffset.y + currentDropY
    
    // Synchronize both current visual position and the smooth target tracking to prevent snapping jumps
    setDragOffset({ x: dragOffset.x, y: adjustedDragOffsetY })
    targetDragOffsetRef.current = { x: dragOffset.x, y: adjustedDragOffsetY }

    setDragStart({
      x: clientX - dragOffset.x,
      y: clientY - adjustedDragOffsetY,
    })
  }

  const handleDragMove = (e) => {
    if (!isDragging) return

    if (e.cancelable) {
      e.preventDefault()
    }

    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY

    let newX = clientX - dragStart.x
    let newY = clientY - dragStart.y

    // Constrain to container boundaries
    if (containerRef.current && cardRef.current) {
      const cW = containerSize.width || containerRef.current.clientWidth
      const cH = containerSize.height || containerRef.current.clientHeight
      const cardW = cardSize.width || cardRef.current.clientWidth
      const cardH = cardSize.height || cardRef.current.clientHeight

      const maxOffsetX = (cW - cardW) / 2
      const maxOffsetY = (cH - cardH) / 2

      const padding = 5
      const limitX = Math.max(0, maxOffsetX - padding)
      
      // Calculate Y boundaries relative to top-[52%] layout
      const initialYOffset = 0.02 * cH
      const limitYTop = Math.max(0, maxOffsetY + initialYOffset - padding)
      // Leave space (e.g. 100px) at the bottom for the 3D lanyard to hang
      const limitYBottom = Math.max(0, maxOffsetY - initialYOffset - 100)

      newX = Math.max(-limitX, Math.min(limitX, newX))
      newY = Math.max(-limitYTop, Math.min(limitYBottom, newY))
    }

    targetDragOffsetRef.current = { x: newX, y: newY }
  }

  const handleDragEnd = () => {
    setIsDragging(false)
  }

  // Register move and end listeners on window during active drag
  useEffect(() => {
    if (!isDragging) return

    const onMove = (e) => handleDragMove(e)
    const onEnd = () => handleDragEnd()

    window.addEventListener('mousemove', onMove, { passive: false })
    window.addEventListener('mouseup', onEnd)
    window.addEventListener('touchmove', onMove, { passive: false })
    window.addEventListener('touchend', onEnd)

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onEnd)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onEnd)
    }
  }, [isDragging, dragStart])

  // Unified physics loop: Handles buttery smooth drag inertia and spring-back
  useEffect(() => {
    if (!isMobileView) return

    let animationFrameId
    let vx = 0
    let vy = 0

    const updateLoop = () => {
      setDragOffset(prev => {
        const target = targetDragOffsetRef.current
        
        let nextX = prev.x
        let nextY = prev.y

        if (isDragging) {
          // Buttery smooth drag follow
          const lerpFactor = 0.18
          nextX = prev.x + (target.x - prev.x) * lerpFactor
          nextY = prev.y + (target.y - prev.y) * lerpFactor

          if (Math.abs(nextX - target.x) < 0.05 && Math.abs(nextY - target.y) < 0.05) {
            nextX = target.x
            nextY = target.y
          }
        } else {
          // Bouncy spring back to rest position (0, 0)
          const stiffness = 0.15
          const damping = 0.72

          const ax = (target.x - prev.x) * stiffness
          const ay = (target.y - prev.y) * stiffness

          vx = (vx + ax) * damping
          vy = (vy + ay) * damping

          nextX = prev.x + vx
          nextY = prev.y + vy

          if (
            Math.abs(nextX - target.x) < 0.05 &&
            Math.abs(nextY - target.y) < 0.05 &&
            Math.abs(vx) < 0.05 &&
            Math.abs(vy) < 0.05
          ) {
            return { x: target.x, y: target.y }
          }
        }

        animationFrameId = requestAnimationFrame(updateLoop)
        return { x: nextX, y: nextY }
      })
    }

    if (isDragging || dragOffset.x !== 0 || dragOffset.y !== 0) {
      animationFrameId = requestAnimationFrame(updateLoop)
    }

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [isDragging, isMobileView])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Full name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.interest) newErrors.interest = 'Please select your interest'
    if (!formData.budget) newErrors.budget = 'Please select your budget'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      setFormData({
        name: '',
        email: '',
        interest: '',
        budget: '',
        message: '',
      })
      setTimeout(() => {
        setSubmitSuccess(false)
      }, 5000)
    }, 1500)
  }

  // Squash & Stretch calculations for the mobile card
  const { dragDist, dragAngle, stretchFactor, squashFactor } = useMemo(() => {
    const dx = dragOffset.x
    const dy = dragOffset.y + dropY
    const dist = Math.sqrt(dx * dx + dy * dy)
    const angle = Math.atan2(dy, dx)
    
    const maxStretchDist = 260
    const clampedDist = Math.min(maxStretchDist, dist)
    
    // Scale up to 14% stretch and 7% squash
    const stretch = 1 + (clampedDist / maxStretchDist) * 0.14
    const squash = 1 - (clampedDist / maxStretchDist) * 0.07
    
    return {
      dragDist: dist,
      dragAngle: angle,
      stretchFactor: stretch,
      squashFactor: squash
    }
  }, [dragOffset, dropY])

  return (
    <section 
      id="enquiry" 
      ref={containerRef}
      className="relative w-full min-h-screen py-24 md:py-32 flex flex-col justify-center overflow-hidden z-10 bg-white"
    >
      {/* Huge Background Watermark */}
      <div 
        className={`absolute top-6 left-1/2 select-none pointer-events-none text-center w-full z-0 overflow-hidden transition-all duration-[1200ms] ease-out ${
          isLanyardVisible 
            ? 'opacity-[0.65] -translate-x-1/2' 
            : 'opacity-0 -translate-x-[150%]'
        }`}
      >
        <span className="font-bebas text-[18vw] md:text-[24vw] leading-none tracking-[0.12em] bg-gradient-to-b from-black to-transparent bg-clip-text text-transparent font-bold block">
          ENQUIRY
        </span>
      </div>

      {/* 3D Lanyard Canvas covering the entire Contact section */}
      {isLanyardVisible && cardTextures.front && cardTextures.back && (
        <Lanyard 
          position={[0, 0, 20]} 
          gravity={[0, -45, 0]} 
          frontImage={cardTextures.front} 
          backImage={cardTextures.back}
          imageFit="cover"
          isMobileView={isMobileView}
          dragOffset={{ x: dragOffset.x, y: dragOffset.y + dropY }}
          containerSize={containerSize}
          cardSize={cardSize}
        />
      )}

      {/* Decorative top dividing border blending from dark properties section */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      {isMobileView ? (
        /* Mobile View: Draggable Card Container */
        <div className="w-full h-full absolute inset-0 pointer-events-none z-20">
          <div 
            ref={cardRef}
            style={{
              transform: `translate3d(calc(-50% + ${dragOffset.x}px), calc(-50% + ${dragOffset.y + dropY}px), 0) rotate(${dragAngle}rad) scale(${stretchFactor}, ${squashFactor}) rotate(${-dragAngle}rad)`,
              touchAction: 'none'
            }}
            onMouseDown={handleDragStart}
            onTouchStart={handleDragStart}
            className="absolute top-[52%] left-1/2 z-20 w-[92%] max-w-[350px] bg-[#f8fafc]/85 backdrop-blur-md border border-slate-200/50 rounded-[20px] p-5 pt-8 pb-5 shadow-[0_20px_50px_rgba(0,0,0,0.12)] flex flex-col pointer-events-auto select-none transition-shadow duration-300 active:shadow-[0_25px_60px_rgba(0,0,0,0.20)]"
          >
            {/* Inner Gold Border */}
            <div className="absolute inset-1.5 border border-[#C5A86A]/20 rounded-[15px] pointer-events-none" />

            {/* Card Slot/Hole */}
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-10 h-3.5 bg-slate-200/85 border border-slate-300 rounded-full flex items-center justify-center shadow-inner z-10">
              <div className="w-5 h-1.5 bg-slate-800 rounded-full" />
            </div>

            {/* Card Content (Header & Form) */}
            <div className="relative z-10">
              {/* Card Title */}
              <div className="text-center mb-2">
                <span className="font-bebas text-2xl tracking-[0.1em] text-[#C5A86A] block">MUMBAIVISTA</span>
                <span className="block text-[9px] uppercase tracking-widest text-slate-400 font-bold -mt-1">Private Sales Gallery</span>
              </div>

              {/* Gold Divider */}
              <div className="w-16 h-[1.5px] bg-[#C5A86A] mx-auto mb-3" />

              {/* Form / Success state */}
              {submitSuccess ? (
                <div className="py-6 px-3 flex flex-col items-center text-center justify-center min-h-[280px]">
                  <div className="w-10 h-10 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-sans text-base font-bold text-slate-900 mb-1.5">Request Received</h3>
                  <p className="text-slate-600 leading-relaxed text-xs max-w-[240px] mb-4">
                    A private relationship advisor will contact you within the next 24 hours.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-4 py-2 text-[10px] font-bold tracking-widest text-slate-800 border border-slate-300 rounded-md hover:bg-slate-100 transition-all duration-300 uppercase"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <div className="flex flex-col">
                    <label htmlFor="mobile-name" className="text-[10px] font-semibold text-slate-800 mb-1">
                      Your name
                    </label>
                    <input
                      type="text"
                      id="mobile-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Edward Snowden"
                      className={`w-full bg-white border ${
                        errors.name ? 'border-red-500' : 'border-slate-200 focus:border-[#C5A86A]'
                      } rounded-md px-3 py-2 text-xs text-slate-900 placeholder-slate-400 outline-none focus:bg-white`}
                    />
                    {errors.name && <span className="text-red-500 text-[10px] mt-0.5 font-medium">{errors.name}</span>}
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="mobile-email" className="text-[10px] font-semibold text-slate-800 mb-1">
                      Your email
                    </label>
                    <input
                      type="email"
                      id="mobile-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="itanexmple@gmail.com"
                      className={`w-full bg-white border ${
                        errors.email ? 'border-red-500' : 'border-slate-200 focus:border-[#C5A86A]'
                      } rounded-md px-3 py-2 text-xs text-slate-900 placeholder-slate-400 outline-none focus:bg-white`}
                    />
                    {errors.email && <span className="text-red-500 text-[10px] mt-0.5 font-medium">{errors.email}</span>}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex flex-col">
                      <label htmlFor="mobile-interest" className="text-[10px] font-semibold text-slate-800 mb-1">
                        Interest
                      </label>
                      <div className="relative">
                        <select
                          id="mobile-interest"
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          className={`w-full appearance-none bg-white border ${
                            errors.interest ? 'border-red-500' : 'border-slate-200 focus:border-[#C5A86A]'
                          } rounded-md px-2 py-2 text-xs text-slate-900 outline-none focus:bg-white`}
                        >
                          <option value="" disabled className="text-slate-400">Select</option>
                          <option value="2bhk" className="text-slate-900">2 BHK</option>
                          <option value="3bhk" className="text-slate-900">3 BHK</option>
                          <option value="penthouse" className="text-slate-900">Penthouse</option>
                          <option value="general" className="text-slate-900">General</option>
                        </select>
                        <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-slate-500">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      {errors.interest && <span className="text-red-500 text-[10px] mt-0.5 font-medium">{errors.interest}</span>}
                    </div>

                    <div className="flex flex-col">
                      <label htmlFor="mobile-budget" className="text-[10px] font-semibold text-slate-800 mb-1">
                        Budget
                      </label>
                      <div className="relative">
                        <select
                          id="mobile-budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className={`w-full appearance-none bg-white border ${
                            errors.budget ? 'border-red-500' : 'border-slate-200 focus:border-[#C5A86A]'
                          } rounded-md px-2 py-2 text-xs text-slate-900 outline-none focus:bg-white`}
                        >
                          <option value="" disabled className="text-slate-400">Select</option>
                          <option value="2-3cr" className="text-slate-900">₹2-3 Cr</option>
                          <option value="3-5cr" className="text-slate-900">₹3-5 Cr</option>
                          <option value="5-10cr" className="text-slate-900">₹5-10 Cr</option>
                          <option value="10cr+" className="text-slate-900">₹10 Cr+</option>
                        </select>
                        <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none text-slate-500">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      {errors.budget && <span className="text-red-500 text-[10px] mt-0.5 font-medium">{errors.budget}</span>}
                    </div>
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="mobile-message" className="text-[10px] font-semibold text-slate-800 mb-1">
                      Message
                    </label>
                    <textarea
                      id="mobile-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="2"
                      placeholder="Your project message..."
                      className="w-full bg-white border border-slate-200 rounded-md px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 outline-none focus:border-[#C5A86A] resize-none"
                    />
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-2 bg-[#1F2026] hover:bg-black text-white text-xs font-semibold tracking-wider transition-colors duration-300 flex items-center justify-center gap-1.5 rounded-md cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-3.5 w-3.5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Inquiry</span>
                          <svg className="w-3 h-3 stroke-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Drag Hint Footer */}
            <div className="mt-3 text-center border-t border-slate-100 pt-2 flex items-center justify-center gap-1.5">
              <svg className="w-3 h-3 text-[#C5A86A] animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
              </svg>
              <span className="text-[9px] text-slate-400 font-medium">Drag anywhere on card to move</span>
            </div>

          </div>
        </div>
      ) : (
        /* Desktop View: Original Two-Column Grid */
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full relative z-10 pointer-events-none pt-32 md:pt-48 lg:pt-60">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Form with pointer-events-auto to keep inputs fully interactive */}
            <div className="lg:col-span-7 pointer-events-auto">
              
              {submitSuccess ? (
                <div className="py-12 px-4 flex flex-col items-start text-left justify-center min-h-[400px] transition-all duration-500 bg-slate-50 border border-slate-100 rounded-xl p-8 shadow-sm">
                  <div className="w-14 h-14 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-6 h-6 text-emerald-600" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-sans text-2xl font-bold text-slate-900 mb-3">Request Received Successfully</h3>
                  <p className="text-slate-600 max-w-md leading-relaxed mb-8 text-sm">
                    Thank you for your interest in MumbaiVista. A private relationship advisor will contact you within the next 24 hours to schedule your exclusive viewing.
                  </p>
                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="px-6 py-3 text-xs font-bold tracking-widest text-slate-800 border border-slate-300 rounded-md hover:bg-slate-100 transition-all duration-300 uppercase"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Name field */}
                    <div className="flex flex-col">
                      <label htmlFor="name" className="text-[12px] font-semibold text-slate-800 mb-1.5">
                        Your name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Edward Snowden"
                        className={`w-full bg-slate-50/70 border ${
                          errors.name ? 'border-red-500' : 'border-slate-100 focus:border-black'
                        } rounded-md px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:bg-white`}
                      />
                      {errors.name && <span className="text-red-500 text-xs mt-1.5 font-medium">{errors.name}</span>}
                    </div>

                    {/* Email field */}
                    <div className="flex flex-col">
                      <label htmlFor="email" className="text-[12px] font-semibold text-slate-800 mb-1.5">
                        Your email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="itanexmple@gmail.com"
                        className={`w-full bg-slate-50/70 border ${
                          errors.email ? 'border-red-500' : 'border-slate-100 focus:border-black'
                        } rounded-md px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:bg-white`}
                      />
                      {errors.email && <span className="text-red-500 text-xs mt-1.5 font-medium">{errors.email}</span>}
                    </div>
                  </div>

                  {/* Interest & Budget Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Interest dropdown */}
                    <div className="flex flex-col">
                      <label htmlFor="interest" className="text-[12px] font-semibold text-slate-800 mb-1.5">
                        What you are interested
                      </label>
                      <div className="relative">
                        <select
                          id="interest"
                          name="interest"
                          value={formData.interest}
                          onChange={handleChange}
                          className={`w-full appearance-none bg-slate-50/70 border ${
                            errors.interest ? 'border-red-500' : 'border-slate-100 focus:border-black'
                          } rounded-md px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 focus:bg-white`}
                        >
                          <option value="" disabled className="text-slate-400">Select interest</option>
                          <option value="2bhk" className="text-slate-900">2 BHK Premium Residences</option>
                          <option value="3bhk" className="text-slate-900">3 BHK Luxury Sky-Villas</option>
                          <option value="penthouse" className="text-slate-900">Penthouse Suites</option>
                          <option value="general" className="text-slate-900">General & Investment Inquiries</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      {errors.interest && <span className="text-red-500 text-xs mt-1.5 font-medium">{errors.interest}</span>}
                    </div>

                    {/* Budget dropdown */}
                    <div className="flex flex-col">
                      <label htmlFor="budget" className="text-[12px] font-semibold text-slate-800 mb-1.5">
                        Project Budget
                      </label>
                      <div className="relative">
                        <select
                          id="budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className={`w-full appearance-none bg-slate-50/70 border ${
                            errors.budget ? 'border-red-500' : 'border-slate-100 focus:border-black'
                          } rounded-md px-3 py-2.5 text-sm text-slate-900 outline-none transition-all duration-200 focus:bg-white`}
                        >
                          <option value="" disabled className="text-slate-400">Select your budget</option>
                          <option value="2-3cr" className="text-slate-900">₹2 - 3 Crores</option>
                          <option value="3-5cr" className="text-slate-900">₹3 - 5 Crores</option>
                          <option value="5-10cr" className="text-slate-900">₹5 - 10 Crores</option>
                          <option value="10cr+" className="text-slate-900">₹10 Crores+</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-slate-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                      {errors.budget && <span className="text-red-500 text-xs mt-1.5 font-medium">{errors.budget}</span>}
                    </div>
                  </div>

                  {/* Message field */}
                  <div className="flex flex-col">
                    <label htmlFor="message" className="text-[12px] font-semibold text-slate-800 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows="3"
                      placeholder="Let tell us know your project about"
                      className="w-full bg-slate-50/70 border border-slate-100 rounded-md px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 outline-none transition-all duration-200 focus:border-black focus:bg-white resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3 bg-[#1F2026] hover:bg-black text-white text-sm font-semibold tracking-wider transition-colors duration-300 flex items-center gap-2 rounded-none cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          <span>SENDING...</span>
                        </>
                      ) : (
                        <>
                          <span>Just Send</span>
                          <svg className="w-4 h-4 stroke-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                          </svg>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Placeholder for Lanyard layout balance */}
            <div className="lg:col-span-5 relative min-h-[500px] flex items-center justify-center select-none pointer-events-none">
              {(!isLanyardVisible || !cardTextures.front || !cardTextures.back) && (
                <div className="w-[92%] max-w-[360px] h-[500px] rounded-2xl border border-slate-100 bg-slate-50/50 animate-pulse" />
              )}
            </div>

          </div>

        </div>
      )}
    </section>
  )
}

export default Contact
