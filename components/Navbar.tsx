'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Sliders, MessageSquare, ArrowUpRight } from 'lucide-react';
import { Profile } from '@/lib/types';

interface NavbarProps {
  profile: Profile;
  onOpenEditModal: () => void;
}

export default function Navbar({ profile, onOpenEditModal }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = ['home', 'projects', 'brands', 'contact'];
      const scrollPosition = window.scrollY + 180;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'brands', label: 'Brands' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getWhatsAppLink = () => {
    const cleanNum = profile.whatsappNumber.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(`Hi ${profile.name.split(' ')[0]}, I checked out your portfolio and would love to discuss a project!`);
    return `https://wa.me/${cleanNum}?text=${text}`;
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#086838]/30 py-3 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo / Name */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex items-center gap-2 text-xl sm:text-2xl font-black tracking-tight text-white hover:text-[#f8c808] transition-colors"
        >
          <span className="w-3 h-3 rounded-full bg-[#f8c808] group-hover:scale-125 transition-transform shadow-[0_0_12px_#f8c808]" />
          <span className="uppercase tracking-wider">{profile.name || 'DUKE OKEKE'}</span>
          <span className="text-[#087808] text-xs font-mono px-2 py-0.5 bg-[#085828]/30 border border-[#086838]/50 rounded">
            PORTFOLIO
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-[#085828]/20 border border-[#086838]/40 rounded-full px-4 py-1.5 backdrop-blur-sm">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-[#080808] bg-[#f8c808] font-bold shadow-[0_0_15px_rgba(248,200,8,0.4)]'
                    : 'text-gray-300 hover:text-white hover:bg-[#086838]/30'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          {/* WhatsApp Direct Chat Button */}
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#086838] hover:bg-[#087808] text-white border border-[#087808]/60 hover:shadow-[0_0_20px_rgba(8,120,8,0.5)] transition-all transform hover:-translate-y-0.5"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#f8c808]" />
            <span>WhatsApp</span>
            <ArrowUpRight className="w-3 h-3 text-[#f8c808]" />
          </a>

          {/* Edit / Client Mode Toggle */}
          <button
            onClick={onOpenEditModal}
            title="Edit Portfolio Content / Client Preview Mode"
            className="flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-semibold text-gray-300 bg-[#080808] border border-[#086838]/50 hover:border-[#f8c808] hover:text-[#f8c808] transition-all"
          >
            <Sliders className="w-3.5 h-3.5 text-[#f8c808]" />
            <span className="hidden lg:inline">Edit Content</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={onOpenEditModal}
            className="p-2 rounded-lg text-gray-300 border border-[#086838]/50 bg-[#085828]/20"
            aria-label="Edit Portfolio"
          >
            <Sliders className="w-4 h-4 text-[#f8c808]" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-white border border-[#086838]/50 bg-[#085828]/30 hover:bg-[#086838]"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#f8c808]" /> : <Menu className="w-6 h-6 text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#080808] border-b border-[#086838] px-4 py-6 space-y-4 animate-in fade-in slide-in-from-top-4">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className={`px-4 py-3 rounded-xl font-bold transition-all ${
                    isActive
                      ? 'bg-[#f8c808] text-[#080808]'
                      : 'text-gray-200 bg-[#085828]/20 border border-[#086838]/30'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-2 flex flex-col gap-2">
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-bold bg-[#087808] text-white hover:bg-[#086838]"
            >
              <MessageSquare className="w-4 h-4 text-[#f8c808]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
