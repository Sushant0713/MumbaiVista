import './App.css'
import Hero from './components/Hero'
import OurStory from './components/OurStory'
import Properties from './components/Properties'

function App() {
  return (
    <div className="relative w-full min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden font-sans antialiased">
      <Hero />
      <OurStory />
      <Properties />
    </div>
  )
}


export default App
