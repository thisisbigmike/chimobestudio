'use client';

import React from 'react';
import { Brand } from '@/lib/types';
import { ShieldCheck, Award } from 'lucide-react';

interface BrandsMarqueeProps {
  brands: Brand[];
}

export default function BrandsMarquee({ brands }: BrandsMarqueeProps) {
  // Multiply array so infinite marquee loops seamlessly
  const marqueeList1 = [...brands, ...brands, ...brands];
  const marqueeList2 = [...brands.slice().reverse(), ...brands.slice().reverse(), ...brands.slice().reverse()];

  return (
    <section id="brands" className="py-20 relative bg-[#080808] border-t border-[#086838]/20 overflow-hidden">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-[#087808]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#085828]/30 border border-[#087808]/40 text-xs font-mono text-[#f8c808] uppercase tracking-widest mb-3">
          <ShieldCheck className="w-3.5 h-3.5 text-[#f8c808]" /> Trusted By Industry Leaders
        </div>
        <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          BRANDS & ORGANIZATIONS <span className="text-[#f8c808]">.</span>
        </h2>
        <p className="text-gray-400 text-sm max-w-xl mx-auto mt-2">
          Collaborated with high-growth tech startups, luxury beverage labels, cultural festivals, and creative agencies worldwide.
        </p>
      </div>

      {/* Marquee Row 1 (Left Direction) */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Left and Right Fade Gradients */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee-left flex items-center gap-6">
          {marqueeList1.map((brand, idx) => (
            <div
              key={`row1-${brand.id}-${idx}`}
              className="group flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#085828]/15 border border-[#086838]/40 hover:border-[#f8c808] transition-all duration-300 hover:scale-105 hover:bg-[#085828]/40 shrink-0 cursor-default"
            >
              <span className="text-xl">{brand.logoText.split(' ')[0]}</span>
              <div className="text-left">
                <p className="text-sm font-black text-white group-hover:text-[#f8c808] transition-colors uppercase tracking-wider">
                  {brand.name}
                </p>
                <p className="text-[10px] font-mono text-gray-400">{brand.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee Row 2 (Right Direction) */}
      <div className="relative w-full overflow-hidden py-4 mt-2">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#080808] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#080808] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee-right flex items-center gap-6">
          {marqueeList2.map((brand, idx) => (
            <div
              key={`row2-${brand.id}-${idx}`}
              className="group flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#085828]/15 border border-[#086838]/40 hover:border-[#087808] hover:shadow-[0_0_15px_rgba(8,120,8,0.3)] transition-all duration-300 hover:scale-105 hover:bg-[#085828]/40 shrink-0 cursor-default"
            >
              <span className="text-xl">{brand.logoText.split(' ')[0]}</span>
              <div className="text-left">
                <p className="text-sm font-black text-white group-hover:text-[#087808] transition-colors uppercase tracking-wider">
                  {brand.name}
                </p>
                <p className="text-[10px] font-mono text-gray-400">{brand.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
