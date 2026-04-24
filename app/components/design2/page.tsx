"use client"
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Design2() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const namesRef = useRef(null);
  const dateRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial load animation
      const tl = gsap.timeline();

      tl.from(titleRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
      })
      .from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.5")
      .from(namesRef.current, {
        y: 40,
        opacity: 0,
        scale: 0.9,
        duration: 1,
        ease: "back.out(1.7)"
      }, "-=0.4")
      .from(imageRef.current, {
        scale: 0.8,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
      }, "-=0.6")
      .from(dateRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
      }, "-=0.5");

      // Scroll-triggered animations
      gsap.from(imageRef.current, {
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top center",
          end: "bottom center",
          scrub: 1
        },
        scale: 0.9,
        opacity: 0.5,
        duration: 1
      });

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div 
      ref={containerRef}
      className="relative flex flex-col flex-1 items-center justify-center min-h-screen bg-gradient-to-b from-zinc-50 to-rose-50 dark:from-black dark:to-zinc-900 font-sans overflow-hidden px-4 py-12"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-rose-200/30 rounded-full blur-3xl dark:bg-rose-900/20"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-amber-200/30 rounded-full blur-3xl dark:bg-amber-900/20"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-100/20 rounded-full blur-3xl dark:bg-pink-900/10"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        {/* Subtitle */}
        <div ref={subtitleRef} className="space-y-2">
          <p className="text-sm sm:text-base md:text-lg uppercase tracking-[0.2em] text-rose-600 dark:text-rose-400 font-light">
            Together with their families
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-rose-300 dark:bg-rose-700"></div>
            <span className="text-2xl">💑</span>
            <div className="h-px w-12 bg-rose-300 dark:bg-rose-700"></div>
          </div>
        </div>

        {/* Names */}
        <h1 
          ref={namesRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif text-zinc-800 dark:text-zinc-100 leading-tight"
        >
          <span className="block">Sophie</span>
          <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-rose-500 dark:text-rose-400 font-light italic my-2">
            &
          </span>
          <span className="block">Alexander</span>
        </h1>

        {/* Main image */}
        <div 
          ref={imageRef}
          className="relative w-full max-w-2xl mx-auto rounded-2xl overflow-hidden shadow-2xl transform transition-transform hover:scale-[1.02] duration-500"
        >
          <div className="aspect-[4/3] relative">
            <Image
              src="/wedding-couple.jpg" // Add your image to public folder
              alt="Sophie & Alexander"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
              priority
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            {/* Fallback if image doesn't exist */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-200 to-amber-200 dark:from-rose-900 dark:to-amber-900 flex items-center justify-center">
              <div className="text-center p-8">
                <span className="text-6xl mb-4 block">💍</span>
                <p className="text-zinc-700 dark:text-zinc-300 text-lg font-light">
                  Sophie & Alexander
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Date and details */}
        <div ref={dateRef} className="space-y-6">
          <div className="space-y-2">
            <p className="text-3xl sm:text-4xl md:text-5xl font-serif text-zinc-800 dark:text-zinc-100">
              June 15, 2026
            </p>
            <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 font-light">
              Saturday at 4:00 PM
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-lg sm:text-xl text-zinc-700 dark:text-zinc-300">
              The Grand Ballroom
            </p>
            <p className="text-base text-zinc-500 dark:text-zinc-400 font-light">
              123 Celebration Avenue, New York
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button className="group relative inline-flex items-center justify-center px-8 py-3 text-sm sm:text-base font-medium text-white bg-rose-500 hover:bg-rose-600 dark:bg-rose-600 dark:hover:bg-rose-700 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl overflow-hidden">
              <span className="relative z-10">RSVP Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-rose-400 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Floating hearts decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 0.7}s`,
              fontSize: `${1 + i * 0.3}rem`,
              opacity: 0.3
            }}
          >
            💖
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}