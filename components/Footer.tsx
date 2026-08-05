'use client';

import React, { useState, useEffect } from 'react';
import { ArrowUp, Heart, MessageSquare, Instagram, Twitter, Linkedin, Sparkles } from 'lucide-react';
import { Profile } from '@/lib/types';

interface FooterProps {
  profile: Profile;
}

export default function Footer({ profile }: FooterProps) {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Africa/Lagos',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cleanNum = profile.whatsappNumber.replace(/[^0-9]/g, '');

  return (
    <footer className="bg-[#080808] border-t border-[#086838]/40 py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#086838]/20">
          
          {/* Brand & Title */}
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-black text-white uppercase tracking-wider flex items-center justify-center md:justify-start gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#f8c808]" />
              {profile.name || 'DUKE OKEKE'}
            </h3>
            <p className="text-xs text-gray-400 font-mono">
              {profile.title} &bull; {profile.location}
            </p>
          </div>

          {/* Local Time Display & Status */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-[#085828]/20 border border-[#086838]/40 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-[#087808] animate-pulse" />
            <span className="text-gray-400">Local Studio Time (WAT):</span>
            <span className="text-[#f8c808] font-bold">{timeString || '12:00:00 PM'}</span>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-[#085828]/30 border border-[#086838] text-xs font-mono text-gray-300 hover:text-[#f8c808] hover:border-[#f8c808] transition-all"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform text-[#f8c808]" />
          </button>

        </div>

        {/* Bottom Rights & Links */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
          <p>&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a
              href={`https://wa.me/${cleanNum}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f8c808] transition-colors"
            >
              WhatsApp
            </a>
            <a
              href={profile.behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f8c808] transition-colors"
            >
              Behance
            </a>
            <a
              href={profile.dribbbleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f8c808] transition-colors"
            >
              Dribbble
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-[#f8c808] transition-colors"
            >
              Email
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
