"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

export default function WeddingInvite() {
    const main = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // 1. Hero Animation
            const tl = gsap.timeline();
            tl.from(".hero-bg", { scale: 1.3, duration: 2.5, ease: "power2.out" })
                .from(".hero-text", { y: 50, opacity: 0, duration: 1.2, stagger: 0.3 }, "-=1.5");

            // 2. Scroll Reveals
            gsap.utils.toArray<HTMLElement>(".reveal").forEach((el) => {
                gsap.from(el, {
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%",
                    },
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                });
            });

            // 3. Image Parallax
            gsap.to(".parallax-img", {
                scrollTrigger: {
                    trigger: ".parallax-img",
                    scrub: true,
                },
                y: -100,
            });
        }, main);

        return () => ctx.revert();
    }, []);

    return (
        <main ref={main} className="overflow-x-hidden">

            {/* SECTION 1: HERO */}
            <section className="relative h-screen flex items-center justify-center text-white">
                <div className="hero-bg absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?q=80&w=2070"
                        alt="Wedding Header"
                        className="w-full h-full object-cover brightness-50"
                    />
                </div>
                <div className="relative z-10 text-center space-y-6 px-4">
                    <p className="hero-text uppercase tracking-[0.5em] text-sm">Save the Date</p>
                    <h1 className="hero-text font-serif text-7xl md:text-9xl">Alex & Jordan</h1>
                    <p className="hero-text text-xl font-light italic">October 24, 2026 • Tagbilaran City</p>
                </div>
            </section>

            {/* SECTION 2: THE STORY */}
            <section className="py-24 px-6 md:px-20 bg-stone-50">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
                    <div className="reveal relative">
                        <div className="aspect-[3/4] overflow-hidden rounded-t-full border-8 border-white shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=1974"
                                className="parallax-img w-full h-full object-cover"
                                alt="Couple"
                            />
                        </div>
                    </div>
                    <div className="reveal space-y-8">
                        <h2 className="font-serif text-5xl text-stone-800">Our Story</h2>
                        <p className="text-stone-600 leading-loose text-lg">
                            From coffee dates to mountain peaks, our journey has been
                            nothing short of magic. We are so excited to step into
                            this next chapter surrounded by the people we love most.
                        </p>
                        <div className="p-8 border border-stone-200 bg-white">
                            <h3 className="font-serif text-2xl mb-4">The Celebration</h3>
                            <p className="text-stone-500 italic">Ceremony: 4:00 PM</p>
                            <p className="text-stone-500 italic">Reception to Follow</p>
                            <p className="mt-4 text-stone-800 font-medium">Bohol Beach Club, Panglao</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3: RSVP FORM */}
            <section className="reveal py-20 bg-stone-100">
                <div className="max-w-xl mx-auto px-6 text-center">
                    <h2 className="font-serif text-4xl mb-12">Will You Join Us?</h2>
                    <form className="space-y-4">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full p-4 bg-transparent border-b border-stone-400 focus:border-stone-800 outline-none transition-all"
                        />
                        <select className="w-full p-4 bg-transparent border-b border-stone-400 focus:border-stone-800 outline-none transition-all">
                            <option>Attending</option>
                            <option>Regretfully Declines</option>
                        </select>
                        <textarea
                            placeholder="Dietary Requirements (Optional)"
                            className="w-full p-4 bg-transparent border-b border-stone-400 focus:border-stone-800 outline-none transition-all"
                        ></textarea>
                        <button className="mt-8 w-full py-4 bg-stone-800 text-white hover:bg-stone-700 transition-colors tracking-widest uppercase text-sm">
                            Send RSVP
                        </button>
                    </form>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="py-12 text-center text-stone-400 text-sm uppercase tracking-widest">
                Made with love • 2026
            </footer>

        </main>
    );
}