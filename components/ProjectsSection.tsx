'use client';

import React, { useState, useMemo } from 'react';
import { ExternalLink, Maximize2, Search, Grid, List, Sparkles, Filter, ArrowUpRight } from 'lucide-react';
import { Project, CategoryType, Profile } from '@/lib/types';
import ProjectModal from './ProjectModal';

interface ProjectsSectionProps {
  projects: Project[];
  profile: Profile;
}

const CATEGORIES: CategoryType[] = [
  'All',
  'Brand Identity',
  'Poster & Print',
  'AI & 3D Art',
  'UI/UX & Web',
  'Packaging',
];

export default function ProjectsSection({ projects, profile }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        searchQuery === '' ||
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.summary.toLowerCase().includes(searchQuery.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <section id="projects" className="py-24 relative bg-[#080808] border-t border-[#086838]/20">
      
      {/* Background Decorative Accent Glow */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-[#086838]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-[#f8c808]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#085828]/30 border border-[#087808]/40 text-xs font-mono text-[#f8c808] uppercase tracking-widest mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#f8c808]" /> Selected Work & Case Studies
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
              PROVING GROUNDS <span className="text-[#f8c808]">.</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-xl">
              Click any project card to inspect the full design process, creative challenge, visual deliverables, and client write-up.
            </p>
          </div>

          {/* Search & Layout Toggle Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-xs font-mono bg-[#085828]/20 border border-[#086838]/50 rounded-full text-white placeholder-gray-500 focus:outline-none focus:border-[#f8c808] transition-colors w-44 sm:w-60"
              />
            </div>

            {/* Layout Mode Buttons */}
            <div className="flex items-center bg-[#085828]/20 border border-[#086838]/40 rounded-full p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'grid' ? 'bg-[#f8c808] text-[#080808]' : 'text-gray-400 hover:text-white'
                }`}
                title="Grid Layout"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-full transition-colors ${
                  viewMode === 'list' ? 'bg-[#f8c808] text-[#080808]' : 'text-gray-400 hover:text-white'
                }`}
                title="List Layout"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 custom-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#f8c808] text-[#080808] shadow-[0_0_15px_rgba(248,200,8,0.4)]'
                    : 'bg-[#085828]/20 text-gray-300 border border-[#086838]/40 hover:border-[#087808] hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Display Container */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 rounded-2xl border border-dashed border-[#086838]/50 bg-[#085828]/10">
            <Filter className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <p className="text-gray-300 font-mono text-sm">No projects matched your search parameters.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 text-xs font-mono font-bold uppercase rounded-full bg-[#086838] text-white hover:bg-[#087808]"
            >
              Reset Filters
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          /* Grid View Layout */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group cursor-pointer relative bg-[#080808] border border-[#086838]/50 hover:border-[#f8c808] rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1.5 hover:shadow-[0_0_30px_rgba(8,120,8,0.25)] flex flex-col"
              >
                {/* Thumbnail Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#085828]/30">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Category Pill Over Image */}
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#080808]/80 backdrop-blur-md border border-[#087808]/50 text-[10px] font-mono text-[#f8c808] font-bold uppercase">
                    {project.category}
                  </div>

                  {/* Expand Icon Badge */}
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#080808]/80 backdrop-blur-md border border-[#086838] text-white group-hover:text-[#f8c808] group-hover:border-[#f8c808] flex items-center justify-center transition-all">
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent opacity-60 group-hover:opacity-30 transition-opacity" />
                </div>

                {/* Card Content Footer */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3 bg-[#085828]/10">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-gray-400 mb-1">
                      <span className="text-[#087808] font-bold uppercase">{project.brand}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="text-lg font-bold text-white group-hover:text-[#f8c808] transition-colors line-clamp-1 uppercase">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="pt-2 flex items-center justify-between border-t border-[#086838]/20">
                    <span className="text-[11px] font-mono text-[#f8c808] font-semibold group-hover:underline flex items-center gap-1">
                      View Full Case Study &rarr;
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">
                      {project.gallery.length} Images
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Compact List View Layout */
          <div className="space-y-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setActiveProject(project)}
                className="group cursor-pointer p-4 sm:p-5 rounded-2xl bg-[#080808] border border-[#086838]/40 hover:border-[#f8c808] transition-all flex flex-col sm:flex-row items-center gap-6 hover:shadow-[0_0_20px_rgba(248,200,8,0.15)]"
              >
                <div className="w-full sm:w-48 aspect-[16/10] rounded-xl overflow-hidden bg-[#085828]/30 shrink-0">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-3">
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-[#085828]/50 text-[#f8c808] uppercase border border-[#087808]/40">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-gray-400">{project.brand} &bull; {project.year}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#f8c808] uppercase transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2">{project.summary}</p>
                </div>

                <div className="shrink-0 flex items-center gap-2 text-xs font-mono font-bold text-[#f8c808] group-hover:translate-x-1 transition-transform">
                  <span>Inspect</span>
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Case Study Lightbox Modal */}
      <ProjectModal
        project={activeProject}
        profile={profile}
        onClose={() => setActiveProject(null)}
      />

    </section>
  );
}
