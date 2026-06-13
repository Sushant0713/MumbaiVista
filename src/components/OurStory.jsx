import { useState, useEffect, useRef } from 'react'
import timeline1 from '../assets/OurStoryPNGs/TimeLine1.png'
import timeline2 from '../assets/OurStoryPNGs/TimeLine2.png'
import timeline3 from '../assets/OurStoryPNGs/TimeLine3.png'
import timeline4 from '../assets/OurStoryPNGs/TimeLine4.png'
import timeline5 from '../assets/OurStoryPNGs/TimeLine5.png'

const TIMELINE_STEPS = [
  {
    year: '2012',
    label: 'The Beginning',
    description: 'We began with a vision to redefine urban living and create spaces that inspire.',
    image: timeline1,
    icon: (
      <svg className="w-5.5 h-5.5 text-[#C5A86A] transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-8.25V18M3 9l6-3 6 3 6-3v12l-6 3-6-3-6 3V9z" />
      </svg>
    ),
  },
  {
    year: '2014',
    label: 'Our First Step',
    description: 'Launched our first residential project, setting the foundation of trust.',
    image: timeline2,
    icon: (
      <svg className="w-5.5 h-5.5 text-[#C5A86A] transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9z" />
      </svg>
    ),
  },
  {
    year: '2016',
    label: 'Rising Forward',
    description: 'Expanded our vision with new projects and a stronger commitment to quality.',
    image: timeline3,
    icon: (
      <svg className="w-5.5 h-5.5 text-[#C5A86A] transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 22h4M5 22V6M5 6l16-3M5 10l9-2M14 8v6M21 3v2M10 22h4" />
      </svg>
    ),
  },
  {
    year: '2022',
    label: 'Sustainable Tomorrow',
    description: 'Embraced sustainable practices to build a better future for generations to come.',
    image: timeline4,
    icon: (
      <svg className="w-5.5 h-5.5 text-[#C5A86A] transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747C20.847 9.879 17.5 6 12 6c-5.5 0-8.847 3.879-8.716 8.253A9.004 9.004 0 0012 21z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v15M12 11c3-1 4-3 4-5M12 15c-3-1-4-3-4-5" />
      </svg>
    ),
  },
  {
    year: '2024+',
    label: 'The Future Ahead',
    description: 'Continuing our journey to build iconic spaces that define the future of real estate.',
    image: timeline5,
    icon: (
      <svg className="w-5.5 h-5.5 text-[#C5A86A] transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="1.25" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 3h12l4 6-10 12L2 9zM2 9h20M12 3v18M5 9l7 12M19 9l-7 12" />
      </svg>
    ),
  },
]

