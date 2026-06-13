import './App.css'
import Hero from './components/Hero'
import OurStory from './components/OurStory'
import Properties from './components/Properties'
import Contact from './components/Contact'

function App() {
  return (
    <div className="relative w-full min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden font-sans antialiased">
      <Hero />
      {/* Gradient spacer: Hero (black) to Our Story (off-white) */}
      <div className="w-full h-16 md:h-24 bg-gradient-to-b from-black to-[#FAF8F5]" />
      
      <OurStory />
      {/* Gradient spacer: Our Story (off-white) to Properties (dark blue) */}
      <div className="w-full h-16 md:h-24 bg-gradient-to-b from-[#FAF6EE] to-[#0b1120]" />
      
      <Properties />
      {/* Gradient spacer: Properties (dark slate) to Contact (white) */}
      <div className="w-full h-16 md:h-24 bg-gradient-to-b from-[#1e293b] to-white" />
      
      <Contact />
    </div>
  )
}


export default App
