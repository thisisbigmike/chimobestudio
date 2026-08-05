'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProjectsSection from '@/components/ProjectsSection';
import BrandsMarquee from '@/components/BrandsMarquee';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import EditPortfolioModal from '@/components/EditPortfolioModal';

import {
  initialProfile,
  initialProjects,
  initialBrands
} from '@/lib/portfolio-data';
import { Profile, Project, Brand } from '@/lib/types';

export default function Home() {
  const [profile, setProfile] = useState<Profile>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('portfolio_profile');
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing profile from localStorage', e);
      }
    }
    return initialProfile;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('portfolio_projects');
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing projects from localStorage', e);
      }
    }
    return initialProjects;
  });

  const [brands, setBrands] = useState<Brand[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('portfolio_brands');
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing brands from localStorage', e);
      }
    }
    return initialBrands;
  });

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(() => true);

  // Save changes to localStorage & state
  const handleSavePortfolio = (
    newProfile: Profile,
    newProjects: Project[],
    newBrands: Brand[]
  ) => {
    setProfile(newProfile);
    setProjects(newProjects);
    setBrands(newBrands);

    try {
      localStorage.setItem('portfolio_profile', JSON.stringify(newProfile));
      localStorage.setItem('portfolio_projects', JSON.stringify(newProjects));
      localStorage.setItem('portfolio_brands', JSON.stringify(newBrands));
    } catch (e) {
      console.error('Error saving portfolio state to localStorage', e);
    }
  };

  // Reset to original defaults
  const handleResetPortfolio = () => {
    setProfile(initialProfile);
    setProjects(initialProjects);
    setBrands(initialBrands);

    try {
      localStorage.removeItem('portfolio_profile');
      localStorage.removeItem('portfolio_projects');
      localStorage.removeItem('portfolio_brands');
    } catch (e) {
      console.error('Error clearing localStorage', e);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#080808] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-2 border-[#087808] border-t-[#f8c808] rounded-full animate-spin" />
          <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
            Loading Visual Engine...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-gray-100 selection:bg-[#f8c808] selection:text-[#080808] relative">
      
      {/* Sticky Top Header */}
      <Navbar profile={profile} onOpenEditModal={() => setEditModalOpen(true)} />

      {/* Main Content Sections Stack */}
      <main>
        {/* Section 1: Home / Intro */}
        <HeroSection profile={profile} />

        {/* Section 2: Projects Case Studies Grid */}
        <ProjectsSection projects={projects} profile={profile} />

        {/* Section 3: Brands Marquee */}
        <BrandsMarquee brands={brands} />

        {/* Section 4: Contact & WhatsApp Inquiry */}
        <ContactSection profile={profile} />
      </main>

      {/* Footer */}
      <Footer profile={profile} />

      {/* Interactive Content Customizer / Client Mode Drawer */}
      <EditPortfolioModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        profile={profile}
        projects={projects}
        brands={brands}
        onSave={handleSavePortfolio}
        onReset={handleResetPortfolio}
      />

    </div>
  );
}
