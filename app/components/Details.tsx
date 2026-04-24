"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Details() {
  useEffect(() => {
    gsap.from(".reveal-text", {
      scrollTrigger: {
        trigger: ".details-section",
        start: "top 80%",
      },
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
    });
  }, []);

  return (
    <section className="details-section py-24 px-6 bg-white text-stone-800">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="reveal-text space-y-6">
          <h2 className="text-4xl font-serif">The Ceremony</h2>
          <p className="leading-relaxed text-stone-600">
            Join us as we exchange vows under the sunset. Your presence would 
            mean the world to us as we begin our new journey together.
          </p>
          <div className="border-l-2 border-stone-200 pl-4">
            <p className="font-bold">4:30 PM</p>
            <p>Seaside Cathedral</p>
            <p>123 Ocean Drive, Tagbilaran</p>
          </div>
        </div>
        
        <div className="reveal-text">
          <img 
            src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=1000" 
            alt="Venue" 
            className="rounded-tl-[100px] rounded-br-[100px] shadow-2xl"
          />
        </div>
      </div>
    </section>
    
  );
}