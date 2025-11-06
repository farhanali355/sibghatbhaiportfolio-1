import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import Image from 'next/image'
import React, { useRef, useState, useEffect } from 'react'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'
import { frontEndPoints, backendData } from '../lib/bingeablePoints'
import { Download, FilePen, Star } from 'lucide-react';
import { SplitText } from 'gsap/all'
import LogoScroll from './LogoScroll'
import { frontEndIcons, backendIcons } from '../lib/techStackLogos'
import { useMediaQuery } from 'react-responsive'




const BingeableShowcase = () => {
  const wrapperRef = useRef<HTMLDivElement | null>(null)
  const sliderRef = useRef<HTMLDivElement | null>(null)
  const downloadsRef = useRef<HTMLSpanElement>(null)
  const signUpRef = useRef<HTMLSpanElement>(null)
  const ratingRef = useRef<HTMLSpanElement>(null)
  const imageRefs = useRef<(HTMLImageElement | null)[]>([]);
  const backendImageRefs = useRef<(HTMLImageElement | null)[]>([]);

  const [frontEndHoverIndex, setFrontEndHoverIndex] = useState(0)
  const [backEndHoverIndex, setBackEndHoverIndex] = useState(0)
  // const [ frontEndImage, setFrontEndImage ] = useState(frontEndPoints[0]?.image)
  // const [ backendImage, setBackendImage ] = useState(backendData[0]?.image)

  const frontEndImages = frontEndPoints.map(data => (data.image))
  const backendImages = backendData.map(data => (data.image))

  const [imageFullscreen, setImageFullscreen] = useState<null | number>(null)



  const isTablet = useMediaQuery({
    query: "(max-width: 1024px)",
  });

  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1536px)");

    // Set initial value
    setIsDesktop(mediaQuery.matches);

    // Update on change
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mediaQuery.addEventListener("change", handler);

    // Cleanup
    return () => {
      mediaQuery.removeEventListener("change", handler);
    };
  }, []);


  useEffect(() => {


    if (frontEndHoverIndex === null) return;

    imageRefs.current.forEach((img, index) => {
      if (!img) return;

      if (index === frontEndHoverIndex) {
        gsap.to(img, {
          top: `${index * 40 - 60}px`, // raise up
          zIndex: 99,
          duration: 0.4,
          ease: 'back.out',
        });
      } else {
        gsap.to(img, {
          top: `${index * 40}px`,
          zIndex: index,
          duration: 0.4,
          ease: 'back.out',
        });
      }
    });
  }, [frontEndHoverIndex]);

  useEffect(() => {
    if (backEndHoverIndex === null) return;

    backendImageRefs.current.forEach((img, index) => {
      if (!img) return;

      if (index === backEndHoverIndex) {
        gsap.to(img, {
          top: `${index * 40 - 60}px`, // raise up
          zIndex: 99,
          duration: 0.4,
          ease: 'back.out',
        });
      } else {
        gsap.to(img, {
          top: `${index * 40}px`,
          zIndex: index,
          duration: 0.4,
          ease: 'back.out',
        });
      }
    });
  }, [backEndHoverIndex]);


  useGSAP(() => {
    if (!sliderRef.current || !wrapperRef.current) return;

    const downloadObj = { val: 0 }
    const signUpObj = { val: 0 }
    const ratingObj = { val: 0 }


    const scrollAmount = sliderRef.current.scrollWidth - window.innerWidth
    const bingeableTextSplit = SplitText.create('.bingeable-text', {
      type: 'chars'
    })

    if (!isTablet) {

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current, // ✅ use wrapper
          start: 'top top',
          end: `+=${scrollAmount}`,
          scrub: true,
          pin: true,
        },
      })
      tl.to(sliderRef.current, {
        x: -scrollAmount, // ✅ move only the slider
        ease: 'none',
      })


      gsap.to('.front-end-title', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: '#front-end',
          start: 'center 80%',
          containerAnimation: tl,

        }
      })

      const frontEndSplit = SplitText.create('.front-end-para', {
        type: 'words, lines'
      })
      const backendSplit = SplitText.create('.back-end-para', {
        type: 'words, lines'
      })

      gsap.to('.front-end-title', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: '#front-end',
          start: 'center 80%',
          containerAnimation: tl,

        }
      })

      gsap.from(frontEndSplit.words, {
        yPercent: 100,
        rotate: 5,
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
        delay: 0.5,
        scrollTrigger: {
          trigger: '#front-end',
          start: 'center 80%',
          containerAnimation: tl,

        }
      })

      gsap.from('.back-end-images', {
        scrollTrigger: {
          trigger: '.front-end-text',
          start: 'bottom center',
          end: 'bottom center',
          containerAnimation: tl,
        },
        opacity: 0,
        duration: 1.2,
        y: 100,
        ease: 'power1.inOut'
      })

      gsap.to('.back-end-title', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'center 70%',
          end: 'bottom center',
          containerAnimation: tl,
          trigger: '#back-end',
        }
      })

      gsap.from(backendSplit.words, {
        yPercent: 100,
        rotate: 5,
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
        delay: 0.5,
        scrollTrigger: {
          containerAnimation: tl,
          start: 'center 70%',
          end: 'bottom center',
          trigger: '#back-end',


        }
      })

      gsap.to('.challenges-title', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'center 80%',
          end: 'bottom center',
          containerAnimation: tl,
          trigger: '.challenges',
        }
      })

      const challengesSplit = SplitText.create('.challenges-para', {
        type: 'words, lines'
      })

      gsap.from(challengesSplit.words, {
        yPercent: 100,
        rotate: 5,
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
        delay: 0.5,
        scrollTrigger: {
          containerAnimation: tl,
          start: 'center 70%',
          // end:'bottom center',
          trigger: '.challenges',
          // toggleActions: 'play reset play reset',


        }
      })

      gsap.to('#challenge-problem-1', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        xPercent: -20,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          containerAnimation: tl,
          trigger: '.challenges-container',
          // toggleActions: 'play reset play reset',
          // markers:true

        }
      })
      gsap.to('#challenge-solution-1', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: .7,
        opacity: 1,
        delay: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          containerAnimation: tl,
          trigger: '.challenges-container',
          // toggleActions: 'play reset play reset',

        }
      })
      gsap.to('#challenge-problem-2', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          containerAnimation: tl,
          trigger: '.challenges-2',

        }
      })
      gsap.to('#challenge-solution-2', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: .7,
        opacity: 1,
        delay: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          containerAnimation: tl,
          trigger: '.challenges-2',

        }
      })
      gsap.to('#challenge-problem-3', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        // xPercent:40,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          containerAnimation: tl,
          trigger: '.challenges-3',

        }
      })
      gsap.to('#challenge-solution-3', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: .7,
        opacity: 1,
        delay: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          containerAnimation: tl,
          trigger: '.challenges-3',

        }
      })

      gsap.fromTo(
        '.bingeable-logo-final',
        {
          scale: 0,
          opacity: 0,
          rotation: -180,
          filter: 'blur(10px)',

        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: 'blur(0px)',
          duration: 3,
          ease: 'elastic.out(1, 0.4)',
          scrollTrigger: {
            trigger: '.bingeable-final',
            start: 'left 20%',
            containerAnimation: tl,
            toggleActions: 'play reset play reset',
          }
        }
      )




      gsap.set(bingeableTextSplit.chars, {
        opacity: 0,
        yPercent: 90,
        scale: 0.6,
        rotate: -90,
      });

      gsap.to(bingeableTextSplit.chars, {
        opacity: 1,
        rotate: 0,
        scale: 1,
        yPercent: 0,
        ease: "elastic.out",
        duration: 0.6,
        delay: .8,
        stagger: 0.05, // <-- small value for snappy character-by-character
        scrollTrigger: {
          trigger: ".bingeable-final",
          start: "left 32%", // fire when element hits 80% of viewport
          containerAnimation: tl, // if this is inside a horizontal scroll animation
          toggleActions: "play reset play reset", // play once, don’t reset
        },
      });

    } else {

      gsap.to('.front-end-title', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: '.front-end-title',
          start: 'top 80%',
          // containerAnimation:tl,

        }
      })

      const frontEndSplit = SplitText.create('.front-end-para', {
        type: 'words, lines'
      })
      const backendSplit = SplitText.create('.back-end-para', {
        type: 'words, lines'
      })


      gsap.from(frontEndSplit.words, {
        yPercent: 100,
        rotate: 5,
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
        delay: 0.5,
        scrollTrigger: {
          trigger: '.front-end-title',
          start: 'top 80%',
          // containerAnimation:tl,

        }
      })

      gsap.from('.back-end-images', {
        scrollTrigger: {
          trigger: '.front-end-text',
          start: 'top center',
          end: 'bottom center',
          // containerAnimation:tl,
        },
        opacity: 0,
        duration: 1.2,
        y: 100,
        ease: 'power1.inOut'
      })

      gsap.to('.back-end-title', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'top 70%',
          end: 'bottom center',
          // containerAnimation:tl,
          trigger: '.back-end-title',
        }
      })

      gsap.from(backendSplit.words, {
        yPercent: 100,
        rotate: 5,
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
        delay: 0.5,
        scrollTrigger: {
          // containerAnimation:tl,
          start: 'top 70%',
          end: 'bottom center',
          trigger: '.back-end-title',


        }
      })

      const challengesSplit = SplitText.create('.challenges-para', {
        type: 'words, lines'
      })

      gsap.from(challengesSplit.words, {
        yPercent: 100,
        rotate: 5,
        opacity: 0,
        ease: "power1.inOut",
        duration: 1,
        stagger: 0.01,
        delay: 0.5,
        scrollTrigger: {
          start: 'top 90%',
          // end:'bottom center',
          trigger: '.challenges',
          // toggleActions: 'play reset play reset',


        }
      })

      gsap.to('#challenge-problem-1', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        // xPercent:-20,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'top 70%',
          end: 'bottom center',
          trigger: '.challenges-1',
          // toggleActions: 'play reset play reset',
          // markers:true

        }
      })
      gsap.to('#challenge-solution-1', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: .7,
        opacity: 1,
        delay: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'top 70%',
          end: 'bottom center',
          trigger: '.challenges-1',
          // toggleActions: 'play reset play reset',

        }
      })
      gsap.to('#challenge-problem-2', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          trigger: '.challenges-2',
          // toggleActions: 'play reset play reset',

        }
      })
      gsap.to('#challenge-solution-2', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: .7,
        opacity: 1,
        delay: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          trigger: '.challenges-2',
          // toggleActions: 'play reset play reset',

        }
      })
      gsap.to('#challenge-problem-3', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: 1.5,
        opacity: 1,
        // xPercent:40,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          trigger: '.challenges-3',
          // toggleActions: 'play reset play reset',

        }
      })
      gsap.to('#challenge-solution-3', {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
        duration: .7,
        opacity: 1,
        delay: 0.3,
        ease: 'power1.inOut',
        scrollTrigger: {
          start: 'left 70%',
          trigger: '.challenges-3',
          // toggleActions: 'play reset play reset',

        }
      })

      gsap.fromTo(
        '.bingeable-logo-final',
        {
          scale: 0,
          opacity: 0,
          rotation: -180,
          filter: 'blur(10px)',

        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          filter: 'blur(0px)',
          duration: 3,
          ease: 'elastic.out(1, 0.4)',
          scrollTrigger: {
            trigger: '.bingeable-final',
            start: 'left 20%',
            toggleActions: 'play reset play reset',
          }
        }
      )


    }







    gsap.timeline({
      scrollTrigger: {
        trigger: '.slide-1',
        start: 'center bottom',
        end: 'right center',
        //   markers:true,
        scrub: true
      },
    })
      .to('.image-1', {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
        ease: 'power1.out',
      })
      .to('.slide-1-text', {
        opacity: 1,
        duration: .5,
        y: 30,
        ease: 'power1.out',
      }, '-=0.05')
      .to('.count-up', {
        opacity: 1,
        duration: .5,
        y: 30,
        ease: 'power1.out'
      }, '-=0.5')


    ScrollTrigger.create({
      trigger: '.count-up',
      start: 'top 70%',  // when .count-up is near viewport bottom
      onEnter: () => {
        gsap.to(downloadObj, {
          val: 385,
          duration: 2.5,
          ease: 'power1.out',
          onUpdate: () => {
            if (downloadsRef.current) {
              downloadsRef.current.textContent = Math.floor(downloadObj.val).toLocaleString();
            }
          },
        });
      },
      onLeaveBack: () => {
        gsap.to(downloadObj, {
          val: 0,
          duration: 1,
          ease: 'power1.out',
          onUpdate: () => {
            if (downloadsRef.current) {
              downloadsRef.current.textContent = Math.floor(downloadObj.val).toLocaleString();
            }
          },
        });
      },
    });

    ScrollTrigger.create({
      trigger: '.count-up',
      start: 'top 70%',  // when .count-up is near viewport bottom
      onEnter: () => {
        gsap.to(signUpObj, {
          val: 292,
          duration: 2,
          ease: 'power1.out',
          onUpdate: () => {
            if (signUpRef.current) {
              signUpRef.current.textContent = Math.floor(signUpObj.val).toLocaleString();
            }
          },
        });
      },
      onLeaveBack: () => {
        gsap.to(signUpObj, {
          val: 0,
          duration: 1,
          ease: 'power1.out',
          onUpdate: () => {
            if (signUpRef.current) {
              signUpRef.current.textContent = Math.floor(signUpObj.val).toLocaleString();
            }
          },
        });
      },
    });

    ScrollTrigger.create({
      trigger: '.count-up',
      start: 'top 70%',  // when .count-up is near viewport bottom
      onEnter: () => {
        gsap.to(ratingObj, {
          val: 5.0,
          duration: 1.7,
          ease: 'power1.out',
          onUpdate: () => {
            if (ratingRef.current) {
              ratingRef.current.textContent = ratingObj.val.toFixed(1);
            }
          },
        });
      },
      onLeaveBack: () => {
        gsap.to(ratingObj, {
          val: 0,
          duration: 1,
          ease: 'power1.out',
          onUpdate: () => {
            if (ratingRef.current) {
              ratingRef.current.textContent = ratingObj.val.toFixed(1);
            }
          },
        });
      },
    });

    // gsap.from('.front-end-images', {
    //   scrollTrigger:{
    //       start : 'center 10%',
    //       trigger:'.front-end-images'
    //   },
    //   opacity : 0,
    //   duration:1.2,
    //   y:100,
    //   ease:'power1.inOut'
    // })




    gsap.to('.challenges-title', {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 1.5,
      opacity: 1,
      ease: 'power1.inOut',
      scrollTrigger: {
        start: 'top 80%',
        end: 'bottom center',
        trigger: '.challenges',
        // toggleActions: 'play reset play reset',
      }
    })






    gsap.set(bingeableTextSplit.chars, {
      opacity: 0,
      yPercent: 90,
      scale: 0.6,
      rotate: -90,
    });

    gsap.to(bingeableTextSplit.chars, {
      opacity: 1,
      rotate: 0,
      scale: 1,
      yPercent: 0,
      ease: "elastic.out",
      duration: 0.6,
      delay: .8,
      stagger: 0.05, // <-- small value for snappy character-by-character
      scrollTrigger: {
        trigger: ".bingeable-final",
        start: "left 30%", // fire when element hits 80% of viewport
        toggleActions: "play reset play reset", // play once, don’t reset
      },
    });










  }, [])

  const handleFrontEndZoom = (index: number) => {
    if (imageFullscreen === index) {
      setImageFullscreen(null)
    } else {
      setImageFullscreen(index)
    }
  }

  return (
    <div ref={wrapperRef} className="bingeable-wrapper w-full  lg:h-dvh lg:w-max  ">
      <div ref={sliderRef} className="bingeable-slider flex flex-col justify-center items-center w-full h-full lg:h-dvh lg:flex-row  lg:w-max gap-20 lg:gap-3">
        <div className="bingeable-element  h-full w-dvw flex flex-row items-center justify-center  overflow-hidden">
          <div className="slide-1 gap-20 flex flex-col lg:flex-row justify-center items-center  " >
            <Image
              src='/image-1.png'
              width={1100}
              height={1400}
              alt='app-screenshots'
              className={`image-1  lg:w-[60%] `}
              style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)", height: '500px', width: '500px' }}
            />

            <div className="lg:w-[40%]  slide-1-right flex flex-col justify-center items-center  lg:-translate-x-12  px-12  lg:px-0">
              <div className="slide-1-text flex flex-col  justify-center items-center gap-5  opacity-0 translate-y-50 ">
                <div className='flex flex-row justify-center items-center w-full  '>
                  {/* <Image
                                src='/bingeable-logo.png'
                                width={80}
                                height={80}
                                alt='bingeable-icon'
                                className=''
                            /> */}
                  <h3 className=' font-extrabold text-3xl  lg:text-4xl xl:text-5xl text-sand font-bingeable '>Product Design</h3>
                </div>
                <h3 className="text-lg lg:text-xl  xl:text-2xl  font-bold text-sand font-bingeable ">I design intuitive digital products that solve real problems, enhance user experience, and drive measurable business growth — where creativity meets strategy and functionality.</h3>
                {/* <Image
                            src='/ios-store-1.png'
                            width={160}
                            height={120}
                            alt='ios-store-icon'
                            className='-translate-y-15'
                        /> */}
              </div>
              {/* <div className="flex flex-row gap-6 lg:gap-4 xl:gap-14 -translate-y-12 text-sand mt-20 ">
                <div className="count-up flex flex-row gap-3 opacity-0 justify-center items-center">
                  <Download size={26} />
                  <div className="flex flex-col text-sm font-medium text-center"><span className='text-2xl lg:text-3xl xl:text-5xl font-bold' ref={downloadsRef}>0</span> downloads</div>
                </div>
                <div className="count-up flex flex-row gap-3 opacity-0 justify-center items-center">
                  <FilePen size={26} />
                  <div className="flex flex-col   text-sm font-medium text-center"><span className='text-2xl lg:text-3xl xl:text-5xl font-bold' ref={signUpRef}>0</span> user sign-ups</div>
                </div>
                <div className="count-up flex flex-row gap-3 opacity-0 justify-center items-center">
                  <Star size={26} />
                  <div className="flex flex-col  text-sm font-medium text-center"><span className='text-2xl lg:text-3xl xl:text-5xl font-bold' ref={ratingRef}>0</span> avg rating/5</div>
                </div>
              </div> */}
            </div>
          </div>
        </div>

        <div id='front-end' className="bingeable-element  w-dvw h-full flex flex-col justify-start 2xl:items-center 2xl:justify-center gap-0 text-sand  pt-20 relative ">
          <div className="front-end-title-container flex flex-col justify-center items-center  gap-3 " >
            <h2 className='front-end-title text-customBlue font-bold font-heading tracking-[0.3em] uppercase' style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}>Mobile App Project</h2>
            <p className='front-end-para font-heading   px-8 lg:px-0   text-sand lg:w-[800px]  xl:w-[1100px] font-bold text-2xl pt-2  '>I build cross-platform mobile apps using React Native with smooth UI and fast performance.
              Integrating APIs, Firebase, and real-time features to deliver modern app experiences.
              Focused on scalability, pixel-perfect design, and seamless user interaction.</p>
            {/* <LogoScroll   data={frontEndIcons} className='py-3 px-10 '/> */}
          </div>

          {isDesktop ? (
            <div style={{ zIndex: 20 }} className="2xl:flex   2xl:flex-row  gap-10 pt-10 w-full ">

              <div className='front-end-images lg:w-[700px] lg:h-[700px] mt-20  lg:relative' >
                {frontEndImages.map((image, index) => (
                  <Image
                    src={image}
                    ref={(el) => {
                      if (el) imageRefs.current[index] = el
                    }}
                    width={600}

                    height={500}
                    key={index}
                    alt='code-snippet'
                    className={`front-end-image-${index}  left-0   lg:absolute `}
                    style={{ top: `${index * 40}px`, maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)' }}
                  />

                ))}
              </div>
              <div className=' front-end-text  lg:flex flex-col justify-start items-center w-[900px] gap-3'  >
                {frontEndPoints.map((data, index) => (
                  <div key={index} className='rounded-xl p-4 cursor-pointer   ' style={{ backgroundColor: frontEndHoverIndex === index ? '#2e54d1' : undefined, opacity: frontEndHoverIndex === index ? 1 : 0.5 }}
                    onMouseEnter={() => { setFrontEndHoverIndex(index) }}
                  >
                    <h3 className=" font-black text-lg font-heading w-full uppercase  ">{data.content.title}</h3>
                    <p className={`font-heading front-end-body  font-semibold `}>{data.content.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (

            <div style={{ zIndex: 50 }} className='flex flex-col  justify-center items-start h-full  w-full  '>
              <div className='flex flex-wrap gap-3 px-10 w-full relative  '>
                {frontEndPoints.map((data, index) => (
                  <div key={index}
                    onClick={() => { setFrontEndHoverIndex(index) }}>
                    <p className={` ${frontEndHoverIndex === index ? 'bg-white text-customBlack' : ' bg-none text-white'} cursor-pointer border-2 rounded-full border-white   px-4 py-1 text-left text-xs font-heading  font-semibold   `}>{data.content.title}</p>
                  </div>
                ))}
              </div>
              <div className='font-heading text-sand px-12 pt-6 font-medium ' >
                {frontEndPoints[frontEndHoverIndex].content.body}
              </div>
              <div
                onClick={() => handleFrontEndZoom(frontEndHoverIndex)}
                className={` w-full mt-2   ${imageFullscreen === frontEndHoverIndex ? ' h-dvh top-0 left-0 absolute cursor-zoom-out overflow-scroll' : ' h-[600px] cursor-zoom-in overflow-hidden '}  `}>
                {
                  <Image
                    src={frontEndImages[frontEndHoverIndex]}
                    width={500}
                    height={900}
                    alt='code-snippet'
                    className={`front-end-image-${frontEndHoverIndex}   w-full   `}

                  />
                }
              </div>
            </div>
          )}



        </div>
        <div id='back-end' className="bingeable-element back-end w-dvw h-full flex flex-col justify-start 2xl:items-center 2xl:justify-center gap-0 text-sand  pt-20 relative">
          <div className="back-end-title-container w-full flex flex-col justify-center items-center gap-3">
            <h2 className=' font-bold text-customBlue font-heading tracking-[0.3em] back-end-title  uppercase ' style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}>Full Stack Web Project</h2>
            <p className='font-heading back-end-para    px-8 lg:px-0   text-sand lg:w-[800px]  xl:w-[1100px] font-bold text-2xl pt-2  '>Full-Stack Developer skilled in building scalable web applications from concept to deployment. Experienced in designing modern UI, building secure APIs, managing databases, and deploying cloud-based solutions. Focused on performance, clean architecture, and seamless user experiences.</p>

            {/* <LogoScroll   data={backendIcons} className='py-3 px-10'/> */}
          </div>

          {isDesktop ? (

            <div className="hidden 2xl:flex 2xl:flex-row  gap-10 pt-10 z-1 relative">

              <div className='back-end-images w-[700px] h-[700px]  relative mt-20  ' >
                {backendImages.map((image, index) => (
                  <Image
                    src={image}
                    ref={(el) => {
                      if (el) backendImageRefs.current[index] = el
                    }}
                    width={600}

                    height={900}
                    key={index}
                    alt='code-snippet'
                    className={`back-end-image-${index} absolute left-0 `}
                    style={{ top: `${index * 40}px`, maskImage: 'linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%)' }}
                  />

                ))}
              </div>



              <div className='backend-text flex flex-col justify-start items-center w-[900px] gap-3  '>
                {backendData.map((data, index) => (
                  <div key={index} className='rounded-xl p-4 cursor-pointer   ' style={{ backgroundColor: backEndHoverIndex === index ? '#2e54d1' : undefined, opacity: backEndHoverIndex === index ? 1 : 0.5 }}
                    onMouseEnter={() => { setBackEndHoverIndex(index) }}
                  >

                    <h3 className="  font-heading font-black text-lg uppercase ">{data.content.title}</h3>
                    <p className='font-heading  font-semibold'>{data.content.body}</p>
                  </div>
                ))}


              </div>
            </div>
          ) : (
            <div style={{ zIndex: 50 }} className='flex flex-col  justify-center items-start h-full  w-full  '>
              <div className='flex flex-wrap gap-3 px-10 w-full relative '>
                {backendData.map((data, index) => (
                  <div key={index}
                    style={{ pointerEvents: 'auto', cursor: 'pointer', zIndex: 50 }}
                    onClick={() => { console.log('hello'); setBackEndHoverIndex(index) }}>
                    <p className={` ${backEndHoverIndex === index ? 'bg-white text-customBlack' : ' bg-none text-white'} text-xs text-left cursor-pointer border-2 rounded-full border-white   px-4 font-heading  py-1 font-semibold   `}>{data.content.title}</p>
                  </div>
                ))}
              </div>
              <div className='font-heading text-sand px-12 pt-6 font-medium ' >
                {backendData[backEndHoverIndex].content.body}
              </div>
              <div
                onClick={() => handleFrontEndZoom(backEndHoverIndex)}
                className={` w-full mt-2   ${imageFullscreen === backEndHoverIndex ? ' h-dvh top-0 left-0 absolute cursor-zoom-out overflow-scroll' : ' h-[600px] cursor-zoom-in overflow-hidden '}  `}>
                {
                  <Image
                    src={backendImages[backEndHoverIndex]}
                    width={500}
                    height={900}
                    alt='code-snippet'
                    className={`front-end-image-${backEndHoverIndex}   w-full   `}

                  />
                }
              </div>
            </div>
          )}



        </div>

        <div className='bingeable-element challenges h-full pt-10 w-dvw px-8 '>
          <div className="challenges-container flex flex-col justify-center items-center  gap-3 w-full" >
            <div className='challenges-text-container flex flex-col justify-center items-center gap-3'>
              <h2 className='challenges-title text-customBlue font-bold font-heading tracking-[0.3em] uppercase' style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}>Challenges</h2>
              <p className='challenges-para font-heading w-full lg:w-[1000px] font-bold text-2xl pt-2 text-sand text-left px-8 lg:px-0 '>Here were some of my biggest challenges and takeaways from building this app.</p>
            </div>
            <div className='challenges-1 relative justify-center items-center pt-20 '>
              <h3 id='challenge-problem-1' className='challenge-problem ' style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}>Challenge #1: Building a full production app with a framework and tools I've never used before.</h3>
              <p id='challenge-solution-1' className='challenge-solution top-95' style={{ clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0 0%)" }} >One of my key challenges has been building applications that work seamlessly across multiple frameworks — and React Native has played a crucial role in that journey. I’ve worked on creating cross-platform mobile experiences that deliver native-level performance, consistent UI behavior, and scalable architecture. From integrating Firebase, APIs, and responsive layouts to optimizing animations, navigation flows, and state-management, my focus has always been to build smooth, intuitive, and production-ready apps. This challenge pushed me to understand platform-specific optimizations, component reusability, and code-scalability across iOS and Android ecosystems. React Native not only sharpened my logic and UI engineering skills, but also improved my ability to build real-world digital products with clean performance, modern UX, and professional reliability.</p>
            </div>
          </div>
        </div>
        <div className='challenges-2 w-dvw px-8 h-full '>
          <h2 className='challenges-title text-customBlue font-bold font-heading tracking-[0.3em] uppercase pt-10 w-full hidden lg:flex ' >Challenges</h2>
          <div className='challenges-2 relative justify-center items-center  lg:pt-20'>

            <h3 id='challenge-problem-2' className='challenge-problem ' style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}>Challenge #2: Building the Full Stack Modern Look Website.</h3>
            <p id='challenge-solution-2' className='challenge-solution top-95' style={{ clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0 0%)" }}>The goal wasn’t just to finish a project, but to ship something polished, fast, and professional — the kind of application users can trust and enjoy using every day. This challenge strengthened my ability to think like a system engineer, not just a coder — delivering clean code, real-world logic, and production-ready performance.</p>
          </div>
        </div>
        <div className='challenges-3 w-dvw px-8 h-full'>
          <h2 className='challenges-title text-customBlue font-bold font-heading tracking-[0.3em] uppercase pt-10 hidden lg:flex' >Challenges</h2>

          <div className='challenges-3 relative justify-center items-center lg:pt-20'>
            <h3 id='challenge-problem-3' className='challenge-problem ' style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}>Challenge #3: Ai & 3D Video Artist</h3>
            <p id='challenge-solution-3' className='challenge-solution top-115' style={{ clipPath: "polygon(0 0, 100% 0%, 100% 0%, 0 0%)" }} >I am an AI & 3D video artist passionate about pushing the boundaries of digital creativity. Combining advanced AI-driven techniques with state-of-the-art 3D animation, I craft immersive, cinematic experiences that not only capture attention but also tell compelling stories. Every project I undertake is a journey of innovation—blending imagination, technology, and artistry to create visuals that are as breathtaking as they are thought-provoking. From surreal landscapes and dynamic motion graphics to hyper-realistic 3D environments, my work transforms concepts into experiences that resonate, inspire, and linger in the minds of viewers. I strive to redefine the possibilities of digital storytelling, making every frame a testament to creativity, precision, and the limitless potential of AI-powered art. </p>
          </div>
        </div>

        <div className='bingeable-element bingeable-final justify-center items-center  relative w-dvw  '>
          <div className='flex flex-col justify-center items-center w-full h-full relative'>
            {/* <Image
              src='/bingeable-logo.png'
              width={100}
              height={100}
              alt='bingeable-icon'
              className='bingeable-logo-final '
            /> */}
            <h3 className='bingeable-text font-extrabold text-3xl lg:text-5xl text-sand font-bingeable  '>My Journey</h3>
          </div>
        </div>



      </div>
    </div>
  )
}

export default BingeableShowcase
