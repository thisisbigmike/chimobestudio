'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Mail,
  Copy,
  Check,
  Send,
  ArrowUpRight,
  Sparkles,
  PhoneCall,
  Globe,
  Share2,
  Instagram,
  Linkedin,
  Twitter
} from 'lucide-react';
import { Profile } from '@/lib/types';

interface ContactSectionProps {
  profile: Profile;
}

export default function ContactSection({ profile }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [projectType, setProjectType] = useState('Brand Identity');
  const [timeline, setTimeline] = useState('1-2 Weeks');
  const [customNote, setCustomNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const cleanNum = profile.whatsappNumber.replace(/[^0-9]/g, '');

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 3000);
  };

  const getCustomWhatsAppLink = () => {
    const text = `Hi ${profile.name.split(' ')[0]}! I'd like to hire you for a project:
• Type: ${projectType}
• Timeline: ${timeline}
• Note: ${customNote || 'Let\'s connect and discuss availability.'}`;

    return `https://wa.me/${cleanNum}?text=${encodeURIComponent(text)}`;
  };

  const handleBriefSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redirect to WhatsApp with brief
    window.open(getCustomWhatsAppLink(), '_blank');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#080808] border-t border-[#086838]/30 bg-noise">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-[#087808]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#f8c808]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#085828]/30 border border-[#087808]/50 text-xs font-mono text-[#f8c808] uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-[#f8c808]" /> Initiate Contact
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tight">
            LET&apos;S CREATE SOMETHING <span className="text-[#f8c808]">ICONIC</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg">
            Have a project in mind, need brand identity direction, or seeking high-impact AI visuals? Send a direct WhatsApp message or fill out a quick project brief below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Direct Action Buttons & Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct WhatsApp Highlight Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#085828]/40 to-[#080808] border border-[#087808] shadow-[0_0_30px_rgba(8,120,8,0.2)] space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#087808] flex items-center justify-center text-[#f8c808]">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase">Direct WhatsApp Chat</h3>
                    <p className="text-xs text-gray-400 font-mono">Fastest Response (Instant)</p>
                  </div>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#f8c808] animate-ping" />
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                Click below to open a direct 1-on-1 chat on WhatsApp. Available for quick inquiries, project estimates, or immediate remote contracts.
              </p>

              <a
                href={`https://wa.me/${cleanNum}?text=${encodeURIComponent(`Hi ${profile.name.split(' ')[0]}, I checked out your portfolio website and would like to hire you for a project!`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl bg-[#087808] hover:bg-[#086838] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(8,120,8,0.4)] group"
              >
                <span>Launch WhatsApp Chat</span>
                <ArrowUpRight className="w-4 h-4 text-[#f8c808] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {/* Email Contact Card */}
            <div className="p-6 rounded-2xl bg-[#085828]/20 border border-[#086838]/50 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#085828]/50 border border-[#086838] flex items-center justify-center text-[#f8c808]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white uppercase">Email Inbox</h4>
                    <p className="text-xs text-gray-400 font-mono">{profile.email}</p>
                  </div>
                </div>

                <button
                  onClick={copyEmailToClipboard}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080808] border border-[#086838] text-xs font-mono text-gray-300 hover:border-[#f8c808] hover:text-[#f8c808] transition-all"
                  title="Copy Email Address"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#f8c808]" />
                      <span className="text-[#f8c808]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="inline-block text-xs font-mono text-[#f8c808] hover:underline"
              >
                Or open default email client &rarr;
              </a>
            </div>

            {/* Social Channels Network Grid */}
            <div className="p-6 rounded-2xl bg-[#085828]/20 border border-[#086838]/50 space-y-3">
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">Digital Platforms & Portfolios</h4>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={profile.behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#080808] border border-[#086838]/40 hover:border-[#f8c808] flex items-center justify-between text-xs font-mono text-gray-200 hover:text-[#f8c808] transition-all"
                >
                  <span className="font-bold">Behance</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={profile.dribbbleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#080808] border border-[#086838]/40 hover:border-[#f8c808] flex items-center justify-between text-xs font-mono text-gray-200 hover:text-[#f8c808] transition-all"
                >
                  <span className="font-bold">Dribbble</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={profile.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#080808] border border-[#086838]/40 hover:border-[#f8c808] flex items-center justify-between text-xs font-mono text-gray-200 hover:text-[#f8c808] transition-all"
                >
                  <span className="font-bold flex items-center gap-1.5">
                    <Instagram className="w-3.5 h-3.5" /> Instagram
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={profile.twitterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-[#080808] border border-[#086838]/40 hover:border-[#f8c808] flex items-center justify-between text-xs font-mono text-gray-200 hover:text-[#f8c808] transition-all"
                >
                  <span className="font-bold flex items-center gap-1.5">
                    <Twitter className="w-3.5 h-3.5" /> X / Twitter
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Brief Builder Form */}
          <div className="lg:col-span-7 bg-[#080808] border border-[#086838] rounded-2xl p-6 sm:p-8 shadow-[0_0_40px_rgba(8,104,56,0.25)] relative overflow-hidden">
            
            <div className="mb-6 space-y-1">
              <span className="text-xs font-mono text-[#f8c808] uppercase tracking-wider">Quick Project Inquiry</span>
              <h3 className="text-2xl font-black text-white uppercase">Build Your Project Brief</h3>
              <p className="text-xs text-gray-400">Select options to auto-generate a tailored inquiry directly to WhatsApp.</p>
            </div>

            <form onSubmit={handleBriefSubmit} className="space-y-6">
              
              {/* Project Category Selection */}
              <div>
                <label className="block text-xs font-mono font-bold text-gray-300 uppercase mb-3">
                  1. What service do you need?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {['Brand Identity', 'Poster Architecture', 'AI Artwork', 'Packaging Design', 'UI/UX Web', 'Full Custom Suite'].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`p-3 rounded-xl text-xs font-mono font-bold uppercase text-left transition-all border ${
                        projectType === type
                          ? 'bg-[#f8c808] text-[#080808] border-[#f8c808] shadow-[0_0_12px_rgba(248,200,8,0.4)]'
                          : 'bg-[#085828]/20 text-gray-300 border-[#086838]/40 hover:border-[#087808]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Expected Timeline */}
              <div>
                <label className="block text-xs font-mono font-bold text-gray-300 uppercase mb-3">
                  2. Expected Timeline
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Rush (< 1 Wk)', '1-2 Weeks', 'Flexible (> 1 Mo)'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTimeline(t)}
                      className={`p-3 rounded-xl text-xs font-mono font-bold uppercase text-center transition-all border ${
                        timeline === t
                          ? 'bg-[#087808] text-white border-[#087808] shadow-[0_0_12px_rgba(8,120,8,0.5)]'
                          : 'bg-[#085828]/20 text-gray-300 border-[#086838]/40 hover:border-[#087808]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Details / Scope */}
              <div>
                <label className="block text-xs font-mono font-bold text-gray-300 uppercase mb-2">
                  3. Project Overview / Special Instructions
                </label>
                <textarea
                  rows={4}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Describe your brand, target audience, deliverables needed, or reference inspiration link..."
                  className="w-full p-4 text-xs font-mono bg-[#085828]/20 border border-[#086838]/60 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-[#f8c808] transition-colors"
                />
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl bg-[#f8c808] hover:bg-yellow-400 text-[#080808] font-black text-sm uppercase tracking-wider transition-all shadow-[0_0_25px_rgba(248,200,8,0.35)] flex items-center justify-center gap-2 transform hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4 text-[#080808]" />
                <span>Send Brief via WhatsApp</span>
              </button>

              {submitted && (
                <p className="text-xs text-center font-mono text-[#087808] bg-[#085828]/30 py-2 rounded-lg border border-[#087808]">
                  ✓ Opening WhatsApp with your custom brief...
                </p>
              )}

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}