function OurStory() {
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const containerRef = useRef(null)
  const [isStoryVisible, setIsStoryVisible] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsStoryVisible(true)
        } else {
          setIsStoryVisible(false)
        }
      },
      {
        threshold: 0.1,
      }
    )

    observer.observe(containerRef.current)

    return () => {
      observer.disconnect()
    }
  }, [])

  return (
    <section 
      id="story" 
      ref={containerRef}
      className="text-[#333333] pt-20 pb-10 md:pt-24 md:pb-12 font-sans relative z-10 overflow-hidden select-none"
      style={{
        background: 'radial-gradient(circle at 50% 0%, #FAF8F5 0%, #FAF6EE 100%)'
      }}
    >
      {/* Background radial highlights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A86A]/3 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C5A86A]/3 blur-[120px] rounded-full pointer-events-none" />

      {/* Huge Background Watermark */}
      <div 
        className={`absolute top-6 left-1/2 select-none pointer-events-none text-center w-full z-0 overflow-hidden transition-all duration-[1200ms] ease-out ${
          isStoryVisible 
            ? 'opacity-[0.70] -translate-x-1/2' 
            : 'opacity-0 -translate-x-[150%]'
        }`}
      >
        <span className="font-bebas text-[18vw] md:text-[24vw] leading-none tracking-[0.12em] bg-gradient-to-b from-black to-transparent bg-clip-text text-transparent font-bold block">
          JOURNEY
        </span>
      </div>

      {/* ── Section Header ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center mb-8 md:mb-10 relative z-10 flex flex-col items-center pt-28 md:pt-44 lg:pt-56">
        {/* Desktop Header Label */}
        <span className="hidden md:block text-[12px] font-bold tracking-[0.3em] text-[#C5A86A] uppercase mb-4.5 text-center">
          Our Journey
        </span>
        {/* Mobile Header Label with lines */}
        <div className="flex md:hidden items-center justify-center gap-3 mb-4.5">
          <div className="w-6 h-[1px] bg-[#C5A86A]" />
          <span className="text-[12px] font-bold tracking-[0.3em] text-[#C5A86A] uppercase text-center">
            Our Journey
          </span>
          <div className="w-6 h-[1px] bg-[#C5A86A]" />
        </div>

        <h2 className="font-serif-ref text-[32px] md:text-6xl lg:text-[72px] text-[#2C2A29] leading-[1.25] md:leading-[1.15] max-w-5xl mx-auto mb-6.5 tracking-tight font-medium text-center">
          <span className="text-black font-semibold">Building More Than</span><br className="md:hidden" />
          <span className="text-black font-semibold"> Structures,</span><br />
          <span className="text-black font-semibold">We Build</span> <span className="text-[#C5A86A] italic font-medium">Legacies.</span>
        </h2>
        <p className="font-sans text-[#5A5855] text-sm md:text-lg lg:text-[20px] max-w-4xl mx-auto leading-[1.75] font-normal text-center px-4">
          Every milestone in our journey reflects our<br className="hidden md:inline" />
          commitment to quality, innovation, and<br className="md:hidden" />
          creating spaces that elevate lives.
        </p>
      </div>

      {/* ── Timeline Grid with Integrated Top Progress Line ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Desktop Timeline */}
        <div className="hidden md:block relative">
          {/* Horizontal Timeline Line across the grid (Desktop only) */}
          <div className="absolute top-[56px] left-[10%] right-[10%] h-[1.5px] bg-[#C5A86A]/20 z-0" />
          
          {/* Active Glowing Gold Progress Line */}
          <div 
            className="absolute top-[56px] left-[10%] h-[1.5px] bg-[#C5A86A] z-0 transition-all duration-750 ease-out" 
            style={{ 
              width: hoveredIdx !== null ? `${hoveredIdx * 20}%` : '0%',
              boxShadow: hoveredIdx !== null ? '0 0 8px rgba(197,168,106,0.3)' : 'none',
            }}
          />

          <div className="grid grid-cols-5 gap-6 items-stretch pt-2">
            {TIMELINE_STEPS.map(({ year, label, description, image }, idx) => {
              const isHovered = hoveredIdx === idx
              return (
                <div
                  key={year}
                  className="relative flex flex-col pt-[102px] group"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {/* Year label outside the card (above the timeline line) */}
                  <span className={`block font-serif-ref text-2xl md:text-3xl font-bold tracking-tight transition-all duration-500 absolute top-[2px] left-1/2 -translate-x-1/2 z-20 ${
                    isHovered ? 'text-[#C5A86A] scale-105' : 'text-[#C5A86A]/80'
                  }`}>
                    {year}
                  </span>

                  {/* Node at the top of the card (Desktop only) */}
                  <div className="flex absolute top-[49px] left-1/2 -translate-x-1/2 z-20 pointer-events-none items-center justify-center">
                    <div className={`absolute w-8 h-8 rounded-full bg-[#C5A86A]/20 transition-all duration-500 ease-out ${
                      isHovered ? 'scale-125 opacity-100' : 'scale-0 opacity-0'
                    }`} />
                    <div className={`w-3.5 h-3.5 rounded-full border transition-all duration-500 flex items-center justify-center shadow-sm ${
                      isHovered || (hoveredIdx !== null && idx <= hoveredIdx)
                        ? 'border-[#C5A86A] bg-[#C5A86A]'
                        : 'border-[#C5A86A]/40 bg-[#FAF9F5]'
                    }`}>
                      <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                        isHovered || (hoveredIdx !== null && idx <= hoveredIdx) ? 'bg-white' : 'bg-transparent'
                      }`} />
                    </div>
                  </div>

                  {/* Unified Card Container */}
                  <div
                    className={`relative bg-white rounded-[24px] border transition-all duration-500 flex flex-col justify-between overflow-hidden cursor-pointer h-full pt-8
                      ${isHovered 
                        ? 'shadow-[0_20px_40px_rgba(0,0,0,0.08)] border-[#C5A86A]/40 scale-[1.02]' 
                        : 'shadow-[0_8px_30px_rgba(0,0,0,0.03)] border-slate-200/60'}`}
                  >
                    {/* Text Details */}
                    <div className="px-5 text-center flex flex-col items-center flex-grow">
                      <h3 className="font-serif-ref text-lg md:text-xl font-bold text-[#2C2A29] mb-1 leading-tight">
                        {label}
                      </h3>
                      <div className="w-8 h-[1.5px] bg-[#C5A86A] my-2.5 opacity-80" />
                      <p className="font-sans text-[#555555] text-[13px] md:text-[13.5px] leading-relaxed mb-6 font-normal">
                        {description}
                      </p>
                    </div>

                    {/* Bottom Image */}
                    <div className="relative w-full aspect-[5/4] overflow-hidden mt-auto">
                      {/* Cloud transition effect (white-to-transparent) */}
                      <div className="absolute top-0 left-0 right-0 h-14 bg-gradient-to-b from-white via-white/70 to-transparent z-10 pointer-events-none" />
                      
                      <div className={`absolute inset-0 bg-gradient-to-t from-black/15 to-transparent transition-opacity duration-500 z-10 ${
                        isHovered ? 'opacity-30' : 'opacity-10'
                      }`} />
                      <img
                        src={image}
                        alt={`${label} - ${year}`}
                        className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                          isHovered ? 'scale-105' : ''
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="block md:hidden mt-8 relative">
          <div className="flex flex-col gap-6">
            {TIMELINE_STEPS.map((step, idx) => {
              const isClockwise = idx % 2 === 0
              return (
                <div key={step.year} className="relative flex items-stretch min-h-[140px]">
                  {/* Timeline Line Segment centered relative to node */}
                  <div 
                    className="absolute left-[24px] -translate-x-1/2 w-[1px] bg-[#C5A86A]/35 z-0"
                    style={{
                      top: idx === 0 ? '50%' : '0px',
                      bottom: idx === TIMELINE_STEPS.length - 1 ? '50%' : '0px'
                    }}
                  />

                  {/* The Node containing the Year */}
                  <div className="absolute left-[24px] -translate-x-1/2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#B5995B] border border-[#B5995B] flex items-center justify-center text-white z-10 shadow-sm flex-shrink-0 font-serif-ref text-[11.5px] font-bold tracking-tight">
                    {step.year}
                  </div>

                  {/* Card Wrapper with responsive layout */}
                  <div className="w-full pl-13 pr-1 flex items-stretch">
                    <div 
                      className={`w-full flex items-stretch bg-white rounded-[18px] border border-slate-200/50 shadow-[0_8px_30px_rgba(0,0,0,0.03)] overflow-hidden pl-4 pr-0 transform transition-transform duration-300 ${
                        isClockwise ? 'rotate-[1.2deg]' : '-rotate-[1.2deg]'
                      }`}
                    >
                      {/* Left side: Text Details */}
                      <div className="w-[58%] pr-2 py-4 flex flex-col justify-center">
                        <h3 className="font-serif-ref text-[15px] font-bold text-[#2C2A29] leading-tight">
                          {step.label}
                        </h3>
                        <div className="w-6 h-[1px] bg-[#C5A86A]/60 my-2" />
                        <p className="font-sans text-[#555555] text-[11px] leading-relaxed font-normal">
                          {step.description}
                        </p>
                      </div>

                      {/* Right side: Mask-faded Image */}
                      <div className="w-[42%] relative overflow-hidden self-stretch flex-shrink-0">
                        {/* Smooth white fade gradient overlay */}
                        <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
                        <img
                          src={step.image}
                          alt={`${step.label} - ${step.year}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </section>
  )
}

export default OurStory