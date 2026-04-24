"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StackGallery from "./ImageSet";

gsap.registerPlugin(ScrollTrigger);

export default function Design() {
  const nameLeftRef   = useRef<HTMLSpanElement>(null);
  const nameRightRef  = useRef<HTMLSpanElement>(null);
  const ampersandRef  = useRef<HTMLSpanElement>(null);
  const subtitleRef   = useRef<HTMLDivElement>(null);
  const dividerRef    = useRef<HTMLDivElement>(null);
  const detailsRef    = useRef<HTMLDivElement>(null);
  const petalRefs     = useRef<(HTMLDivElement | null)[]>([]);
  const rsvpRef       = useRef<HTMLDivElement>(null);
  const countdownRef  = useRef<HTMLDivElement>(null);
  const footerRef     = useRef<HTMLDivElement>(null);
  const timelineRef   = useRef<HTMLDivElement>(null);
  const heroTagRef    = useRef<HTMLParagraphElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const galleryRef    = useRef<HTMLDivElement>(null);

  const weddingDate = new Date("2025-09-20T16:00:00");

  /* ── GSAP animations ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

      tl.fromTo(
        petalRefs.current.filter(Boolean),
        { opacity: 0, scale: 0, rotation: gsap.utils.random(-60, 60, true)() as number },
        { opacity: 1, scale: 1, rotation: 0, duration: 1.8, stagger: 0.08, ease: "back.out(1.4)" }
      )
        .fromTo(heroTagRef.current,   { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, "-=1.2")
        .fromTo(nameLeftRef.current,  { x: -100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, "-=0.6")
        .fromTo(nameRightRef.current, { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2 }, "<")
        .fromTo(ampersandRef.current, { scale: 0, opacity: 0, rotation: -20 }, { scale: 1, opacity: 1, rotation: 0, duration: 0.9, ease: "back.out(2)" }, "-=0.7")
        .fromTo(subtitleRef.current,  { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, "-=0.5")
        .fromTo(dividerRef.current,   { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, duration: 1, ease: "expo.inOut" }, "-=0.6")
        .fromTo(scrollHintRef.current, { opacity: 0 }, { opacity: 1, duration: 1 }, "-=0.3");

      petalRefs.current.forEach((petal, i) => {
        if (!petal) return;
        gsap.to(petal, {
          y: gsap.utils.random(-18, 18) as number,
          x: gsap.utils.random(-10, 10) as number,
          rotation: gsap.utils.random(-15, 15) as number,
          duration: gsap.utils.random(3, 5) as number,
          repeat: -1, yoyo: true, ease: "sine.inOut", delay: i * 0.3,
        });
      });

      [
        { ref: countdownRef, y: 50 },
        { ref: detailsRef,   y: 60 },
        { ref: timelineRef,  y: 50 },
        { ref: galleryRef,   y: 40 },
        { ref: rsvpRef,      y: 60 },
        { ref: footerRef,    y: 30 },
      ].forEach(({ ref, y }) => {
        if (!ref.current) return;
        gsap.fromTo(ref.current, { y, opacity: 0 }, {
          y: 0, opacity: 1, duration: 1,
          scrollTrigger: { trigger: ref.current, start: "top 82%" },
        });
      });

      gsap.fromTo(".detail-card", { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.15,
        scrollTrigger: { trigger: detailsRef.current, start: "top 80%" },
      });

      gsap.fromTo(".tl-item", { x: -30, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.7, stagger: 0.12,
        scrollTrigger: { trigger: timelineRef.current, start: "top 80%" },
      });
    });

    return () => ctx.revert();
  }, []);

  /* ── Live countdown ── */
  useEffect(() => {
    const tick = () => {
      const diff = weddingDate.getTime() - Date.now();
      if (diff <= 0) return;
      const d = Math.floor(diff / 864e5);
      const h = Math.floor((diff % 864e5) / 36e5);
      const m = Math.floor((diff % 36e5) / 6e4);
      const s = Math.floor((diff % 6e4) / 1e3);
      const el = document.getElementById("cd");
      if (el) el.innerHTML = [
        [d,"Days"],[h,"Hours"],[m,"Mins"],[s,"Secs"]
      ].map(([n,l],i) =>
        `${i>0?'<div class="cd-sep">·</div>':''}<div class="cd-unit"><span class="cd-num">${n}</span><span class="cd-lbl">${l}</span></div>`
      ).join("");
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const petals = [
    { top:"5%",  left:"3%",  size:56, rotate:25,  hide:false },
    { top:"10%", left:"87%", size:44, rotate:-30, hide:false },
    { top:"2%",  left:"50%", size:30, rotate:15,  hide:true  },
    { top:"70%", left:"2%",  size:48, rotate:40,  hide:false },
    { top:"66%", left:"90%", size:40, rotate:-20, hide:false },
    { top:"86%", left:"18%", size:28, rotate:55,  hide:true  },
    { top:"80%", left:"74%", size:36, rotate:-45, hide:true  },
    { top:"38%", left:"1%",  size:26, rotate:10,  hide:true  },
    { top:"33%", left:"93%", size:30, rotate:-15, hide:true  },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=EB+Garamond:ital,wght@0,400;1,400&family=Cinzel:wght@400;600&display=swap');

        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}

        :root{
          --cream:#faf6f0; --warm:#fff9f2; --blush:#e8c5b0;
          --rose:#c9907a; --deep:#9e5f4a; --gold:#c9a96e;
          --gold-lt:#e8d5aa; --sage:#8a9e85; --ink:#2c2520; --muted:#7a6a60;
        }

        .wr{font-family:'EB Garamond',serif;background:var(--cream);color:var(--ink);overflow-x:hidden;}
        .cin{font-family:'Cinzel',serif;}
        .cor{font-family:'Cormorant Garamond',serif;}

        /* noise */
        .noise{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.45;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.05'/%3E%3C/svg%3E");}

        /* petals */
        .petal{position:absolute;pointer-events:none;filter:drop-shadow(0 2px 6px rgba(180,100,80,.12));}
        @media(max-width:640px){.petal-hide{display:none;}}

        /* typography */
        .name{display:block;font-family:'Cormorant Garamond',serif;font-weight:300;font-style:italic;
          font-size:clamp(2.8rem,13vw,8.5rem);line-height:.92;color:var(--ink);}
        .amp{display:block;font-family:'Cormorant Garamond',serif;font-weight:300;font-style:italic;
          font-size:clamp(2rem,8vw,5rem);color:var(--rose);line-height:1.1;}

        /* divider */
        .gdiv{height:1px;background:linear-gradient(to right,transparent,var(--gold),transparent);transform-origin:center;}

        /* nav */
        nav{display:flex;align-items:center;justify-content:space-between;
          padding:1.1rem clamp(1rem,5vw,2.5rem);border-bottom:1px solid var(--gold-lt);}
        .nav-links{display:flex;gap:clamp(.6rem,2.5vw,2rem);}
        .nav-links a{font-family:'Cinzel',serif;font-size:clamp(.52rem,1.3vw,.68rem);
          letter-spacing:.2em;text-transform:uppercase;color:var(--muted);text-decoration:none;
          transition:color .2s;}
        .nav-links a:hover{color:var(--rose);}

        /* hero */
        .hero{
          position:relative;z-index:10;display:flex;flex-direction:column;align-items:center;
          justify-content:center;text-align:center;
          min-height:calc(100vh - 58px);
          padding:clamp(3rem,8vw,6rem) clamp(1rem,5vw,2.5rem);
          background:radial-gradient(ellipse at 50% -10%,rgba(201,144,122,.13) 0%,transparent 65%);
        }

        /* sections */
        .sec{position:relative;z-index:10;padding:clamp(3rem,8vw,5.5rem) clamp(1rem,5vw,2.5rem);}
        .sec-inner{margin:0 auto;}

        /* detail cards */
        .cards-grid{display:grid;gap:1.1rem;grid-template-columns:1fr;}
        @media(min-width:580px){.cards-grid{grid-template-columns:1fr 1fr;}}

        .detail-card{
          background:var(--warm);border:1px solid var(--gold-lt);
          padding:clamp(1.4rem,5vw,2.5rem);text-align:center;
          position:relative;overflow:hidden;
        }
        .detail-card::before{content:'';position:absolute;inset:0;
          background:linear-gradient(135deg,rgba(201,169,110,.06) 0%,transparent 60%);pointer-events:none;}
        .corn{position:absolute;width:32px;height:32px;border-color:var(--gold-lt);border-style:solid;opacity:.5;}
        .corn.tl{top:10px;left:10px;border-width:1px 0 0 1px;}
        .corn.tr{top:10px;right:10px;border-width:1px 1px 0 0;}
        .corn.bl{bottom:10px;left:10px;border-width:0 0 1px 1px;}
        .corn.br{bottom:10px;right:10px;border-width:0 1px 1px 0;}

        /* gallery */
        .gal-grid{display:grid;gap:8px;grid-template-columns:repeat(3,1fr);}
        .g1{grid-column:1/2;grid-row:1/3;}
        .g2{grid-column:2/3;grid-row:1/2;}
        .g3{grid-column:3/4;grid-row:1/2;}
        .g4{grid-column:2/4;grid-row:2/3;}
        .gal-tile{border-radius:2px;overflow:hidden;position:relative;
          background:var(--warm);border:1px solid var(--gold-lt);min-height:120px;
          display:flex;align-items:center;justify-content:center;flex-direction:column;gap:6px;}
        .gal-tile::after{content:'';position:absolute;inset:0;
          background:linear-gradient(135deg,rgba(201,169,110,.07) 0%,transparent 60%);pointer-events:none;}
        @media(max-width:480px){
          .gal-grid{grid-template-columns:1fr 1fr;}
          .g1{grid-column:1/2;grid-row:1/2;}
          .g2{grid-column:2/3;grid-row:1/2;}
          .g3{grid-column:1/3;grid-row:2/3;}
          .g4{display:none;}
        }

        /* countdown */
        #cd{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;}
        .cd-unit{display:flex;flex-direction:column;align-items:center;padding:0 clamp(.5rem,1.8vw,1.4rem);}
        .cd-num{font-family:'Cormorant Garamond',serif;font-size:clamp(2.4rem,8vw,5rem);
          font-weight:300;line-height:1;color:var(--deep);}
        .cd-lbl{font-family:'Cinzel',serif;font-size:clamp(.48rem,1.3vw,.64rem);
          letter-spacing:.2em;text-transform:uppercase;color:var(--muted);margin-top:.2rem;}
        .cd-sep{font-family:'Cormorant Garamond',serif;font-size:clamp(1.3rem,3vw,2rem);
          color:var(--gold);opacity:.5;padding-bottom:clamp(.7rem,1.8vw,1.3rem);}

        /* buttons */
        .btn-yes{
          font-family:'Cinzel',serif;font-size:clamp(.62rem,1.4vw,.72rem);letter-spacing:.18em;
          text-transform:uppercase;color:#fff;border:none;cursor:pointer;
          background:linear-gradient(135deg,var(--rose),var(--deep));
          padding:.9rem clamp(1.2rem,4vw,2.2rem);transition:transform .2s,box-shadow .2s;
          position:relative;overflow:hidden;flex:1;
        }
        .btn-yes::after{content:'';position:absolute;inset:0;
          background:linear-gradient(135deg,rgba(255,255,255,.15),transparent);pointer-events:none;}
        .btn-yes:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(158,95,74,.35);}

        .btn-no{
          font-family:'Cinzel',serif;font-size:clamp(.62rem,1.4vw,.72rem);letter-spacing:.18em;
          text-transform:uppercase;color:var(--muted);background:transparent;
          border:1px solid var(--gold-lt);cursor:pointer;
          padding:.9rem clamp(1.2rem,4vw,2.2rem);transition:background .2s;flex:1;
        }
        .btn-no:hover{background:rgba(201,169,110,.07);}

        .btn-row{display:flex;flex-direction:column;gap:.7rem;margin-bottom:1.2rem;}
        @media(min-width:460px){.btn-row{flex-direction:row;justify-content:center;}
          .btn-yes,.btn-no{flex:none;min-width:170px;}}

        /* form inputs */
        .f-input{
          width:100%;padding:.8rem 1rem;border:1px solid var(--gold-lt);background:var(--warm);
          color:var(--ink);font-family:'EB Garamond',serif;font-size:clamp(.95rem,2.5vw,1.1rem);
          font-style:italic;outline:none;transition:border-color .2s;
        }
        .f-input:focus{border-color:var(--rose);}
        .f-select{
          width:100%;padding:.8rem 1rem;border:1px solid var(--gold-lt);background:var(--warm);
          color:var(--muted);font-family:'Cinzel',serif;font-size:.68rem;letter-spacing:.1em;
          outline:none;appearance:none;cursor:pointer;transition:border-color .2s;
        }
        .f-select:focus{border-color:var(--rose);}

        /* scroll hint */
        @keyframes sp{0%,100%{opacity:.25}50%{opacity:.85}}
        .sp{animation:sp 2.4s ease-in-out infinite;}

        /* section heading */
        .sh-eye{font-family:'Cinzel',serif;font-size:clamp(.58rem,1.4vw,.7rem);
          letter-spacing:.35em;text-transform:uppercase;color:var(--rose);display:block;margin-bottom:.5rem;}
        .sh-title{font-family:'Cormorant Garamond',serif;font-style:italic;
          font-size:clamp(1.7rem,5vw,3rem);color:var(--ink);}

        /* ornament divider */
        .orn{display:flex;align-items:center;justify-content:center;gap:.75rem;
          padding:.5rem clamp(1rem,5vw,2.5rem);}
        .orn .gdiv{flex:1;max-width:18rem;}
      `}</style>

      <div className="wr">
        <div className="noise" />

        {/* Petals */}
        {petals.map((p, i) => (
          <div
            key={i}
            ref={el => { petalRefs.current[i] = el; }}
            className={`petal${p.hide ? " petal-hide" : ""}`}
            style={{ top: p.top, left: p.left, width: p.size, height: p.size, opacity: 0 }}
          >
            <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" style={{ transform: `rotate(${p.rotate}deg)` }}>
              <ellipse cx="50" cy="35" rx="22" ry="35" fill="#d4937e" opacity="0.7" />
              <ellipse cx="50" cy="35" rx="14" ry="28" fill="#e8b5a0" opacity="0.5" />
            </svg>
          </div>
        ))}

        {/* ── NAV ── */}
        <nav style={{ position: "relative", zIndex: 20 }}>
          <span className="cor" style={{ fontStyle: "italic", fontSize: "clamp(1rem,3vw,1.3rem)", color: "var(--ink)" }}>E &amp; R</span>
          <div className="nav-links">
            {["Story","Details","Timeline","RSVP"].map(t => (
              <a key={t} href={`#${t.toLowerCase()}`}>{t}</a>
            ))}
          </div>
        </nav>

        {/* ── HERO ── */}
        <section id="story" className="hero">
          {/* Monogram */}

          <div style={{ position: "relative", width: "clamp(52px,11vw,76px)", height: "clamp(52px,11vw,76px)", marginBottom: "1.4rem" }}>
            <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%", opacity: 0.55 }}>
              <circle cx="40" cy="40" r="38" fill="none" stroke="#c9a96e" strokeWidth="0.8" />
              <circle cx="40" cy="40" r="32" fill="none" stroke="#c9a96e" strokeWidth="0.4" />
              {[0,45,90,135,180,225,270,315].map((a,i) => (
                <circle key={i} cx={40+35*Math.cos(a*Math.PI/180)} cy={40+35*Math.sin(a*Math.PI/180)} r="1.5" fill="#c9a96e" opacity="0.7" />
              ))}
            </svg>
            <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center" }}>
              <span className="cor" style={{ fontStyle:"italic",color:"var(--gold)",fontSize:"clamp(.75rem,2.2vw,1rem)" }}>E &amp; R</span>
            </div>
          </div>
         

          <p ref={heroTagRef} className="cin" style={{ fontSize:"clamp(.58rem,1.6vw,.74rem)",letterSpacing:".35em",textTransform:"uppercase",color:"var(--muted)",marginBottom:"1.2rem" }}>
            Together with their families
          </p>

          <div style={{ textAlign: "center" }}>
            <span ref={nameLeftRef}  className="name">Elena</span>
            <span ref={ampersandRef} className="amp">&amp;</span>
            <span ref={nameRightRef} className="name">Rafael</span>
          </div>

          <div ref={subtitleRef} style={{ marginTop:"1.4rem",maxWidth:"34rem",width:"100%" }}>
            <p className="cin" style={{ fontSize:"clamp(.58rem,1.6vw,.74rem)",letterSpacing:".3em",textTransform:"uppercase",color:"var(--gold)",marginBottom:".35rem" }}>
              Request the honour of your presence
            </p>
            <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(1rem,2.8vw,1.3rem)",color:"var(--muted)" }}>
              at the celebration of their marriage
            </p>
          </div>
          
          <div>
          <StackGallery/>
          </div>

          <div ref={dividerRef} className="gdiv" style={{ width:"clamp(70px,22vw,160px)",margin:"1.5rem 0" }} />

          <div style={{ textAlign:"center" }}>
            <p className="cin" style={{ fontSize:"clamp(.72rem,2vw,.95rem)",letterSpacing:".2em",color:"var(--ink)",marginBottom:".3rem" }}>
              September 20, 2025
            </p>
            <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(.95rem,2.5vw,1.25rem)",color:"var(--muted)" }}>
              Four o'clock in the afternoon · Florence, Italy
            </p>
          </div>


          <div ref={scrollHintRef} style={{ position:"absolute",bottom:"clamp(1.2rem,3.5vw,2.2rem)",display:"flex",flexDirection:"column",alignItems:"center",gap:6 }}>
            <span className="cin sp" style={{ fontSize:".52rem",letterSpacing:".3em",textTransform:"uppercase",color:"var(--muted)" }}>Scroll</span>
            <div className="sp" style={{ width:1,height:32,background:"linear-gradient(to bottom,transparent,var(--gold))" }} />
          </div>
        </section>

        {/* ── COUNTDOWN ── */}
        <section className="sec" ref={countdownRef}>
          <div className="sec-inner" style={{ maxWidth:"40rem",textAlign:"center" }}>
            <span className="sh-eye">Counting Down To</span>
            <h2 className="sh-title" style={{ display:"block",marginBottom:"2rem" }}>The Big Day</h2>
            <div id="cd" />
          </div>
        </section>

        <Orn />

        {/* ── DETAILS ── */}
        <section id="details" className="sec" ref={detailsRef}>
          <div className="sec-inner" style={{ maxWidth:"52rem" }}>
            <div style={{ textAlign:"center" }}>
              <span className="sh-eye">Venue &amp; Time</span>
              <h2 className="sh-title" style={{ display:"block" }}>Celebration Details</h2>
            </div>
            <div className="cards-grid" style={{ marginTop:"2rem" }}>
              <DetailCard
                icon={<svg width="32" height="32" viewBox="0 0 36 36" style={{ opacity:.55 }}>
                  <path d="M18 4C18 4 8 12 8 20C8 26 12.5 30 18 30C23.5 30 28 26 28 20C28 12 18 4 18 4Z" fill="var(--rose)" />
                  <path d="M18 30L18 36" stroke="var(--rose)" strokeWidth="1.5" />
                  <path d="M14 34L22 34" stroke="var(--rose)" strokeWidth="1.5" />
                </svg>}
                eyebrow="Ceremony" eyebrowColor="var(--rose)"
                title="Saint Anne's Chapel"
                sub={<>2 Via della Vigna Nuova<br />Florence, Italy</>}
                time="4:00 PM"
              />
              <DetailCard
                icon={<svg width="32" height="32" viewBox="0 0 36 36" style={{ opacity:.55 }}>
                  <rect x="4" y="14" width="28" height="18" rx="1" fill="none" stroke="var(--sage)" strokeWidth="1.5" />
                  <path d="M4 18L32 18" stroke="var(--sage)" strokeWidth="1.5" />
                  <path d="M10 14L10 8C10 6 12 5 12 5" stroke="var(--sage)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                  <path d="M26 14L26 8C26 6 24 5 24 5" stroke="var(--sage)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                </svg>}
                eyebrow="Reception" eyebrowColor="var(--sage)"
                title="Villa Bardini Gardens"
                sub={<>Costa di San Giorgio 2<br />Florence, Italy</>}
                time="6:30 PM"
              />
            </div>
          </div>
        </section>

        <Orn star />

        {/* ── TIMELINE ── */}
        <section id="timeline" className="sec" ref={timelineRef}>
          <div className="sec-inner" style={{ maxWidth:"33rem" }}>
            <div style={{ textAlign:"center" }}>
              <span className="sh-eye">Schedule</span>
              <h2 className="sh-title" style={{ display:"block" }}>Order of the Day</h2>
            </div>
            <div style={{ marginTop:"2.2rem" }}>
              {[
                { time:"3:30 PM",  event:"Guests Arrive",         note:"Cocktails in the garden"   },
                { time:"4:00 PM",  event:"Wedding Ceremony",      note:"Please be seated by 3:45"  },
                { time:"5:00 PM",  event:"Champagne Toast",       note:"Followed by portraits"     },
                { time:"6:30 PM",  event:"Reception Dinner",      note:"Villa Bardini Gardens"     },
                { time:"10:00 PM", event:"Dancing & Celebration", note:"Until midnight"            },
              ].map((item, i, arr) => (
                <div key={i} className="tl-item" style={{ display:"flex",gap:"1.2rem",paddingBottom:"1.6rem",position:"relative" }}>
                  {i < arr.length - 1 && (
                    <div style={{ position:"absolute",left:7,top:8,bottom:0,width:1,background:"var(--gold-lt)" }} />
                  )}
                  <div style={{ flexShrink:0,paddingTop:4 }}>
                    <div style={{ width:8,height:8,borderRadius:"50%",background:"var(--gold)" }} />
                  </div>
                  <div>
                    <p className="cin" style={{ fontSize:".62rem",letterSpacing:".22em",color:"var(--gold)",marginBottom:".2rem" }}>{item.time}</p>
                    <p className="cor" style={{ fontSize:"clamp(1rem,2.6vw,1.2rem)",fontWeight:600,color:"var(--ink)",marginBottom:".1rem" }}>{item.event}</p>
                    <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(.88rem,2.2vw,1rem)",color:"var(--muted)" }}>{item.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Orn />

        {/* ── GALLERY ── */}
        <section className="sec" ref={galleryRef}>
          <div className="sec-inner" style={{ maxWidth:"52rem" }}>
            <div style={{ textAlign:"center" }}>
              <span className="sh-eye">Our Story</span>
              <h2 className="sh-title" style={{ display:"block" }}>Moments Together</h2>
            </div>
            <div className="gal-grid" style={{ marginTop:"1.8rem" }}>
              {[
                { cls:"g1", icon:"♡",  label:"2018 — First Met" },
                { cls:"g2", icon:"✦",  label:"2021 — Engaged"   },
                { cls:"g3", icon:"✿",  label:"Florence"          },
                { cls:"g4", icon:"☽",  label:"2025 — We Do"      },
              ].map((t, i) => (
                <div key={i} className={`gal-tile ${t.cls}`}>
                  <span style={{ fontSize:"clamp(1.4rem,3.5vw,2rem)",color:"var(--rose)",opacity:.6 }}>{t.icon}</span>
                  <span className="cin" style={{ fontSize:".58rem",letterSpacing:".2em",textTransform:"uppercase",color:"var(--muted)" }}>{t.label}</span>
                </div>
              ))}
            </div>
            <p className="cor" style={{ fontStyle:"italic",textAlign:"center",marginTop:"1rem",fontSize:"clamp(.88rem,2.2vw,1rem)",color:"var(--muted)" }}>
              Replace tiles above with your favourite photos.
            </p>
          </div>
        </section>

        <Orn star />

        {/* ── RSVP ── */}
        <section id="rsvp" className="sec" ref={rsvpRef}>
          <div className="sec-inner" style={{ maxWidth:"32rem",textAlign:"center" }}>
            <span className="sh-eye">Kindly reply by August 1st</span>
            <h2 className="sh-title" style={{ display:"block",marginBottom:".8rem" }}>Will you join us?</h2>
            <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(1rem,2.6vw,1.2rem)",color:"var(--muted)",marginBottom:"1.8rem" }}>
              We would be honoured by your presence on our special day.
            </p>

            <div style={{ display:"flex",flexDirection:"column",gap:".7rem",marginBottom:"1.1rem" }}>
              <input className="f-input" type="text"  placeholder="Your full name" />
              <input className="f-input" type="email" placeholder="Email address"  />
              <select className="f-select">
                <option value="">NUMBER OF GUESTS</option>
                {[1,2,3,4].map(n => <option key={n} value={n}>{n} guest{n>1?"s":""}</option>)}
              </select>
            </div>

            <div className="btn-row">
              <button className="btn-yes">Accept with Joy</button>
              <button className="btn-no">Decline Kindly</button>
            </div>

            <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(.88rem,2.2vw,1rem)",color:"var(--muted)" }}>
              Questions? <a href="mailto:hello@elena-rafael.com" style={{ color:"var(--rose)",textDecoration:"none" }}>hello@elena-rafael.com</a>
            </p>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer className="sec" ref={footerRef} style={{ borderTop:"1px solid var(--gold-lt)",paddingTop:"2.5rem",paddingBottom:"2.5rem",textAlign:"center" }}>
          <svg width="44" height="44" viewBox="0 0 50 50" style={{ opacity:.35,margin:"0 auto 1rem" }}>
            <circle cx="25" cy="25" r="23" fill="none" stroke="#c9a96e" strokeWidth="0.8" />
            {[0,60,120,180,240,300].map((a,i)=>(
              <circle key={i} cx={25+22*Math.cos(a*Math.PI/180)} cy={25+22*Math.sin(a*Math.PI/180)} r="1" fill="#c9a96e" />
            ))}
          </svg>
          <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(1.05rem,2.8vw,1.35rem)",color:"var(--ink)",marginBottom:".3rem" }}>Elena &amp; Rafael</p>
          <p className="cin" style={{ fontSize:"clamp(.55rem,1.3vw,.65rem)",letterSpacing:".28em",textTransform:"uppercase",color:"var(--muted)",marginBottom:"1.3rem" }}>
            September 20, 2025 · Florence, Italy
          </p>
          <div className="gdiv" style={{ width:"clamp(60px,13vw,110px)",margin:"0 auto 1.3rem" }} />
          <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(.92rem,2.3vw,1.05rem)",color:"var(--gold)" }}>
            "Love is not love which alters when it alteration finds."
          </p>
          <p className="cin" style={{ fontSize:".55rem",letterSpacing:".18em",textTransform:"uppercase",color:"var(--blush)",opacity:.7,marginTop:"1rem" }}>
            — Shakespeare, Sonnet 116
          </p>
        </footer>
      </div>
    </>
  );
}

/* ── Helper components ── */

function Orn({ star }: { star?: boolean }) {
  return (
    <div className="orn" style={{ position:"relative",zIndex:10 }}>
      <div className="gdiv" />
      {star ? (
        <svg width="16" height="16" viewBox="0 0 24 24" style={{ color:"var(--gold)",flexShrink:0 }}>
          <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" fill="currentColor" opacity=".7" />
        </svg>
      ) : (
        <div style={{ width:6,height:6,borderRadius:"50%",background:"var(--gold)",opacity:.7,flexShrink:0 }} />
      )}
      <div className="gdiv" />
    </div>
  );
}

function DetailCard({ icon, eyebrow, eyebrowColor, title, sub, time }: {
  icon: React.ReactNode; eyebrow: string; eyebrowColor: string;
  title: string; sub: React.ReactNode; time: string;
}) {
  return (
    <div className="detail-card">
      <div className="corn tl"/><div className="corn tr"/><div className="corn bl"/><div className="corn br"/>
      <div style={{ marginBottom:"1rem",display:"flex",justifyContent:"center" }}>{icon}</div>
      <p className="cin" style={{ fontSize:".62rem",letterSpacing:".28em",textTransform:"uppercase",color:eyebrowColor,marginBottom:".7rem" }}>{eyebrow}</p>
      <p className="cor" style={{ fontSize:"clamp(1.15rem,3vw,1.55rem)",color:"var(--ink)",marginBottom:".6rem" }}>{title}</p>
      <p className="cor" style={{ fontStyle:"italic",fontSize:"clamp(.9rem,2.3vw,1.1rem)",color:"var(--muted)",marginBottom:".9rem" }}>{sub}</p>
      <div style={{ height:1,background:"linear-gradient(to right,transparent,var(--gold),transparent)",width:52,margin:"0 auto .9rem" }} />
      <p className="cin" style={{ fontSize:".68rem",letterSpacing:".22em",color:"var(--gold)" }}>{time}</p>
    </div>
  );
}