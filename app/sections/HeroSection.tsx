'use client'

import { useGSAP } from "@gsap/react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);

export default function HeroSection() {

  useGSAP(() => {
    // Scroll Animation
    const heroTL = gsap.timeline({
      scrollTrigger: {
        trigger: ".hero-section",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    heroTL.to(".hero-section", {
      rotate: 7,
      scale: 0.7,
      yPercent: 30,
      ease: "power1.inOut",
    });

    // Split Text Animations
    const titleSplit = new SplitText(".hero-caption", { type: "words,lines" });
    const dollarSplit = new SplitText(".dollar-text", { type: "chars" });

    const tl = gsap.timeline();

    tl.from(titleSplit.words, {
      ease: "power1.inOut",
      stagger: 0.02,
      opacity: 0,
      y: 50,
      duration: 1,
      delay: 0.1,
    })
      .to(
        ".gibberish",
        {
          opacity: 1,
          scrambleText: {
            text: "{original}",
            chars: "lowerCase",
          },
          duration: 7,
        },
        "-=.5"
      )
      .fromTo(
        dollarSplit.chars,
        { opacity: 0, scale: 0, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          ease: "elastic.out(1, 0.5)",
          stagger: 0.3,
        },
        "-=2.5"
      );
  });

  return (
    <div className="main-container h-dvh overflow-hidden relative w-dvw">
      <section className="hero-section h-full relative w-full">

        {/* Background Image */}
        <div className="absolute w-full h-dvh aspect-[16/9] -z-10 flex justify-center items-center">
          <Image
            src="/sibghatbhai.jpg"
            alt="hero-image"
            width={650}      // 👈 tum size change kar sakte ho yahan
            height={550}
            className="object-contain rounded-xl"
            priority
          />
        </div>

        {/* Text Content */}
        <div className="hero-content w-full h-full flex flex-col justify-center items-center gap-3 mt-10 relative">
          <p className="hero-caption font-extrabold font-heading w-full max-w-[700px] tracking-tight leading-[1.05] text-sand text-center mt-40">
            <span
              className="text-[#92ff03] gibberish opacity-1 block"
              style={{
                fontSize: "clamp(35px, 5vw, 60px)" // large screens ke liye max font chhota
              }}
            >
              I design,
            </span>

            <span
              className="text-[#92ff03] gibberish opacity-1 block mt-2"
              style={{
                fontSize: "clamp(35px, 5vw, 60px)"
              }}
            >
              develop, and deliver
            </span>

            <span
              className="text-customBlue dollar-text block mt-2"
              style={{
                fontSize: "clamp(35px, 5vw, 60px)"
              }}
            >
              experiences that drive $$$.
            </span>
          </p>


          {/* --- SVG Logos (JS / Python / Java Icons) --- */}
          {/* JS */}
          <svg className="absolute bottom-20 left-32 w-[200px] z-50 overflow-visible">
            <g className="opacity-0">
              <path fill="#080cfcff" d="M101.84,84.18l43.54,489.57..." />
            </g>
          </svg>

          {/* Python */}
          <svg className="absolute bottom-20 left-60 w-[200px] z-50 overflow-visible">
            <g className="opacity-0">
              <path fill="#002fffff" d="M635.44,280.55c-9.62-44.48..." />
            </g>
          </svg>

          {/* Java */}
          <svg className="absolute bottom-20 left-96 w-[200px] z-50 overflow-visible">
            <g className="opacity-0">
              <path fill="#003cffff" d="M487.15,376.76c15.51,18.63..." />
            </g>
          </svg>

        </div>
      </section>
    </div>
  );
}
