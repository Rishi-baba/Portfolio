import React, { useState } from 'react'
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import bg from '../assets/bg.png'
import sky from '../assets/sky.png'
import me from '../assets/me.png'
import Page2 from './Page2';


const Hero = () => {

  let [showContent, setShowContent] = useState(false)

  useGSAP(() => {
    const tl = gsap.timeline()

    tl.to('.vi-mask-group ',{
      rotate: 10,
      duration: 2,
      ease: 'power4.easeInOut',
      transformOrigin: '50% 50%',
    })
    .to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function() {
        if(this.progress() >=0.9){
          document.querySelector('.svg').remove()
          setShowContent(true)
          this.kill()
        } 
      }
    })
  });

  useGSAP(()=>{
    if(!showContent) return

    gsap.to(".main",{
      scale:1,
      rotate:0,
      duration:2,
      ease: "Expo.easeInOut",
      delay:"-1",
    })
    gsap.to(".sky",{
      scale:1.2,
      rotate:0,
      duration:2,
      ease: "Expo.easeInOut",
      delay:"-0.8",
    })
    gsap.to(".bg",{
      scale:1.1,
      rotate:0,
      duration:2,
      ease: "Expo.easeInOut",
      delay:"-0.8",
    })
    gsap.to(".me",{
      scale:1,
      rotate:0,
      duration:2,
      ease: "Expo.easeInOut",
      delay:"-0.8",
    })
    gsap.to(".text",{
      scale:1,
      rotate:0,
      duration:2,
      ease: "Expo.easeInOut",
      delay:"-0.8",
    })
    

    const main = document.querySelector(".main")

    main?.addEventListener("mousemove", function(e){
      const xMove = (e.clientX / window.innerWidth -0.5 )*40;
      gsap.to(".imagesdiv .text",{
        x: `${xMove * 0.7 }%`
      })
      gsap.to(".sky",{
        x: `${xMove * 0.4 }%`
      })
      gsap.to(".bg",{
        x: `${xMove * 0.3 }%`
      })
    })

  },[showContent])

  useGSAP(()=>{
    
  })

  return (
  <>
    <div className="flex items-center justify-center svg fixed top-0 left-0 z-100 w-full h-screen       overflow-hidden bg-black " >
      <svg viewBox='0 0 900 600' preserveAspectRatio='xMidYMid slice'>
        <defs>
          <mask id='viMask'>
            <rect width='100%' height='100%' fill='black' />
            <g className='vi-mask-group'>
              <text 
                x='50%'
                y='50%'
                fontSize="250"
                textAnchor='middle'
                fill='white'
                dominantBaseline='middle'
                fontFamily='Arial Black'
                >
                Rj
              </text>
            </g>
          </mask>
        </defs>
        <image 
          href={bg}
          width="100%"
          height="100%"
          preserveAspectRatio='xMidYMid slice'
          mask="url(#viMask)"
          >

        </image>
      </svg>
    </div>

    {showContent && <div className='main w-full  rotate-[-10deg] scale-[1.7]'>
        <div className='landing overflow-hidden relative w-full h-screen bg-black'>
          <div className='navbar absolute top-0 left-0 z-10 w-full py-4 px-5'>
            <div className='Logo text-[2vw] text-white'>
              PORTFOLIO
            </div>
          </div>
          <div className='relative imagesdiv w-full h-screen overflow-hidden'>
            <img className='sky absolute scale-[1.5] rotate-[-20deg] left-0 top-0 w-full h-full object-cover' src={sky} alt="" />
            <img className='bg absolute scale-[1.8] rotate-[-15deg] left-0 top-0 w-full h-full object-cover' src={bg} alt="" />



            <div className='text absolute top-2 left-1/2 scale-[1.4] rotate-10 -translate-x-1/2 
                flex flex-col items-center text-white 
                leading-[0.8] mt-10'>

              <h1 className='text-[10vw] sm:text-[10vw] md:text-[8vw] -translate-x-[40%]'>
                This
              </h1>

              <h1 className='text-[10vw] sm:text-[10vw] md:text-[8vw] translate-x-[40%]'>
                is
              </h1>

              <h1 className='text-[10vw] sm:text-[10vw] md:text-[8vw] -translate-x-[40%]'>
                Rishi
              </h1>

            </div>
            
            
            
            <img className='me absolute bottom-0  left-1/2 -translate-x-1/2 scale-[2] rotate-10 w-165 sm:w-165 md:w-170 lg:w-175 origin-bottom' src={me} alt="" />
            
          </div>
          <div className='btmbar absolute w-full py-[2vh] bg-linear-to-t from-black to-transparent bottom-0 left-0 px-10 z-10'>
            
          </div>
        </div>
        <Page2></Page2>
      </div>
    }
  </>
  )
}

export default Hero