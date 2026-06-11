import { useState, useEffect } from 'react'
import logoImg from '../assets/HeroPNGs/homevistalogo.png'

const NAV_LINKS = [
  { label: 'HOME',       href: '#home' },
  { label: 'PROPERTIES', href: '#properties' },
  { label: 'OUR STORY',  href: '#story' },
  { label: 'ENQUIRY',    href: '#enquiry' },
  { label: 'CHAT',       href: '#chat' },
]

function Navbar({ visible }) {
  const [scrolled,    setScrolled]    = useState(false)
  const [activeLink,  setActiveLink]  = useState('HOME')
  const [menuOpen,    setMenuOpen]    = useState(false)

  /* Scroll-aware state */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* ──────────── SEPARATE FLOATING LOGO (Absolute Topest Left Corner) ──────────── */}
      <div 
        className={`fixed left-4 md:left-8 top-2 md:top-4 z-30 select-none pointer-events-auto transition-all duration-700 ease-out
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}
      >
        <a href="#" className="flex items-center group">
          <div className="relative flex-shrink-0">
            {/* Ambient glow behind logo */}
            <div className="absolute inset-0 bg-amber-400/20 blur-xl rounded-full scale-150 opacity-0
              group-hover:opacity-100 transition-opacity duration-500" />
            <img
              src={logoImg}
              alt="HomeVista Logo"
              className="relative h-20 md:h-30 w-auto object-contain drop-shadow-lg
                transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        </a>
      </div>

      {/* ──────────── NAVIGATION CONTAINER ──────────── */}
      <header
        className={`fixed top-4 md:top-6 inset-x-0 z-20 px-6 md:px-12 max-w-[1400px] mx-auto flex items-center justify-end pointer-events-none transition-all duration-700 ease-out
          ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'}`}
      >
        {/* ──────────── DESKTOP NAVIGATION PILL ──────────── */}
        <nav
          className="pointer-events-auto hidden md:flex items-center gap-6 px-6 py-2.5 rounded-full border transition-all duration-500"
          style={{
            background: scrolled
              ? 'rgba(4, 6, 22, 0.85)'
              : 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(16px)',
            borderColor: scrolled ? 'rgba(212, 175, 55, 0.25)' : 'rgba(255, 255, 255, 0.1)',
            boxShadow: scrolled 
              ? '0 10px 30px -10px rgba(0, 0, 0, 0.5), 0 0 15px rgba(212, 175, 55, 0.05)' 
              : 'none',
          }}
        >
          {/* Navigation Links */}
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
                    {/* Underline accent stripe */}
                    <span
                      className={`absolute bottom-0 left-0 h-[1.5px] rounded-full
                        bg-gradient-to-r from-amber-400 to-amber-300
                        transition-all duration-300 ease-out
                        ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}
                    />
                  </a>
                </li>
              )
            })}
          </ul>

          {/* Divider line */}
          <div className="w-px h-4 bg-white/20" />

          {/* Call to Action button */}
          <a
            href="#enquiry"
            className="relative px-5 py-2 text-[9px] font-bold tracking-[0.2em] uppercase
              text-amber-300 border border-amber-400/40 rounded-full overflow-hidden
              transition-all duration-300 hover:text-black group"
          >
            {/* Vertical sweep background effect */}
            <span className="absolute inset-0 bg-gradient-to-r from-amber-500 to-amber-400
              translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative z-10">Book a Visit</span>
          </a>
        </nav>

        {/* ──────────── MOBILE HAMBURGER BUTTON ──────────── */}
        <div className="pointer-events-auto md:hidden">
          <button
            className="w-12 h-12 rounded-full flex flex-col items-center justify-center gap-[4px] transition-all duration-300"
            style={{
              background: scrolled ? 'rgba(4, 6, 22, 0.85)' : 'rgba(255, 255, 255, 0.05)',
              backdropFilter: 'blur(12px)',
              border: scrolled ? '1px solid rgba(212, 175, 55, 0.25)' : '1px solid rgba(255, 255, 255, 0.1)',
            }}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300
              ${menuOpen ? 'rotate-45 translate-y-[5.5px]' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300
              ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300
              ${menuOpen ? '-rotate-45 -translate-y-[5.5px]' : ''}`} />
          </button>
        </div>

        {/* ──────────── MOBILE FLOATING DRAWER ──────────── */}
        <div
          className={`absolute right-6 top-20 w-64 rounded-2xl border transition-all duration-400 ease-in-out pointer-events-auto md:hidden overflow-hidden
            ${menuOpen ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 -translate-y-4 scale-95 pointer-events-none'}`}
          style={{
            background: 'rgba(4, 6, 22, 0.92)',
            backdropFilter: 'blur(20px)',
            borderColor: 'rgba(212, 175, 55, 0.2)',
            boxShadow: '0 20px 40px -15px rgba(0, 0, 0, 0.7)',
          }}
        >
          <ul className="flex flex-col p-6 gap-4 list-none m-0">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  onClick={() => { setActiveLink(label); setMenuOpen(false) }}
                  className={`block text-[10.5px] font-semibold tracking-[0.2em] uppercase transition-colors duration-200
                    ${activeLink === label ? 'text-amber-300' : 'text-white/80 hover:text-amber-300'}`}
                >
                  {label}
                </a>
              </li>
            ))}
            <div className="h-px bg-white/10 my-2" />
            <li>
              <a
                href="#enquiry"
                onClick={() => setMenuOpen(false)}
                className="block text-center px-4 py-2.5 text-[9.5px] font-bold tracking-[0.2em] uppercase
                  text-amber-300 border border-amber-400/50 rounded-full hover:bg-amber-400/10 transition-all duration-200"
              >
                Book a Visit
              </a>
            </li>
          </ul>
        </div>
      </header>
    </>
  )
}

export default Navbar