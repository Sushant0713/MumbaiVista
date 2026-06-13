import { useState, useEffect, useRef } from 'react'
import bgImage from '../assets/PropertiesPNGs/bg.png'
import andheriImg from '../assets/PropertiesPNGs/Andheri.png'
import andheriImg1 from '../assets/PropertiesPNGs/Andheri_1.1.png'
import andheriImg2 from '../assets/PropertiesPNGs/Andheri_1.2.png'
import andheriImg3 from '../assets/PropertiesPNGs/Andheri_1.3.png'
import andheriImg4 from '../assets/PropertiesPNGs/Andheri_1.4.png'
import andheriImg5 from '../assets/PropertiesPNGs/Andheri_1.5.png'
import goregaonImg from '../assets/PropertiesPNGs/Goreagaon.png'
import maladImg from '../assets/PropertiesPNGs/Malad.png'
import prabhadeviImg from '../assets/PropertiesPNGs/Prabhadevi.png'

const propertyData = {
  andheri: {
    title: 'ANDHERI',
    subtitle: 'Its strategic location near business hubs, metro networks, and the airport makes it a preferred choice for investors, homebuyers, and businesses.',
    image: andheriImg,
    imageClass: 'w-full h-full object-cover object-bottom',
    hotspots: [
      {
        id: 'wing-a',
        title: 'WING A',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 23.5,
        y: 59,
        lineHeight: '6%',
        cardBottom: '48%',
        iconType: 'building',
      },
      {
        id: 'wing-b',
        title: 'WING B',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 36.5,
        y: 65,
        lineHeight: '3%',
        cardBottom: '39%',
        iconType: 'building',
      },
      {
        id: 'club-house',
        title: 'CLUB HOUSE',
        subtitleLine1: 'Amenities &',
        subtitleLine2: 'Leisure',
        x: 48.5,
        y: 77,
        lineHeight: '8%',
        cardBottom: '32%',
        iconType: 'leisure',
      },
      {
        id: 'wing-c',
        title: 'WING C',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 68.2,
        y: 63,
        lineHeight: '3%',
        cardBottom: '41%',
        iconType: 'building',
      },
      {
        id: 'wing-d',
        title: 'WING D',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 78.5,
        y: 59,
        lineHeight: '6%',
        cardBottom: '48%',
        iconType: 'building',
      },
    ]
  },
  goregaon: {
    title: 'GOREGAON',
    subtitle: 'Goregaon is a rapidly growing real estate hub in Mumbai, known for its modern residential communities, commercial developments, and excellent connectivity through metro, rail, and road networks.',
    image: goregaonImg,
    imageClass: 'w-full h-full object-cover object-bottom',
    hotspots: [
      {
        id: 'wing-a',
        title: 'WING A',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 23.6,
        cardX: 36.0,
        y: 69.0,
        lineHeight: '6%',
        cardBottom: '37.5%',
        iconType: 'building',
      },
      {
        id: 'wing-b',
        title: 'WING B',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 48.7,
        y: 68.0,
        lineHeight: '15%',
        cardBottom: '44.5%',
        iconType: 'building',
      },
      {
        id: 'wing-c',
        title: 'WING C',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 76.8,
        cardX: 63.0,
        y: 69.0,
        lineHeight: '8%',
        cardBottom: '39.5%',
        iconType: 'building',
      },
    ]
  },
  malad: {
    title: 'MALAD',
    subtitle: 'Malad is a thriving real estate destination in Mumbai, offering a blend of premium residential projects, commercial spaces, and vibrant lifestyle amenities.',
    image: maladImg,
    imageClass: 'w-full h-full object-cover object-bottom',
    hotspots: [
      {
        id: 'wing-a',
        title: 'WING A',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 15.9,
        cardX: 40.0,
        y: 62.0,
        lineHeight: '3%',
        cardBottom: '41.0%',
        iconType: 'building',
      },
      {
        id: 'wing-b',
        title: 'WING B',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 82.6,
        cardX: 63.0,
        y: 62.0,
        lineHeight: '3%',
        cardBottom: '41.0%',
        iconType: 'building',
      },
    ]
  },
  prabhadevi: {
    title: 'PRABHADEVI',
    subtitle: 'Prabhadevi is one of Mumbai’s most prestigious real estate locations, known for its luxury residential towers, premium commercial spaces, and stunning sea-view properties.',
    image: prabhadeviImg,
    imageClass: 'w-full h-full object-cover object-bottom',
    hotspots: [
      {
        id: 'wing-a',
        title: 'WING A',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 22.1,
        cardX: 35.0,
        y: 70.0,
        lineHeight: '9.5%',
        cardBottom: '40.1%',
        iconType: 'building',
      },
      {
        id: 'club-house',
        title: 'CLUB HOUSE',
        subtitleLine1: 'Amenities &',
        subtitleLine2: 'Leisure',
        x: 52.8,
        y: 70.0,
        lineHeight: '12.5%',
        cardBottom: '42.5%',
        iconType: 'leisure',
      },
      {
        id: 'wing-b',
        title: 'WING B',
        subtitleLine1: '2BHK & 3BHK',
        subtitleLine2: 'Apartments',
        x: 77.7,
        cardX: 85.0,
        y: 60.0,
        lineHeight: '5.8%',
        cardBottom: '46.5%',
        iconType: 'building',
      },
    ]
  }
}

