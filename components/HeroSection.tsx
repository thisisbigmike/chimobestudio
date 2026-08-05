'use client';

import React from 'react';
import { ArrowDown, MessageSquare, Sparkles, Award, Palette, Layers, Globe, ArrowUpRight } from 'lucide-react';
import { Profile } from '@/lib/types';

interface HeroSectionProps {
  profile: Profile;
}

export default function HeroSection({ profile }: HeroSectionProps) {
  const getWhatsAppLink = () => {
    const cleanNum = profile.whatsappNumber.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(`Hi ${profile.name.split(' ')[0]}, I checked out your portfolio and would love to start a graphic design project with you!`);
    return `https://wa.me/${cleanNum}?text=${text}`;
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-noise">
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#087808]/15 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-[#f8c808]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#085828]/40 border border-[#087808]/50 text-xs font-mono text-gray-200 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f8c808] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#f8c808]"></span>
              </span>
              <span className="text-[#f8c808] font-semibold">{profile.status}</span>
            </div>

            {/* Name / Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-white uppercase leading-[0.95]">
                {profile.name || 'DUKE OKEKE'}
              </h1>
              <p className="text-xl sm:text-3xl font-extrabold text-[#f8c808] tracking-tight">
                {profile.title || 'Graphic Designer & AI Enthusiast'}
              </p>
            </div>

            {/* Tagline / Specialization Statement */}
            <p className="text-base sm:text-lg text-gray-300 font-normal leading-relaxed max-w-2xl border-l-2 border-[#087808] pl-4 py-1">
              {profile.tagline || profile.specialization}
            </p>

            <p className="text-sm text-gray-400 max-w-xl">
              {profile.bio}
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <button
                onClick={scrollToProjects}
                className="group flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#f8c808] hover:bg-yellow-400 text-[#080808] font-black text-sm tracking-wide uppercase transition-all shadow-[0_0_25px_rgba(248,200,8,0.3)] transform hover:-translate-y-1"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </button>

              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#086838] hover:bg-[#087808] text-white font-bold text-sm tracking-wide uppercase border border-[#087808] hover:shadow-[0_0_20px_rgba(8,120,8,0.5)] transition-all transform hover:-translate-y-1"
              >
                <MessageSquare className="w-4 h-4 text-[#f8c808]" />
                <span>Start WhatsApp Chat</span>
                <ArrowUpRight className="w-4 h-4 text-[#f8c808]" />
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 border-t border-[#086838]/30 grid grid-cols-3 gap-4 max-w-lg">
              <div className="p-3 rounded-xl bg-[#085828]/20 border border-[#086838]/40">
                <div className="text-2xl sm:text-3xl font-black text-[#f8c808]">{profile.yearsExperience}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mt-0.5 font-mono">Years Experience</div>
              </div>
              <div className="p-3 rounded-xl bg-[#085828]/20 border border-[#086838]/40">
                <div className="text-2xl sm:text-3xl font-black text-white">{profile.projectsCompleted}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mt-0.5 font-mono">Projects Done</div>
              </div>
              <div className="p-3 rounded-xl bg-[#085828]/20 border border-[#086838]/40">
                <div className="text-2xl sm:text-3xl font-black text-[#087808]">{profile.happyBrands}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider mt-0.5 font-mono">Brands & Clients</div>
              </div>
            </div>

          </div>

          {/* Right Image / Portrait Card */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative group w-full max-w-md">
              
              {/* Outer Glowing Framework */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-[#087808] via-[#f8c808] to-[#086838] rounded-3xl blur opacity-30 group-hover:opacity-75 transition duration-500"></div>

              <div className="relative rounded-2xl bg-[#080808] border border-[#086838]/60 p-4 overflow-hidden">
                {/* Profile Photo */}
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-[#085828]/30">
                  <img
                    src={profile.avatarUrl}
                    alt={profile.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top filter grayscale contrast-125 group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-105"
                  />
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-80" />

                  {/* Corner Accent Floating Badge */}
                  <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-[#080808]/90 backdrop-blur-md border border-[#087808]/50 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-mono text-[#f8c808] uppercase tracking-wider">Visual Architect</p>
                      <p className="text-sm font-extrabold text-white">{profile.location}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#087808] flex items-center justify-center text-[#f8c808] font-bold text-xs">
                      ⚡
                    </div>
                  </div>
                </div>

                {/* Subtitle list below image */}
                <div className="mt-4 flex items-center justify-between text-xs text-gray-400 font-mono px-1">
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#f8c808]" /> AI Workflows
                  </span>
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-[#087808]" /> Brand Systems
                  </span>
                  <span className="flex items-center gap-1">
                    <Palette className="w-3.5 h-3.5 text-[#f8c808]" /> 3D & Print
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
