import { useState, useEffect, useRef } from 'react'

const NAV_LINKS = [
  { label: 'HOME',       href: '#home' },
  { label: 'PROPERTIES', href: '#properties' },
  { label: 'OUR STORY',  href: '#story' },
  { label: 'ENQUIRY',    href: '#enquiry' },
  { label: 'CHAT',       href: '#chat' },
]

// Phases:
// 'hero'     → full transparent navbar (in hero section)
// 'collapse' → navbar shrinks & fades out from right
// 'arrow'    → golden arrow shoots L → R
// 'impact'   → burst at right edge
// 'menuicon' → only a golden hamburger icon remains at top-right

function Navbar({ visible }) {
  const [phase,      setPhase]      = useState('hero')
  const [arrowPos,   setArrowPos]   = useState(0)   // 0–100 (vw %)
  const [activeLink, setActiveLink] = useState('HOME')
  const [menuOpen,   setMenuOpen]   = useState(false)
  const animRef    = useRef(null)
  const arrowRaf   = useRef(null)

  // ── Scroll listener ──────────────────────────────────────────────────────
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const heroEnd = window.innerHeight * 0.85
        if (window.scrollY < heroEnd) {
          if (phase !== 'hero') triggerReset()
        } else {
          if (phase === 'hero') triggerArrowSequence()
        }
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase])

  // ── Forward sequence ─────────────────────────────────────────────────────
  const triggerArrowSequence = () => {
    setPhase('collapse')

    animRef.current = setTimeout(() => {
      setArrowPos(0)
      setPhase('arrow')

      const start    = performance.now()
      const duration = 650

      const tick = (now) => {
        const t      = Math.min((now - start) / duration, 1)
        const eased  = t < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2, 3)/2
        setArrowPos(eased * 100)

        if (t < 1) {
          arrowRaf.current = requestAnimationFrame(tick)
        } else {
          setPhase('impact')
          animRef.current = setTimeout(() => setPhase('menuicon'), 300)
        }
      }

      arrowRaf.current = requestAnimationFrame(tick)
    }, 380)
  }

  // ── Reset ────────────────────────────────────────────────────────────────
  const triggerReset = () => {
    clearTimeout(animRef.current)
    cancelAnimationFrame(arrowRaf.current)
    setPhase('hero')
    setArrowPos(0)
    setMenuOpen(false)
  }

  const isHero     = phase === 'hero'
  const isCollapse = phase === 'collapse'
  const isArrow    = phase === 'arrow'
  const isImpact   = phase === 'impact'
  const isMenuIcon = phase === 'menuicon'

  const SHAFT_W = 130
  const HEAD_W  = 30

  return (
    <>
      {/* ════════════════════════════════════════════════════════
          HERO NAVBAR  — visible during hero & collapse phases
      ════════════════════════════════════════════════════════ */}
      <header
        className="fixed top-4 md:top-6 inset-x-0 z-50 px-6 md:px-12 max-w-[1400px] mx-auto
          flex items-center justify-end pointer-events-none"
        style={{
          opacity:         (isHero || isCollapse) ? (visible ? 1 : 0) : 0,
          transform:       (isHero || isCollapse)
            ? `translateY(${visible ? 0 : -24}px) scaleX(${isCollapse ? 0.08 : 1})`
            : 'translateY(-24px) scaleX(0)',
          transformOrigin: 'right center',
          transition:      'opacity 400ms ease, transform 380ms cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {/* Desktop pill */}
        <nav
          className="pointer-events-auto hidden md:flex items-center gap-6 px-6 py-2.5 rounded-full border"
          style={{
            background:    'rgba(4, 6, 22, 0.85)',
            backdropFilter:'blur(16px)',
            borderColor:   'rgba(212,175,55,0.25)',
            boxShadow:     '0 10px 30px -10px rgba(0,0,0,0.5), 0 0 15px rgba(212,175,55,0.05)',
          }}
        >
          <ul className="flex items-center gap-6 list-none m-0 p-0">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = activeLink === label
              return (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => setActiveLink(label)}
                    className={`relative text-[10px] font-bold tracking-[0.2em] uppercase pb-0.5
                      transition-all duration-300 ease-out group
                      ${isActive ? 'text-amber-300' : 'text-white/80 hover:text-white'}`}
                  >
                    {label}
                    <span className={`absolute bottom-0 left-0 h-[1.5px] rounded-full
                      bg-gradient-to-r from-amber-400 to-amber-300
                      transition-all duration-300 ease-out
                      ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          <div className="w-px h-4 bg-white/20" />

          <a
            href="#enquiry"
            className="relative px-5 py-2 text-[9px] font-bold tracking-[0.2em] uppercase
              text-amber-300 border border-amber-400/40 rounded-full overflow-hidden
              transition-all duration-300 hover:text-black group"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-400
              translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10">Book a Visit</span>
          </a>
        </nav>

        {/* Mobile hamburger — hero state */}
        <div className="pointer-events-auto md:hidden">
          <button
            className="w-12 h-12 rounded-full flex flex-col items-center justify-center gap-[5px]"
            style={{
              background:    'rgba(4, 6, 22, 0.85)',
              backdropFilter:'blur(12px)',
              border:        '1px solid rgba(212,175,55,0.25)',
            }}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300 ${menuOpen?'rotate-45 translate-y-[6.5px]':''}`} />
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300 ${menuOpen?'opacity-0':''}`} />
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300 ${menuOpen?'-rotate-45 -translate-y-[6.5px]':''}`} />
          </button>
        </div>
      </header>

      {/* ════════════════════════════════════════════════════════
          GOLDEN ARROW  — flies across during arrow / impact
      ════════════════════════════════════════════════════════ */}
      {(isArrow || isImpact) && (
        <div
          className="fixed z-[60] pointer-events-none"
          style={{ top: 0, left: 0, width: '100vw', height: '56px', display: 'flex', alignItems: 'center' }}
        >
          {/* Shaft + arrowhead composite */}
          <div
            style={{
              position:  'absolute',
              left:      `calc(${arrowPos}vw - ${SHAFT_W + HEAD_W}px)`,
              top:       '50%',
              transform: 'translateY(-50%)',
              display:   'flex',
              alignItems:'center',
            }}
          >
            {/* Glowing shaft */}
            <div
              style={{
                width:        `${SHAFT_W}px`,
                height:       '3.5px',
                background:   'linear-gradient(to right, transparent 0%, #92650a 20%, #D4AF37 55%, #FFD700 80%, #FFFACD 100%)',
                borderRadius: '6px 0 0 6px',
                boxShadow:    '0 0 14px 4px rgba(255,215,0,0.6), 0 0 5px 1px rgba(255,215,0,1)',
              }}
            />
            {/* Arrowhead */}
            <div
              style={{
                width:        0,
                height:       0,
                borderTop:    '11px solid transparent',
                borderBottom: '11px solid transparent',
                borderLeft:   `${HEAD_W}px solid #FFD700`,
                filter:       'drop-shadow(0 0 10px rgba(255,215,0,1))',
                flexShrink:   0,
              }}
            />
          </div>

          {/* Impact burst */}
          {isImpact && (
            <div
              style={{
                position:     'absolute',
                right:        '24px',
                top:          '50%',
                transform:    'translateY(-50%)',
                width:        '100px',
                height:       '100px',
                borderRadius: '50%',
                background:   'radial-gradient(circle, rgba(255,255,200,1) 0%, rgba(255,215,0,0.85) 30%, rgba(255,150,0,0.4) 60%, transparent 75%)',
                animation:    'arrowImpact 300ms ease-out forwards',
                pointerEvents:'none',
              }}
            />
          )}
        </div>
      )}

      {/* ════════════════════════════════════════════════════════
          GOLDEN MENU ICON  — appears after impact at top-right
      ════════════════════════════════════════════════════════ */}
      <div
        className="fixed z-50 pointer-events-none"
        style={{
          top:        '16px',
          right:      '24px',
          opacity:    isMenuIcon ? 1 : 0,
          transform:  isMenuIcon ? 'scale(1) rotate(0deg)' : 'scale(0.3) rotate(-45deg)',
          transition: 'opacity 320ms cubic-bezier(0.34,1.56,0.64,1), transform 380ms cubic-bezier(0.34,1.56,0.64,1)',
          transformOrigin: 'center center',
        }}
      >
        {/* The golden hamburger button */}
        <button
          className="pointer-events-auto w-12 h-12 rounded-full flex flex-col items-center justify-center gap-[5px] relative group"
          style={{
            background:    'rgba(4, 6, 22, 0.92)',
            backdropFilter:'blur(20px)',
            border:        '1.5px solid rgba(212,175,55,0.55)',
            boxShadow:     '0 0 18px rgba(212,175,55,0.35), 0 0 6px rgba(212,175,55,0.6), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
          onClick={() => setMenuOpen(o => !o)}
          aria-label="Toggle navigation menu"
        >
          {/* Golden glow ring pulse */}
          <span
            className="absolute inset-0 rounded-full"
            style={{
              border:    '1px solid rgba(212,175,55,0.4)',
              animation: isMenuIcon ? 'menuIconPulse 2.5s ease-in-out infinite' : 'none',
            }}
          />

          {/* Hamburger lines — turn into X when open */}
          <span
            style={{
              display:         'block',
              width:           '18px',
              height:          '1.5px',
              background:      'linear-gradient(to right, #B8860B, #FFD700)',
              borderRadius:    '2px',
              boxShadow:       '0 0 4px rgba(255,215,0,0.6)',
              transition:      'all 300ms cubic-bezier(0.4,0,0.2,1)',
              transform:       menuOpen ? 'rotate(45deg) translateY(7px)' : 'none',
              transformOrigin: 'center',
            }}
          />
          <span
            style={{
              display:      'block',
              width:        '18px',
              height:       '1.5px',
              background:   'linear-gradient(to right, #B8860B, #FFD700)',
              borderRadius: '2px',
              boxShadow:    '0 0 4px rgba(255,215,0,0.6)',
              transition:   'all 300ms cubic-bezier(0.4,0,0.2,1)',
              opacity:      menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display:         'block',
              width:           '18px',
              height:          '1.5px',
              background:      'linear-gradient(to right, #B8860B, #FFD700)',
              borderRadius:    '2px',
              boxShadow:       '0 0 4px rgba(255,215,0,0.6)',
              transition:      'all 300ms cubic-bezier(0.4,0,0.2,1)',
              transform:       menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none',
              transformOrigin: 'center',
            }}
          />
        </button>

        {/* ── Dropdown navigation drawer ── */}
        <div
          style={{
            position:      'absolute',
            top:           '58px',
            right:         0,
            width:         '240px',
            borderRadius:  '18px',
            background:    'rgba(4, 6, 22, 0.95)',
            backdropFilter:'blur(24px)',
            border:        '1px solid rgba(212,175,55,0.25)',
            boxShadow:     '0 24px 48px -12px rgba(0,0,0,0.8), 0 0 24px rgba(212,175,55,0.1)',
            opacity:       menuOpen ? 1 : 0,
            transform:     menuOpen ? 'translateY(0) scale(1)' : 'translateY(-10px) scale(0.95)',
            transition:    'opacity 280ms ease, transform 280ms cubic-bezier(0.34,1.2,0.64,1)',
            pointerEvents: menuOpen ? 'auto' : 'none',
            overflow:      'hidden',
          }}
        >
          {/* Gold top-border accent */}
          <div style={{
            height:    '2px',
            background:'linear-gradient(to right, transparent, #D4AF37, transparent)',
          }} />

          <ul className="flex flex-col list-none m-0 p-0 px-6 pt-5 pb-4 gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = activeLink === label
              return (
                <li key={label}>
                  <a
                    href={href}
                    onClick={() => { setActiveLink(label); setMenuOpen(false) }}
                    className="group"
                    style={{
                      display:        'flex',
                      alignItems:     'center',
                      gap:            '10px',
                      padding:        '9px 0',
                      textDecoration: 'none',
                      borderBottom:   '1px solid rgba(255,255,255,0.04)',
                    }}
                  >
                    {/* Dot indicator */}
                    <span style={{
                      width:        '5px',
                      height:       '5px',
                      borderRadius: '50%',
                      background:   isActive ? '#FFD700' : 'rgba(212,175,55,0.3)',
                      boxShadow:    isActive ? '0 0 6px rgba(255,215,0,0.8)' : 'none',
                      flexShrink:   0,
                      transition:   'all 250ms',
                    }} />
                    <span
                      style={{
                        fontSize:      '10px',
                        fontWeight:    700,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        color:         isActive ? '#FFD700' : 'rgba(255,255,255,0.75)',
                        transition:    'color 250ms',
                      }}
                    >
                      {label}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Book a Visit CTA */}
          <div style={{ padding: '0 24px 20px' }}>
            <a
              href="#enquiry"
              onClick={() => setMenuOpen(false)}
              style={{
                display:       'block',
                textAlign:     'center',
                padding:       '9px 0',
                fontSize:      '9px',
                fontWeight:    700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color:         '#FFD700',
                border:        '1px solid rgba(212,175,55,0.45)',
                borderRadius:  '999px',
                textDecoration:'none',
                background:    'rgba(212,175,55,0.06)',
                transition:    'all 250ms',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(212,175,55,0.18)'
                e.currentTarget.style.color = '#FFF8DC'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(212,175,55,0.06)'
                e.currentTarget.style.color = '#FFD700'
              }}
            >
              Book a Visit
            </a>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════
          KEYFRAMES
      ════════════════════════════════════════════════════════ */}
      <style>{`
        @keyframes arrowImpact {
          0%   { transform: translateY(-50%) scale(0.1); opacity: 1; }
          55%  { transform: translateY(-50%) scale(1.5); opacity: 0.85; }
          100% { transform: translateY(-50%) scale(2.2); opacity: 0; }
        }
        @keyframes menuIconPulse {
          0%,100% { transform: scale(1);    opacity: 0.7; }
          50%      { transform: scale(1.18); opacity: 0.2; }
        }
      `}</style>
    </>
  )
}

export default Navbar