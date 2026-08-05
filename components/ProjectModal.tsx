'use client';

import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, ExternalLink, Tag, Wrench, CheckCircle, MessageSquare } from 'lucide-react';
import { Project, Profile } from '@/lib/types';

interface ProjectModalProps {
  project: Project | null;
  profile: Profile;
  onClose: () => void;
}

export default function ProjectModal({ project, profile, onClose }: ProjectModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!project) return null;

  const images = project.gallery && project.gallery.length > 0 ? project.gallery : [project.thumbnail];

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const getWhatsAppLink = () => {
    const cleanNum = profile.whatsappNumber.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(`Hi ${profile.name.split(' ')[0]}, I loved your project "${project.title}" and would like to hire you for a similar project!`);
    return `https://wa.me/${cleanNum}?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-5xl bg-[#080808] border border-[#086838] rounded-2xl shadow-[0_0_50px_rgba(8,104,56,0.3)] overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#086838]/40 bg-[#085828]/20">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 text-xs font-mono font-bold uppercase tracking-wider rounded bg-[#f8c808] text-[#080808]">
              {project.category}
            </span>
            <span className="text-xs text-gray-400 font-mono hidden sm:inline">
              Client: <strong className="text-white">{project.client}</strong> ({project.year})
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#080808] border border-[#086838]/60 hover:border-[#f8c808] text-gray-300 hover:text-[#f8c808] transition-colors"
            aria-label="Close Project Modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-6 overflow-y-auto space-y-8 custom-scrollbar">
          
          {/* Main Gallery Showcase */}
          <div className="space-y-3">
            <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-xl overflow-hidden bg-[#085828]/20 border border-[#086838]/40 group">
              <img
                src={images[activeImageIndex]}
                alt={`${project.title} screenshot ${activeImageIndex + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-300"
              />

              {/* Lightbox button */}
              <button
                onClick={() => setLightboxOpen(true)}
                className="absolute top-3 right-3 p-2 rounded-lg bg-black/70 border border-[#087808] text-white hover:text-[#f8c808] transition-all"
                title="Expand Image Lightbox"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Gallery Navigation Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 border border-[#086838] text-white hover:bg-[#087808] transition-all"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/70 border border-[#086838] text-white hover:bg-[#087808] transition-all"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                      activeImageIndex === idx
                        ? 'border-[#f8c808] shadow-[0_0_10px_#f8c808]'
                        : 'border-[#086838]/40 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Project Header Info */}
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#087808] uppercase tracking-widest">Brand / Client: {project.brand}</p>
            <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight">{project.title}</h2>
            <p className="text-base text-gray-300 leading-relaxed">{project.summary}</p>
          </div>

          {/* Process & Case Study Write-Up Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#086838]/30">
            {/* Challenge */}
            <div className="p-5 rounded-xl bg-[#085828]/20 border border-[#086838]/40 space-y-2">
              <h3 className="text-sm font-mono font-bold text-[#f8c808] uppercase tracking-wider flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#f8c808]" /> The Challenge
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">{project.challenge}</p>
            </div>

            {/* Creative Approach */}
            <div className="p-5 rounded-xl bg-[#085828]/20 border border-[#086838]/40 space-y-2">
              <h3 className="text-sm font-mono font-bold text-[#087808] uppercase tracking-wider flex items-center gap-2">
                <Wrench className="w-4 h-4 text-[#087808]" /> The Approach & Execution
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed">{project.approach}</p>
            </div>
          </div>

          {/* Deliverables & Tools Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-[#086838]/30">
            <div>
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3">Key Deliverables</h4>
              <ul className="space-y-2">
                {project.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-200">
                    <CheckCircle className="w-4 h-4 text-[#f8c808] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3">Tools & Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.tools.map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-md text-xs font-mono bg-[#085828]/40 border border-[#086838]/60 text-[#f8c808]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 bg-[#085828]/30 border-t border-[#086838]/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-300 font-mono text-center sm:text-left">
            Need similar design execution for your brand or project?
          </p>
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#f8c808] hover:bg-yellow-400 text-[#080808] font-bold text-xs uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(248,200,8,0.3)]"
          >
            <MessageSquare className="w-4 h-4 text-[#080808]" />
            <span>Discuss Project on WhatsApp</span>
          </a>
        </div>

      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-full bg-[#086838] text-white hover:bg-[#087808]"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={images[activeImageIndex]}
            alt="Full size view"
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
        </div>
      )}

    </div>
  );
}
