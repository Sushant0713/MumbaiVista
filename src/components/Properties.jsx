// import bgImage from '../assets/PropertiesPNGs/bg.png'
// import propertyImg from '../assets/PropertiesPNGs/img-property1.png'

// function Properties() {
//   return (
//     <section 
//       id="properties" 
//       className="w-full min-h-screen relative overflow-hidden"
//       style={{
//         backgroundImage: `url(${bgImage})`,
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         backgroundRepeat: 'no-repeat'
//       }}
//     >
//       {/* Cloud Effect for merging sections */}
//       <div className="absolute top-0 left-0 w-full pointer-events-none z-10 select-none">
//         {/* Layer 1: Solid Seam Blend (extremely narrow) */}
//         <div className="w-full h-3 bg-[#FAF6EE] absolute top-0 left-0" />

//         {/* Layer 2: Dense Mist Gradient */}
//         <div 
//           className="w-full h-16 absolute top-0 left-0" 
//           style={{
//             background: 'linear-gradient(to bottom, #FAF6EE 0%, rgba(250, 246, 238, 0.7) 50%, rgba(250, 246, 238, 0) 100%)'
//           }}
//         />

//         {/* Layer 3: Soft Ambient Mist (extends further down) */}
//         <div 
//           className="w-full h-32 absolute top-0 left-0" 
//           style={{
//             background: 'linear-gradient(to bottom, rgba(250, 246, 238, 0.8) 0%, rgba(250, 246, 238, 0.3) 60%, rgba(250, 246, 238, 0) 100%)'
//           }}
//         />

//         {/* SVG Puffy Clouds */}
//         <svg 
//           viewBox="0 0 1440 120" 
//           fill="none" 
//           xmlns="http://www.w3.org/2000/svg" 
//           className="w-full h-auto relative"
//           style={{ transform: 'translateY(-1px)' }}
//         >
//           {/* Back Cloud Layer (semi-transparent) */}
//           <path 
//             d="M0,90 C150,50 280,35 420,65 C560,95 680,65 820,75 C960,85 1100,45 1240,55 C1380,65 1440,90 1440,90 L1440,0 L0,0 Z" 
//             fill="#FAF6EE" 
//             opacity="0.4" 
//           />
//           {/* Front Cloud Layer (solid merging with OurStory bottom) */}
//           <path 
//             d="M0,60 C120,25 240,25 360,55 C480,85 600,75 720,55 C840,35 960,45 1080,60 C1200,75 1320,65 1440,50 L1440,0 L0,0 Z" 
//             fill="#FAF6EE" 
//           />
//         </svg>
//       </div>

//       {/* Section Heading */}
//       <div className="absolute top-40 left-1/2 -translate-x-1/2 text-center z-30 w-full px-6 flex flex-col items-center">
        
//         <h2 className="font-serif-ref text-[90px] md:text-[220px] lg:text-[280px] text-white tracking-[0.2em] pl-[0.2em] font-normal drop-shadow-2xl leading-none"  >
//           ANDHERI
//   z</h2>
//       </div>

//       {/* Property buildings overlay at the bottom */}
//       <div className="absolute bottom-0 left-0 w-full z-20 pointer-events-none flex justify-center items-end">
//         <img 
//           src={propertyImg} 
//           alt="Featured Property" 
//           className="w-full h-auto max-h-[80vh] object-cover object-bottom"
//         />
//       </div>
//     </section>
//   )
// }

// export default Properties


import bgImage from '../assets/PropertiesPNGs/bg.png'
import propertyImg from '../assets/PropertiesPNGs/img-property1.png'

function Properties() {
  return (
    <section
      id="properties"
      className="w-full min-h-screen relative overflow-hidden"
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
          className="w-full h-16 absolute top-0 left-0"
          style={{
            background:
              'linear-gradient(to bottom, #FAF6EE 0%, rgba(250, 246, 238, 0.7) 50%, rgba(250, 246, 238, 0) 100%)',
          }}
        />

        <div
          className="w-full h-32 absolute top-0 left-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(250, 246, 238, 0.8) 0%, rgba(250, 246, 238, 0.3) 60%, rgba(250, 246, 238, 0) 100%)',
          }}
        />

        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto relative"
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

      {/* Section Heading */}
        <div className="absolute inset-0 z-30 flex justify-center items-center pointer-events-none">
          <h2
            className="font-serif-ref font-normal leading-none whitespace-nowrap select-none"
            style={{
              color: '#FFFFFF',
              fontSize: '10vw',
              letterSpacing: '0.12em',
              textShadow: '0 8px 30px rgba(0,0,0,0.2)',
              transform: 'translateY(-75%)',
            }}
          >
            ANDHERI
          </h2>
        </div>
      {/* Property Buildings */}
      <div className="absolute bottom-0 left-0 w-full z-20 pointer-events-none flex justify-center items-end">
        <img
          src={propertyImg}
          alt="Featured Property"
          className="w-full h-auto max-h-[80vh] object-cover object-bottom"
        />
      </div>
    </section>
  )
}

export default Properties