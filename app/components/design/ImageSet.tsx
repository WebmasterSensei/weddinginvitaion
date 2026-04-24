"use client";

import { useState, useRef } from "react";

const images = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80",
    title: "The First Look",
    subtitle: "Private moment before the ceremony",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80",
    title: "Walking Down the Aisle",
    subtitle: "Ceremony begins",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&q=80",
    title: "Exchange of Vows",
    subtitle: "Promises for a lifetime",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=800&q=80",
    title: "Just Married",
    subtitle: "Celebrating the union",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=800&q=80",
    title: "Reception Lights",
    subtitle: "An evening to remember",
  },
];

export default function StackGallery() {
  const [stack, setStack] = useState(images);
  const [dragging, setDragging] = useState(false);
  const [dragX, setDragX] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const [leaveDir, setLeaveDir] = useState<"left" | "right">("right");
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  const SWIPE_THRESHOLD = 80;

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragging(true);
    setDragX(0);
    setDragY(0);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!dragging || !dragStart.current) return;
    setDragX(e.clientX - dragStart.current.x);
    setDragY(e.clientY - dragStart.current.y);
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);

    if (Math.abs(dragX) > SWIPE_THRESHOLD) {
      const dir = dragX > 0 ? "right" : "left";
      setLeaveDir(dir);
      setIsLeaving(true);
      setTimeout(() => {
        setStack((prev) => {
          const [top, ...rest] = prev;
          return [...rest, top];
        });
        setIsLeaving(false);
        setDragX(0);
        setDragY(0);
      }, 300);
    } else {
      setDragX(0);
      setDragY(0);
    }
  };

  const dismiss = (dir: "left" | "right") => {
    setLeaveDir(dir);
    setIsLeaving(true);
    setTimeout(() => {
      setStack((prev) => {
        const [top, ...rest] = prev;
        return [...rest, top];
      });
      setIsLeaving(false);
      setDragX(0);
      setDragY(0);
    }, 300);
  };

  const rotation = dragging ? dragX * 0.06 : 0;
  const opacity =
    dragging ? Math.max(0.4, 1 - Math.abs(dragX) / 300) : 1;

  const likeOpacity = dragging && dragX > 20 ? Math.min(1, dragX / 80) : 0;
  const nopeOpacity = dragging && dragX < -20 ? Math.min(1, -dragX / 80) : 0;

  return (
    <div className="gallery-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

        .gallery-root {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: 'DM Sans', sans-serif;
          padding: 2rem 1rem;
          overflow: hidden;
        }

        .gallery-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .gallery-header h1 {
          font-family: 'DM Serif Display', serif;
          font-style: italic;
          font-size: clamp(2rem, 5vw, 3.5rem);
          color: #f0ebe3;
          letter-spacing: -0.02em;
          margin: 0 0 0.5rem;
        }

        .gallery-header p {
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #666;
          margin: 0;
        }

        .stack-area {
          position: relative;
          width: 340px;
          height: 460px;
        }

        .card {
          position: absolute;
          inset: 0;
          border-radius: 20px;
          overflow: hidden;
          transform-origin: bottom center;
          cursor: grab;
          user-select: none;
        }

        .card:active { cursor: grabbing; }

        .card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          pointer-events: none;
          -webkit-user-drag: none;
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            transparent 40%,
            rgba(0,0,0,0.7) 100%
          );
        }

        .card-info {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 1.5rem;
        }

        .card-title {
          font-family: 'DM Serif Display', serif;
          font-size: 1.6rem;
          color: #fff;
          margin: 0 0 0.2rem;
          line-height: 1.1;
        }

        .card-subtitle {
          font-size: 0.75rem;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.55);
          margin: 0;
        }

        .swipe-hint {
          position: absolute;
          top: 1.2rem;
          border-radius: 8px;
          padding: 0.35rem 0.9rem;
          font-size: 0.9rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          pointer-events: none;
          transition: opacity 0.1s;
        }

        .swipe-hint.like {
          left: 1.2rem;
          background: rgba(34, 197, 94, 0.25);
          border: 2px solid #22c55e;
          color: #22c55e;
        }

        .swipe-hint.nope {
          right: 1.2rem;
          background: rgba(239, 68, 68, 0.25);
          border: 2px solid #ef4444;
          color: #ef4444;
        }

        .controls {
          display: flex;
          gap: 1.5rem;
          margin-top: 2.5rem;
          align-items: center;
        }

        .ctrl-btn {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.15s, box-shadow 0.15s;
          font-size: 1.2rem;
        }

        .ctrl-btn:hover { transform: scale(1.1); }
        .ctrl-btn:active { transform: scale(0.95); }

    

        .ctrl-btn.next {
          width: 64px;
          height: 64px;
          background: #f0ebe3;
          box-shadow: 0 4px 24px rgba(240,235,227,0.15);
          font-size: 1.4rem;
        }

        .counter {
          position: absolute;
          bottom: -1rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 6px;
        }

        .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #333;
          transition: background 0.3s, transform 0.3s;
        }

        .dot.active {
          background: #f0ebe3;
          transform: scale(1.4);
        }
      `}</style>

      <div className="gallery-header">
        <h1>Wanderlust</h1>
        <p>Swipe to explore</p>
      </div>

      <div className="stack-area">
        {/* Background stacked cards (last → first, so first is on top) */}
        {stack
          .slice(1, 4)
          .reverse()
          .map((img, i) => {
            const depth = 2 - i; // 2=back, 0=just-behind-top
            const scale = 1 - depth * 0.05;
            const translateY = depth * -14;
            return (
              <div
                key={img.id}
                className="card"
                style={{
                  transform: `translateY(${translateY}px) scale(${scale})`,
                  zIndex: i,
                  pointerEvents: "none",
                  transition: "transform 0.3s cubic-bezier(.25,.8,.25,1)",
                }}
              >
                <img src={img.src} alt={img.title} draggable={false} />
                <div className="card-overlay" />
              </div>
            );
          })}

        {/* Top card — draggable */}
        {stack.length > 0 && (() => {
          const top = stack[0];
          const leaveX =
            isLeaving ? (leaveDir === "right" ? 600 : -600) : dragging ? dragX : 0;
          const leaveY =
            isLeaving ? dragY * 0.5 : dragging ? dragY * 0.3 : 0;
          const rot =
            isLeaving
              ? leaveDir === "right"
                ? 25
                : -25
              : rotation;

          return (
            <div
              key={top.id}
              className="card"
              style={{
                transform: `translate(${leaveX}px, ${leaveY}px) rotate(${rot}deg)`,
                opacity: isLeaving ? 0 : opacity,
                zIndex: 10,
                transition: isLeaving
                  ? "transform 0.3s cubic-bezier(.4,0,.2,1), opacity 0.3s"
                  : dragging
                  ? "none"
                  : "transform 0.4s cubic-bezier(.25,.8,.25,1)",
              }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <img src={top.src} alt={top.title} draggable={false} />
              <div className="card-overlay" />
              <div className="card-info">
                <p className="card-title">{top.title}</p>
                <p className="card-subtitle">{top.subtitle}</p>
              </div>

              {/* Swipe hints */}
              <div
                className="swipe-hint like"
                style={{ opacity: likeOpacity }}
              >
                KEEP
              </div>
              <div
                className="swipe-hint nope"
                style={{ opacity: nopeOpacity }}
              >
                SKIP
              </div>
            </div>
          );
        })()}

        {/* Dots */}
        <div className="counter">
          {images.map((img) => (
            <div
              key={img.id}
              className={`dot ${stack[0]?.id === img.id ? "active" : ""}`}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="controls">
        <button className="ctrl-btn skip" onClick={() => dismiss("left")} title="Skip">
          ✕
        </button>
        <button className="ctrl-btn next" onClick={() => dismiss("right")} title="Next">
          →
        </button>
        <button className="ctrl-btn skip" onClick={() => dismiss("right")} title="Like">
          ♡
        </button>
      </div>
    </div>
  );
}