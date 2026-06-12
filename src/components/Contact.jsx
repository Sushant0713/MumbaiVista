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
  const [isLanyardVisible, setIsLanyardVisible] = useState(false)
  const cardTextures = useCardTextures()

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
        />
      )}

      {/* Decorative top dividing border blending from dark properties section */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

      {/* Grid container with pointer-events-none to let drag clicks pass through to 3D canvas */}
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
    </section>
  )
}

export default Contact