function Properties() {
  const [activeProperty, setActiveProperty] = useState('andheri')
  const [fadeState, setFadeState] = useState('in')
  const [isLocked, setIsLocked] = useState(false)
  const [activeHotspotId, setActiveHotspotId] = useState(null)
  const [hoveredHotspotId, setHoveredHotspotId] = useState(null)

  const sectionRef = useRef(null)
  const touchStartY = useRef(0)

  // Responsive state
  const [isMobileView, setIsMobileView] = useState(false)
  const [isSmallMobile, setIsSmallMobile] = useState(false)

  // Slider state for mobile responsive view
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef(0)

  // Reset slide index when activeProperty changes
  useEffect(() => {
    setActiveIndex(0)
  }, [activeProperty])


  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 1024)
      setIsSmallMobile(window.innerWidth < 768)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const current = propertyData[activeProperty]

  const handlePrevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? current.hotspots.length - 1 : prev - 1))
  }

  const handleNextSlide = () => {
    setActiveIndex((prev) => (prev === current.hotspots.length - 1 ? 0 : prev + 1))
  }

  const handlePrevLocation = () => {
    const keys = ['andheri', 'goregaon', 'malad', 'prabhadevi']
    const currentIdx = keys.indexOf(activeProperty)
    const prevIdx = currentIdx === 0 ? keys.length - 1 : currentIdx - 1
    const targetKey = keys[prevIdx]
    setActiveProperty(targetKey)
  }

  const handleNextLocation = () => {
    const keys = ['andheri', 'goregaon', 'malad', 'prabhadevi']
    const currentIdx = keys.indexOf(activeProperty)
    const nextIdx = currentIdx === keys.length - 1 ? 0 : currentIdx + 1
    const targetKey = keys[nextIdx]
    setActiveProperty(targetKey)
  }

  const handleHorizontalTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleHorizontalTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX
    const diffX = touchStartX.current - touchEndX // positive is swipe left (next)

    if (diffX > 50) {
      handleNextSlide()
    } else if (diffX < -50) {
      handlePrevSlide()
    }
  }

  // Transition controller
  const transitionTo = (newProperty) => {
    if (window.innerWidth < 768) {
      setActiveProperty(newProperty)
      return
    }

    setIsLocked(true)
    setFadeState('out')
    setActiveHotspotId(null)
    setHoveredHotspotId(null)

    setTimeout(() => {
      setActiveProperty(newProperty)
      setFadeState('in')

      setTimeout(() => {
        setIsLocked(false)
      }, 700)
    }, 350)
  }

  // Handle Wheel Scroll transitions
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleWheel = (e) => {
      if (window.innerWidth < 768) return

      const rect = section.getBoundingClientRect()
      const inView = rect.top <= 100 && rect.bottom >= 100
      if (!inView) return

      if (isLocked) {
        e.preventDefault()
        return
      }

      if (e.deltaY > 0 && activeProperty === 'andheri') {
        e.preventDefault()
        transitionTo('goregaon')
      } else if (e.deltaY > 0 && activeProperty === 'goregaon') {
        e.preventDefault()
        transitionTo('malad')
      } else if (e.deltaY > 0 && activeProperty === 'malad') {
        e.preventDefault()
        transitionTo('prabhadevi')
      } else if (e.deltaY < 0 && activeProperty === 'prabhadevi') {
        e.preventDefault()
        transitionTo('malad')
      } else if (e.deltaY < 0 && activeProperty === 'malad') {
        e.preventDefault()
        transitionTo('goregaon')
      } else if (e.deltaY < 0 && activeProperty === 'goregaon') {
        e.preventDefault()
        transitionTo('andheri')
      }
    }

    section.addEventListener('wheel', handleWheel, { passive: false })
    return () => {
      section.removeEventListener('wheel', handleWheel)
    }
  }, [activeProperty, isLocked])

  // Handle Mobile Touch Scroll transitions
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY
    }

    const handleTouchMove = (e) => {
      if (window.innerWidth < 768) return

      const rect = section.getBoundingClientRect()
      const inView = rect.top <= 100 && rect.bottom >= 100
      if (!inView) return

      if (isLocked) {
        e.preventDefault()
        return
      }

      const touchEndY = e.touches[0].clientY
      const diffY = touchStartY.current - touchEndY // positive = swipe up (scroll down)

      if (Math.abs(diffY) > 55) {
        if (diffY > 0 && activeProperty === 'andheri') {
          e.preventDefault()
          transitionTo('goregaon')
        } else if (diffY > 0 && activeProperty === 'goregaon') {
          e.preventDefault()
          transitionTo('malad')
        } else if (diffY > 0 && activeProperty === 'malad') {
          e.preventDefault()
          transitionTo('prabhadevi')
        } else if (diffY < 0 && activeProperty === 'prabhadevi') {
          e.preventDefault()
          transitionTo('malad')
        } else if (diffY < 0 && activeProperty === 'malad') {
          e.preventDefault()
          transitionTo('goregaon')
        } else if (diffY < 0 && activeProperty === 'goregaon') {
          e.preventDefault()
          transitionTo('andheri')
        }
      }
    }

    section.addEventListener('touchstart', handleTouchStart)
    section.addEventListener('touchmove', handleTouchMove, { passive: false })

    return () => {
      section.removeEventListener('touchstart', handleTouchStart)
      section.removeEventListener('touchmove', handleTouchMove)
    }
  }, [activeProperty, isLocked])

  const renderIcon = (type) => {
    if (type === 'building') {
      return (
        <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21V3.75c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m-9.75 0h12.75M12 6.75h.008v.008H12V6.75zm.008 3h-.008v.008h.008v-.008zm-3 0h.008v.008h-.008v-.008zm6 0h.008v.008h-.008v-.008zm-6 3h.008v.008h-.008v-.008zm3 0h.008v.008H12v-.008zm3 0h.008v.008h-.008v-.008zm-6 3h.008v.008h-.008v-.008zm3 0h.008v.008H12v-.008zm3 0h.008v.008h-.008v-.008z" />
        </svg>
      )
    }
    return (
      <svg className="w-4.5 h-4.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.6-.4-1-1-1h-3.5L14 7h-4L6 12H2c-.6 0-1 .4-1 1v3c0 .6.4 1 1 1h2" />
        <path d="M7 17v2M17 17v2" />
        <path d="M5 12V9c0-1.7 1.3-3 3-3h3" />
      </svg>
    )
  }

  if (isSmallMobile) {
    const activeHotspots = current.hotspots
    const andheriImages = [andheriImg1, andheriImg2, andheriImg3, andheriImg4, andheriImg5]

    return (
      <section
        ref={sectionRef}
        id="properties"
        className="w-full min-h-screen relative overflow-hidden flex flex-col justify-start transition-colors duration-1000 shadow-2xl pt-6 pb-8"
        style={{
          background: 'linear-gradient(180deg, #0A1E3F 0%, #102A54 35%, #1B4985 70%, #4FA3E3 100%)',
        }}
      >
        {/* Location Navigation Bar at the top */}
        <div className="w-full flex-col items-center justify-center text-center px-6 pt-4 pb-2 z-20 flex">
          {/* Flex row with arrows on both sides of the location title */}
          <div className="flex items-center justify-between w-full max-w-[340px] mb-2">
            <button 
              onClick={handlePrevLocation}
              className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white active:scale-90 transition-all cursor-pointer shadow-md hover:bg-white/20"
              aria-label="Previous Location"
            >
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <h2 className="font-sans font-black select-none leading-none uppercase text-white tracking-[0.10em] text-[38px] mx-4 flex-grow truncate" style={{ textShadow: '0 4px 16px rgba(0,0,0,0.3)' }}>
              {current.title}
            </h2>

            <button 
              onClick={handleNextLocation}
              className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/15 flex items-center justify-center text-white active:scale-90 transition-all cursor-pointer shadow-md hover:bg-white/20"
              aria-label="Next Location"
            >
              <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          
          <p className="font-sans select-none leading-relaxed text-white/80 text-[13px] font-normal tracking-wide max-w-[310px]">
            {current.subtitle}
          </p>
        </div>

        {/* Slider Section */}
        <div className="w-full flex-grow flex flex-col justify-center items-center z-20 mt-4 pb-4 relative">
          <div 
            className="relative w-full max-w-[290px] aspect-[3.8/5.5]"
            onTouchStart={handleHorizontalTouchStart}
            onTouchEnd={handleHorizontalTouchEnd}
          >
            {activeHotspots.map((activeHotspot, idx) => {
              const L = activeHotspots.length
              const forwardDist = (idx - activeIndex + L) % L

              let diff = null
              if (forwardDist === 0) {
                diff = 0
              } else if (forwardDist === 1) {
                diff = 1
              } else if (forwardDist === L - 1 && L > 2) {
                diff = -1
              }

              if (diff === null) return null

              const zIndex = diff === 0 ? 30 : diff === 1 ? 20 : 10
              const scale = diff === 0 ? 1 : 0.93
              const translateX = diff === 0 ? -25 : diff === 1 ? 85 : -340
              const opacity = diff === 0 ? 1 : diff === 1 ? 0.65 : 0
              const cardImage = activeProperty === 'andheri' ? andheriImages[idx] : current.image

              return (
                <div 
                  key={activeHotspot.id} 
                  className="absolute inset-0 transition-all duration-500 ease-out"
                  style={{
                    zIndex: zIndex,
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    opacity: opacity,
                    pointerEvents: diff === 0 || diff === 1 ? 'auto' : 'none'
                  }}
                >
                  {/* Transparent overlay to allow tapping on the peeking next card to slide to it */}
                  {diff === 1 && (
                    <div 
                      onClick={(e) => {
                        e.stopPropagation()
                        handleNextSlide()
                      }}
                      className="absolute inset-0 z-50 cursor-pointer rounded-[24px]"
                    />
                  )}

                  {/* Slide Card */}
                  <div className="w-full h-full rounded-[24px] overflow-hidden bg-white shadow-[0_12px_36px_rgba(0,0,0,0.3)] border border-white/20 flex flex-col">
                    {/* Image Header */}
                    <div className="w-full h-[58%] relative overflow-hidden bg-slate-950">
                      <img 
                        src={cardImage} 
                        className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105" 
                        alt={activeHotspot.title} 
                      />
                      
                      {/* Floating Badge */}
                      <div className="absolute top-3.5 left-3.5 bg-[#0A2540]/80 backdrop-blur-md rounded-full py-1 pl-1 pr-3 border border-white/10 flex items-center shadow-md">
                        <div className="w-6 h-6 rounded-full bg-amber-400 flex items-center justify-center flex-shrink-0 shadow-inner">
                          {renderIcon(activeHotspot.iconType)}
                        </div>
                        <span className="text-white text-[8px] font-extrabold tracking-wider uppercase ml-1.5">
                          {activeHotspot.title}
                        </span>
                      </div>
                      
                      {/* Gradient overlay */}
                      <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </div>

                    {/* Card Details */}
                    <div className="w-full h-[42%] p-4.5 bg-white flex flex-col justify-between text-left">
                      <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-amber-500 text-[8px] font-extrabold tracking-[0.18em] uppercase">
                            {current.title}
                          </span>
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                          <span className="text-slate-400 text-[8px] font-bold tracking-[0.1em] uppercase">
                            PRESTIGIOUS
                          </span>
                        </div>
                        <h3 className="text-[#0A2540] text-lg font-black mt-1 leading-tight tracking-wide uppercase truncate">
                          {activeHotspot.title}
                        </h3>
                        <div className="flex flex-col mt-2 min-w-0">
                          <span className="text-slate-500 text-[10px] font-bold tracking-wide leading-normal truncate">
                            {activeHotspot.subtitleLine1}
                          </span>
                          <span className="text-slate-400 text-[9px] font-semibold tracking-wide leading-normal truncate">
                            {activeHotspot.subtitleLine2}
                          </span>
                        </div>
                      </div>

                      {/* Explorer Call to Action */}
                      <button className="w-full py-2.5 px-3 bg-[#0A2540] hover:bg-[#103459] text-white rounded-xl text-[9px] font-extrabold tracking-wider uppercase flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 shadow-md shadow-[#0A2540]/15">
                        <span>Explore Layout</span>
                        <div className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center">
                          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.8">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Left/Right Arrow Navigation (screen-aligned to prevent card overlap) */}
          <button 
            onClick={handlePrevSlide}
            className="absolute left-2.5 top-[50%] -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#0A2540] active:scale-90 transition-all z-50 cursor-pointer shadow-lg hover:bg-white border border-slate-100"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button 
            onClick={handleNextSlide}
            className="absolute right-2.5 top-[50%] -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-[#0A2540] active:scale-90 transition-all z-50 cursor-pointer shadow-lg hover:bg-white border border-slate-100"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>



        {/* Subtle sky/cloud texture at the bottom */}
        <div className="absolute bottom-0 left-0 w-full pointer-events-none z-10 select-none overflow-hidden h-[100px]">
          <svg
            viewBox="0 0 1440 200"
            preserveAspectRatio="none"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full opacity-20"
          >
            <path
              d="M0,140 C240,90 480,75 720,115 C960,155 1200,105 1440,130 L1440,200 L0,200 Z"
              fill="#FFFFFF"
            />
            <path
              d="M0,80 C360,20 720,120 1080,60 C1260,30 1380,70 1440,90 L1440,200 L0,200 Z"
              fill="#FFFFFF"
              opacity="0.4"
            />
          </svg>
        </div>
      </section>
    )
  }

  return (
    <section
      ref={sectionRef}
      id="properties"
      className="w-full h-screen max-h-screen relative overflow-hidden flex flex-col justify-end transition-colors duration-1000"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      {/* Cloud Effect for merging sections */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-10 select-none">
        <div className="w-full h-3 bg-[#FAF6EE] absolute top-0 left-0" />

        <div
          className="w-full h-8 absolute top-0 left-0"
          style={{
            background:
              'linear-gradient(to bottom, #FAF6EE 0%, rgba(250, 246, 238, 0.7) 50%, rgba(250, 246, 238, 0) 100%)',
          }}
        />

        <div
          className="w-full h-12 absolute top-0 left-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(250, 246, 238, 0.8) 0%, rgba(250, 246, 238, 0.3) 60%, rgba(250, 246, 238, 0) 100%)',
          }}
        />

        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[50px] relative"
          style={{ transform: 'translateY(-1px)' }}
        >
          <path
            d="M0,90 C150,50 280,35 420,65 C560,95 680,65 820,75 C960,85 1100,45 1240,55 C1380,65 1440,90 1440,90 L1440,0 L0,0 Z"
            fill="#FAF6EE"
            opacity="0.4"
          />

          <path
            d="M0,60 C120,25 240,25 360,55 C480,85 600,75 720,55 C840,35 960,45 1080,60 C1200,75 1320,65 1440,50 L1440,0 L0,0 Z"
            fill="#FAF6EE"
          />
        </svg>
      </div>

      {/* Section Heading & Subtitle */}
      <div 
        className={isMobileView
          ? `absolute inset-x-0 top-[10%] md:top-[8%] lg:top-[6%] z-10 flex flex-col items-center justify-center text-center pointer-events-none px-6 transition-opacity duration-300 ${
              fadeState === 'in' ? 'opacity-100' : 'opacity-0'
            }`
          : `absolute inset-x-0 top-[10%] md:top-[8%] lg:top-[6%] z-10 flex flex-col items-center justify-center text-center pointer-events-none px-6 transition-all duration-700 transform ${
              fadeState === 'in' ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2'
            }`
        }
      >
        <h2
          className={isMobileView
            ? `font-sans font-bold select-none leading-none whitespace-nowrap opacity-100 mb-2 md:mb-3 transition-all duration-500 ease-out transform ${
                fadeState === 'in' ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95'
              }`
            : "font-sans font-bold select-none leading-none whitespace-nowrap opacity-100 mb-2 md:mb-3"
          }
          style={{
            color: '#FFFFFF',
            fontSize: '5.8vw',
            letterSpacing: '0.16em',
            textShadow: '0 8px 32px rgba(0,0,0,0.35)',
          }}
        >
          {current.title}
        </h2>

        <p
          className={isMobileView
            ? `font-sans select-none leading-relaxed px-4 max-w-xl md:max-w-2xl lg:max-w-3xl text-[10px] sm:text-xs md:text-sm lg:text-[14px] font-normal transition-all duration-500 delay-100 ease-out transform ${
                fadeState === 'in' ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
              }`
            : "font-sans select-none leading-relaxed px-4 max-w-xl md:max-w-2xl lg:max-w-3xl text-[10px] sm:text-xs md:text-sm lg:text-[14px] font-normal"
          }
          style={{
            color: 'rgba(255, 255, 255, 0.85)',
            letterSpacing: '0.04em',
            textShadow: '0 2px 10px rgba(0,0,0,0.35)',
          }}
        >
          {current.subtitle}
        </p>
      </div>      {/* Property Buildings Wrapper */}
      <div 
        className={isMobileView
          ? `w-full h-[55vh] md:h-[58vh] lg:h-[60vh] relative overflow-visible transition-all duration-500 ease-out transform ${
              fadeState === 'in' ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-98 translate-y-4'
            }`
          : `w-full h-[55vh] md:h-[58vh] lg:h-[60vh] relative overflow-visible ${
              fadeState === 'in' ? 'opacity-100 scale-100' : 'opacity-0 scale-98 translate-y-1'
            }`
        }
        onClick={() => setActiveHotspotId(null)}
      >
        <div className="w-[125vw] md:w-[120vw] h-auto aspect-[1692/970] absolute bottom-0 left-1/2 -translate-x-1/2">
          <img
            src={current.image}
            alt={current.title}
            className={`${current.imageClass} pointer-events-none select-none transition-all duration-700`}
          />   {/* Interactive Hotspots Map */}
          {current.hotspots.map((hotspot) => {
            const isOpen = activeHotspotId === hotspot.id
            const isHovered = hoveredHotspotId === hotspot.id

            return (
              <div key={hotspot.id}>
                {/* 1. Pulsing Dot (Heartbeat Effect) */}
                <button
                  className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-30 pointer-events-auto transition-transform duration-300 focus:outline-none"
                  style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                  onMouseEnter={() => setHoveredHotspotId(hotspot.id)}
                  onMouseLeave={() => setHoveredHotspotId(null)}
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveHotspotId(isOpen ? null : hotspot.id)
                  }}
                >
                  <div className="relative flex items-center justify-center w-5 h-5">
                    {/* Concentric Heartbeat Rings */}
                    <div className="absolute w-7 h-7 bg-white/45 rounded-full animate-heartbeat-pulse" />
                    <div className="absolute w-5 h-5 bg-white/20 rounded-full animate-ping" style={{ animationDuration: '3s' }} />
                    <div className="w-2 h-2 bg-white rounded-full shadow-lg border border-slate-300" />
                  </div>
                </button>

                {/* 2. Dotted Connector Line (Vertical) */}
                <div
                  className="absolute -translate-x-1/2 w-0 border-l border-dotted border-white/70 pointer-events-none transition-all duration-300 z-25"
                  style={{
                    left: `${hotspot.x}%`,
                    bottom: `${100 - hotspot.y}%`,
                    height: hotspot.lineHeight,
                  }}
                />

                {/* Optional Horizontal Dotted Connector Line for L-shape */}
                {hotspot.cardX !== undefined && (
                  <div
                    className="absolute border-t border-dotted border-white/70 pointer-events-none transition-all duration-300 z-25"
                    style={{
                      left: `${Math.min(hotspot.x, hotspot.cardX)}%`,
                      width: `${Math.abs(hotspot.x - hotspot.cardX)}%`,
                      bottom: `calc(${100 - hotspot.y}% + ${hotspot.lineHeight})`,
                      height: '0px',
                    }}
                  />
                )}

                {/* 3. Popup Card */}
                <div
                  className={`absolute -translate-x-1/2 z-40 transition-all duration-300 pointer-events-none
                    ${isOpen || isHovered
                      ? 'opacity-100 scale-100 translate-y-0'
                      : 'opacity-0 scale-90 translate-y-2 pointer-events-none md:opacity-100 md:scale-100 md:translate-y-0 md:pointer-events-auto'
                    }`}
                  style={{
                    left: `${hotspot.cardX !== undefined ? hotspot.cardX : hotspot.x}%`,
                    bottom: hotspot.cardBottom,
                  }}
                  onMouseEnter={() => setHoveredHotspotId(hotspot.id)}
                  onMouseLeave={() => setHoveredHotspotId(null)}
                >
                  {/* Card Body */}
                  <div className="relative bg-white rounded-full py-1.5 pl-1.5 pr-4 flex items-center shadow-[0_15px_30px_-5px_rgba(0,0,0,0.22)] border border-slate-200 pointer-events-auto hover:border-gold-ref/30 transition-all duration-300 group cursor-pointer min-w-[140px] md:min-w-[160px] lg:min-w-[170px] select-none">
                    
                    {/* Left Icon (Navy Circle) */}
                    <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#0A2540] flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-inner">
                      {renderIcon(hotspot.iconType)}
                    </div>

                    {/* Text Container */}
                    <div className="flex flex-col ml-2.5 mr-2 text-left">
                      <span className="text-[#0A2540] text-[9px] md:text-[10px] lg:text-[11px] font-extrabold tracking-wider leading-none uppercase">
                        {hotspot.title}
                      </span>
                      <span className="text-slate-500 text-[8px] md:text-[8.5px] lg:text-[9.5px] font-semibold tracking-wide mt-0.5 md:mt-1 leading-tight whitespace-nowrap">
                        {hotspot.subtitleLine1}
                      </span>
                      <span className="text-slate-500 text-[8px] md:text-[8.5px] lg:text-[9.5px] font-semibold tracking-wide leading-tight whitespace-nowrap">
                        {hotspot.subtitleLine2}
                      </span>
                    </div>

                    {/* Right Arrow */}
                    <div className="ml-auto w-4.5 h-4.5 md:w-5 md:h-5 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 group-hover:bg-slate-100 transition-colors duration-300">
                      <svg className="w-2.5 h-2.5 text-[#0A2540] transform group-hover:translate-x-0.5 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                      </svg>
                    </div>

                    {/* Tooltip Arrow Pointer at the bottom */}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-white drop-shadow-[0_3px_2px_rgba(0,0,0,0.06)]" />
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Properties