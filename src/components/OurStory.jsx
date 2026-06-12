import { useState } from 'react'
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

  return (
    <section 
      id="story" 
      className="text-[#333333] pt-20 pb-10 md:pt-24 md:pb-12 font-sans relative z-10 overflow-hidden select-none"
      style={{
        background: 'radial-gradient(circle at 50% 0%, #FAF8F5 0%, #FAF6EE 100%)'
      }}
    >
      {/* Background radial highlights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5A86A]/3 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#C5A86A]/3 blur-[120px] rounded-full pointer-events-none" />

      {/* Huge Background Watermark */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.08] text-center w-full z-0 overflow-hidden">
        <span className="font-bebas text-[18vw] md:text-[24vw] leading-none tracking-[0.12em] 
        text-[#1900f6] font-bold block">
          JOURNEY
        </span>
      </div>

      {/* ── Section Header ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 text-center mb-8 md:mb-10 relative z-10 flex flex-col items-center">
        <span className="block text-[12px] font-bold tracking-[0.3em] text-[#C5A86A] uppercase mb-4.5 text-center">
          Our Journey
        </span>
        <h2 className="font-serif-ref text-5xl md:text-6xl lg:text-[72px] text-[#2C2A29] leading-[1.15] max-w-5xl mx-auto mb-6.5 tracking-tight font-medium text-center">
          Building More Than Structures,<br />We Build <span className="text-[#C5A86A] italic font-medium">Legacies.</span>
        </h2>
        <p className="font-sans text-[#5A5855] text-base md:text-lg lg:text-[20px] max-w-4xl mx-auto leading-[1.75] font-normal text-center">
          Every milestone in our journey reflects our commitment to quality,<br className="hidden md:inline" />
          innovation, and creating spaces that elevate lives.
        </p>
      </div>

      {/* ── Timeline Grid ── */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-0 relative z-10">
        {TIMELINE_STEPS.map(({ year, label, description, image, icon }, idx) => {
          const isHovered = hoveredIdx === idx
          return (
            <div
              key={year}
              className="flex flex-col items-center text-center px-4 relative group"
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
            >
              {/* Faded vertical separator lines on desktop */}
              {idx < 4 && (
                <div className="hidden md:block absolute right-0 top-12 bottom-12 w-px bg-gradient-to-b from-transparent via-[#C5A86A]/20 to-transparent" />
              )}

            {/* Year */}
            <span className={`block font-serif-ref text-4xl md:text-5xl font-bold mb-2 transition-all duration-500
              ${isHovered ? 'text-[#C5A86A] scale-105' : 'text-[#C5A86A]/90'}`}
            >
              {year}
            </span>

              {/* Label */}
              <h3 className="font-sans text-[15px] md:text-[16px] font-bold text-[#2C2A29] mb-2 tracking-normal transition-colors duration-500">
                {label}
              </h3>

              {/* Description */}
              <p 
                className="font-sans text-[#555555] text-[13px] md:text-[13.5px] leading-relaxed max-w-[220px] min-h-[56px] font-normal"
                style={{ marginBottom: '32px' }}
              >
                {description}
              </p>

              {/* Premium Image Card */}
              <div 
                className={`relative w-full max-w-[220px] aspect-[4/5] rounded-xl overflow-hidden border transition-all duration-700 ease-out cursor-pointer
                  ${isHovered 
                    ? 'shadow-[0_20px_40px_rgba(197,168,106,0.15)] border-[#C5A86A]/50 scale-[1.04]' 
                    : 'shadow-[0_12px_30px_rgba(0,0,0,0.06)] border-[#C5A86A]/10'}`}
              >
                {/* Gold border hover overlay */}
                <div className={`absolute inset-0 border transition-colors duration-500 z-10 rounded-xl
                  ${isHovered ? 'border-[#C5A86A]/40' : 'border-transparent'}`} />
                
                {/* Soft dark vignette */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/15 to-transparent transition-opacity duration-500 z-10
                  ${isHovered ? 'opacity-20' : 'opacity-60'}`} />
                
                <img
                  src={image}
                  alt={`${label} - ${year}`}
                  className={`w-full h-full object-cover transition-transform duration-750 ease-out
                    ${isHovered ? 'scale-105' : ''}`}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* ── Bottom Timeline Arrow Indicator (Desktop Only) ── */}
      <div className="relative w-full max-w-[1400px] mx-auto px-6 md:px-12 mt-12 hidden md:block">
        
        {/* Alignment flex container for lines and nodes */}
        <div className="relative flex justify-between px-[10%]">
          
          {/* Default Grey Background Line */}
          <div className="absolute top-1/2 left-[10%] right-[10%] h-[1.5px] bg-[#C5A86A]/15 -translate-y-1/2" />
          
          {/* Active Glowing Gold Progress Line */}
          <div 
            className="absolute top-1/2 left-[10%] h-[1.5px] bg-[#C5A86A] -translate-y-1/2 transition-all duration-750 ease-out" 
            style={{ 
              width: hoveredIdx !== null ? `${hoveredIdx * 20}%` : '0%',
              boxShadow: hoveredIdx !== null ? '0 0 8px rgba(197,168,106,0.3)' : 'none',
            }}
          />

          {/* Nodes */}
          {TIMELINE_STEPS.map((step, i) => {
            const isReached = hoveredIdx !== null && i <= hoveredIdx
            const isTarget = hoveredIdx !== null && i === hoveredIdx
            return (
              <div 
                key={step.year} 
                className="relative flex items-center justify-center z-10 cursor-pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Pulsing glow ring on active target */}
                <div 
                  className={`absolute w-8 h-8 rounded-full bg-[#C5A86A]/20 transition-all duration-500 ease-out
                    ${isTarget ? 'scale-125 opacity-100' : 'scale-0 opacity-0 pointer-events-none'}`} 
                />
                
                {/* Node Circle */}
                <div 
                  className={`w-3.5 h-3.5 rounded-full border transition-all duration-500 flex items-center justify-center shadow-sm
                    ${isReached 
                      ? 'border-[#C5A86A] bg-[#C5A86A]' 
                      : 'border-[#C5A86A]/40 bg-[#FAF9F5]'}`}
                >
                  <div 
                    className={`w-1 h-1 rounded-full transition-all duration-500
                      ${isReached ? 'bg-white' : 'bg-transparent'}`} 
                  />
                </div>
              </div>
            )
          })}

        </div>
      </div>
    </section>
  )
}

export default OurStory
