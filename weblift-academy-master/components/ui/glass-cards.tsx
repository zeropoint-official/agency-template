'use client';

import React, { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger } from '@/utils/gsap';
import Image from 'next/image';

export type CardData = {
  brand: string;
  type: string;
  city: string;
  img: string;
  fee: number;
  scroll: string;
  desc: string;
  year: string;
};

interface StackedCardsProps {
  cards: CardData[];
}

const colors = ['#ffd28a', '#ff9ad8', '#a6c8ff', '#80ffea'];

export const StackedCards: React.FC<StackedCardsProps> = ({ cards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const chapterIndexRef = useRef<HTMLSpanElement>(null);
  
  useGSAP(() => {
    const container = containerRef.current;
    if (!container) return;
    
    const cardElements = gsap.utils.toArray<HTMLElement>('.stacked-card-container');
    
    cardElements.forEach((cardContainer, index) => {
      const cardEl = cardContainer.querySelector('.card-content');
      if (!cardEl) return;
      
      const targetScale = 1 - (cards.length - index - 1) * 0.05;
      
      gsap.set(cardEl, {
        scale: 1,
        transformOrigin: "center top"
      });

      // The stacking effect
      ScrollTrigger.create({
        trigger: cardContainer,
        start: "top center",
        end: "bottom center",
        scrub: 1,
        onUpdate: (self) => {
          const progress = self.progress;
          const scale = gsap.utils.interpolate(1, targetScale, progress);
          
          gsap.set(cardEl, {
            scale: Math.max(scale, targetScale),
            transformOrigin: "center top"
          });
        }
      });
      
      // Fee accumulation
      const prevTotal = cards.slice(0, index).reduce((s, c) => s + c.fee, 0);
      const targetTotal = prevTotal + cards[index].fee;
      const proxy = { v: prevTotal };
      
      gsap.to(proxy, {
        v: targetTotal,
        ease: 'none',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = `€${Math.round(proxy.v).toLocaleString('en-IE')}`;
          }
        },
        scrollTrigger: {
          trigger: cardContainer,
          start: "top 60%",
          end: "top 20%",
          scrub: true,
          onEnter: () => {
            if (chapterIndexRef.current) {
              chapterIndexRef.current.textContent = String(index + 1).padStart(2, '0');
            }
          },
          onEnterBack: () => {
            if (chapterIndexRef.current) {
              chapterIndexRef.current.textContent = String(index + 1).padStart(2, '0');
            }
          }
        }
      });
    });
    
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full bg-[#050505] text-white">
      {/* HUD (Mobile version of the tracking bar) */}
      <div className="sticky top-0 z-50 px-6 py-4 flex items-center justify-between gap-4 bg-[#050505]/80 backdrop-blur-md border-b border-white/10 text-[0.62rem] tracking-[0.28em] uppercase font-medium text-white/65">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2">
             <span className="relative flex h-[6px] w-[6px]">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
               <span className="relative inline-flex rounded-full h-[6px] w-[6px] bg-white" />
             </span>
             Case
          </span>
          <span className="text-white font-display text-[0.95rem] tracking-[-0.01em]">
            <span ref={chapterIndexRef} className="tabular-nums">01</span>
            <span className="text-white/35"> / {String(cards.length).padStart(2, '0')}</span>
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[0.55rem] text-white/55">Cumulative</span>
          <span ref={counterRef} className="font-display text-[1rem] tracking-[-0.02em] text-gradient-rainbow shimmer tabular-nums">
            €0
          </span>
        </div>
      </div>
      
      {/* Stacked Cards */}
      <div className="w-full flex flex-col pb-[20vh] relative z-10">
        {cards.map((card, index) => {
          const color = colors[index % colors.length];
          return (
            <div
              key={card.brand}
              className="stacked-card-container w-full"
              style={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'sticky',
                top: 0
              }}
            >
              <div
                className="card-content w-[88%] aspect-[3/4.2] max-h-[75vh] rounded-[24px] overflow-hidden"
                style={{
                  position: 'relative',
                  isolation: 'isolate',
                  top: `calc(-2vh + ${index * 12}px)`,
                  transformOrigin: 'top'
                }}
              >
                {/* Electric Border Effect via box-shadow inset or gradient border */}
                <div
                    style={{
                        position: 'absolute',
                        inset: '0px',
                        borderRadius: '24px',
                        padding: '1.5px',
                        background: `conic-gradient(
                            from 0deg,
                            transparent 0deg,
                            ${color} 60deg,
                            transparent 120deg,
                            transparent 180deg,
                            ${color} 240deg,
                            transparent 360deg
                        )`,
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude',
                        zIndex: 10
                    }}
                />

                {/* Main Card Content */}
                <div className="relative w-full h-full flex flex-col justify-end p-6 rounded-[24px] overflow-hidden bg-black">
                  
                  {/* Background Image */}
                  <div className="absolute inset-0 z-0">
                    <Image
                      src={card.img}
                      alt={card.brand}
                      fill
                      className="object-cover opacity-80"
                    />
                  </div>
                  
                  {/* Glass Gradient overlay for text readability */}
                  <div className="absolute inset-0 z-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                  
                  {/* Content over image */}
                  <div className="relative z-10 flex flex-col gap-3">
                    <span className="block text-[0.65rem] tracking-[0.32em] uppercase text-white/75 font-medium">
                      Case {String(index + 1).padStart(2, '0')} · &apos;{card.year}
                    </span>
                    
                    <h3 className="font-display font-medium text-[2.8rem] leading-[0.92] tracking-[-0.045em] text-white drop-shadow-md">
                      {card.brand}
                    </h3>
                    
                    <div className="w-full h-px bg-white/20" />
                    
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <span className="block text-[0.6rem] tracking-[0.28em] uppercase text-white/60">
                          {card.type}
                        </span>
                        <span className="mt-0.5 block text-[0.8rem] text-white/90">{card.city}</span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[0.55rem] tracking-[0.28em] uppercase text-white/60">
                          Project fee
                        </span>
                        <span className="mt-0.5 block font-display font-medium text-[1.4rem] leading-none text-white tabular-nums drop-shadow-sm">
                          €{card.fee.toLocaleString('en-IE')}
                        </span>
                      </div>
                    </div>
                    
                    <p className="mt-2 text-[0.85rem] leading-[1.5] text-white/80 font-light drop-shadow-sm">
                      {card.desc}
                    </p>
                  </div>

                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
