'use client';

import React, { useState } from 'react';
import {
  X,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Edit2,
  Download,
  Upload,
  Check,
  User,
  Briefcase,
  Layers,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { Profile, Project, Brand } from '@/lib/types';

interface EditPortfolioModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: Profile;
  projects: Project[];
  brands: Brand[];
  onSave: (newProfile: Profile, newProjects: Project[], newBrands: Brand[]) => void;
  onReset: () => void;
}

export default function EditPortfolioModal({
  isOpen,
  onClose,
  profile,
  projects,
  brands,
  onSave,
  onReset,
}: EditPortfolioModalProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'brands' | 'data'>('profile');

  // Editable local state
  const [editedProfile, setEditedProfile] = useState<Profile>({ ...profile });
  const [editedProjects, setEditedProjects] = useState<Project[]>([...projects]);
  const [editedBrands, setEditedBrands] = useState<Brand[]>([...brands]);

  const [jsonInput, setJsonInput] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleProfileChange = (field: keyof Profile, value: string) => {
    setEditedProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveAll = () => {
    onSave(editedProfile, editedProjects, editedBrands);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 800);
  };

  // Add / Remove Project
  const handleAddProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      title: 'NEW BRAND IDENTITY PROJECT',
      brand: 'CLIENT BRAND',
      category: 'Brand Identity',
      year: new Date().getFullYear().toString(),
      client: 'Client Name',
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
      gallery: [
        'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800'
      ],
      summary: 'Project summary describing the creative design direction.',
      challenge: 'The brand needed a new visual language.',
      approach: 'Leveraged generative AI and custom display typography.',
      deliverables: ['Brand Guidelines', 'Logo Design'],
      tools: ['Photoshop', 'Illustrator'],
      featured: true
    };
    setEditedProjects([newProj, ...editedProjects]);
  };

  const handleDeleteProject = (id: string) => {
    setEditedProjects(editedProjects.filter((p) => p.id !== id));
  };

  const handleProjectChange = (index: number, field: keyof Project, value: any) => {
    const copy = [...editedProjects];
    copy[index] = { ...copy[index], [field]: value };
    setEditedProjects(copy);
  };

  // Add / Remove Brand Logo
  const handleAddBrand = () => {
    const newBrand: Brand = {
      id: `b-${Date.now()}`,
      name: 'NEW BRAND',
      logoText: '⚡ BRAND',
      category: 'Creative Industry',
      accentColor: '#f8c808'
    };
    setEditedBrands([...editedBrands, newBrand]);
  };

  const handleDeleteBrand = (id: string) => {
    setEditedBrands(editedBrands.filter((b) => b.id !== id));
  };

  const handleBrandChange = (index: number, field: keyof Brand, value: string) => {
    const copy = [...editedBrands];
    copy[index] = { ...copy[index], [field]: value };
    setEditedBrands(copy);
  };

  // JSON Export / Import
  const handleExportJSON = () => {
    const data = {
      profile: editedProfile,
      projects: editedProjects,
      brands: editedBrands
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `portfolio-data-${editedProfile.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
  };

  const handleImportJSON = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (parsed.profile && parsed.projects && parsed.brands) {
        setEditedProfile(parsed.profile);
        setEditedProjects(parsed.projects);
        setEditedBrands(parsed.brands);
        alert('Data imported successfully! Click "Save Changes" to apply.');
      } else {
        alert('Invalid JSON structure. Must contain profile, projects, and brands keys.');
      }
    } catch (e) {
      alert('Error parsing JSON string.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl bg-[#080808] border border-[#086838] rounded-2xl shadow-[0_0_50px_rgba(8,104,56,0.3)] overflow-hidden my-auto max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#086838]/40 bg-[#085828]/30">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#f8c808]" />
            <h2 className="text-lg font-black text-white uppercase tracking-wide">
              Customize Portfolio Content & Data
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-[#080808] border border-[#086838] text-gray-300 hover:text-[#f8c808]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 px-6 py-2 border-b border-[#086838]/30 bg-[#080808]">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
              activeTab === 'profile'
                ? 'bg-[#f8c808] text-[#080808]'
                : 'text-gray-400 hover:text-white bg-[#085828]/20'
            }`}
          >
            <User className="w-3.5 h-3.5" /> Profile & Contact
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
              activeTab === 'projects'
                ? 'bg-[#f8c808] text-[#080808]'
                : 'text-gray-400 hover:text-white bg-[#085828]/20'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" /> Projects ({editedProjects.length})
          </button>

          <button
            onClick={() => setActiveTab('brands')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
              activeTab === 'brands'
                ? 'bg-[#f8c808] text-[#080808]'
                : 'text-gray-400 hover:text-white bg-[#085828]/20'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Brand Marquee ({editedBrands.length})
          </button>

          <button
            onClick={() => setActiveTab('data')}
            className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all ${
              activeTab === 'data'
                ? 'bg-[#f8c808] text-[#080808]'
                : 'text-gray-400 hover:text-white bg-[#085828]/20'
            }`}
          >
            <Download className="w-3.5 h-3.5" /> Backup / JSON
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 custom-scrollbar flex-1">
          
          {/* TAB 1: Profile & Contact */}
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editedProfile.name}
                    onChange={(e) => handleProfileChange('name', e.target.value)}
                    className="w-full p-2.5 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase mb-1">Title / Headline</label>
                  <input
                    type="text"
                    value={editedProfile.title}
                    onChange={(e) => handleProfileChange('title', e.target.value)}
                    className="w-full p-2.5 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-1">Tagline</label>
                <input
                  type="text"
                  value={editedProfile.tagline}
                  onChange={(e) => handleProfileChange('tagline', e.target.value)}
                  className="w-full p-2.5 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-1">Bio Description</label>
                <textarea
                  rows={3}
                  value={editedProfile.bio}
                  onChange={(e) => handleProfileChange('bio', e.target.value)}
                  className="w-full p-2.5 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase mb-1">WhatsApp Number (e.g. 2348123456789)</label>
                  <input
                    type="text"
                    value={editedProfile.whatsappNumber}
                    onChange={(e) => handleProfileChange('whatsappNumber', e.target.value)}
                    className="w-full p-2.5 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-gray-400 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                    className="w-full p-2.5 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-gray-400 uppercase mb-1">Avatar Image URL</label>
                <input
                  type="text"
                  value={editedProfile.avatarUrl}
                  onChange={(e) => handleProfileChange('avatarUrl', e.target.value)}
                  className="w-full p-2.5 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Years Experience</label>
                  <input
                    type="text"
                    value={editedProfile.yearsExperience}
                    onChange={(e) => handleProfileChange('yearsExperience', e.target.value)}
                    className="w-full p-2 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Projects Count</label>
                  <input
                    type="text"
                    value={editedProfile.projectsCompleted}
                    onChange={(e) => handleProfileChange('projectsCompleted', e.target.value)}
                    className="w-full p-2 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-gray-400 uppercase mb-1">Brands Count</label>
                  <input
                    type="text"
                    value={editedProfile.happyBrands}
                    onChange={(e) => handleProfileChange('happyBrands', e.target.value)}
                    className="w-full p-2 text-xs font-mono bg-[#085828]/20 border border-[#086838] rounded-lg text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Projects List */}
          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400">Total Projects: {editedProjects.length}</span>
                <button
                  onClick={handleAddProject}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#087808] text-white text-xs font-mono font-bold hover:bg-[#086838]"
                >
                  <Plus className="w-3.5 h-3.5" /> Add New Project
                </button>
              </div>

              <div className="space-y-4">
                {editedProjects.map((proj, idx) => (
                  <div key={proj.id} className="p-4 rounded-xl bg-[#085828]/15 border border-[#086838]/50 space-y-3">
                    <div className="flex items-center justify-between border-b border-[#086838]/30 pb-2">
                      <span className="text-xs font-mono text-[#f8c808] font-bold">Project #{idx + 1}</span>
                      <button
                        onClick={() => handleDeleteProject(proj.id)}
                        className="p-1 rounded bg-red-950/50 text-red-400 hover:text-red-200 text-xs flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400">Project Title</label>
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => handleProjectChange(idx, 'title', e.target.value)}
                          className="w-full p-2 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400">Brand Name</label>
                        <input
                          type="text"
                          value={proj.brand}
                          onChange={(e) => handleProjectChange(idx, 'brand', e.target.value)}
                          className="w-full p-2 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-mono text-gray-400">Category</label>
                        <select
                          value={proj.category}
                          onChange={(e) => handleProjectChange(idx, 'category', e.target.value)}
                          className="w-full p-2 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                        >
                          <option value="Brand Identity">Brand Identity</option>
                          <option value="Poster & Print">Poster & Print</option>
                          <option value="AI & 3D Art">AI & 3D Art</option>
                          <option value="UI/UX & Web">UI/UX & Web</option>
                          <option value="Packaging">Packaging</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono text-gray-400">Thumbnail Image URL</label>
                        <input
                          type="text"
                          value={proj.thumbnail}
                          onChange={(e) => handleProjectChange(idx, 'thumbnail', e.target.value)}
                          className="w-full p-2 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-gray-400">Project Summary</label>
                      <input
                        type="text"
                        value={proj.summary}
                        onChange={(e) => handleProjectChange(idx, 'summary', e.target.value)}
                        className="w-full p-2 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Brands Marquee */}
          {activeTab === 'brands' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-gray-400">Brand Marquee Logos ({editedBrands.length})</span>
                <button
                  onClick={handleAddBrand}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#087808] text-white text-xs font-mono font-bold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Brand Logo
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {editedBrands.map((brand, idx) => (
                  <div key={brand.id} className="p-3 rounded-xl bg-[#085828]/20 border border-[#086838] flex items-center justify-between gap-2">
                    <div className="space-y-1 flex-1">
                      <input
                        type="text"
                        value={brand.name}
                        onChange={(e) => handleBrandChange(idx, 'name', e.target.value)}
                        placeholder="Brand Name"
                        className="w-full p-1.5 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                      />
                      <input
                        type="text"
                        value={brand.logoText}
                        onChange={(e) => handleBrandChange(idx, 'logoText', e.target.value)}
                        placeholder="Logo Icon + Text (e.g. ⚡ AETHER)"
                        className="w-full p-1.5 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                      />
                    </div>

                    <button
                      onClick={() => handleDeleteBrand(brand.id)}
                      className="p-2 text-red-400 hover:text-red-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: Backup / Export JSON */}
          {activeTab === 'data' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#085828]/20 border border-[#086838] space-y-3">
                <h4 className="text-xs font-mono font-bold text-[#f8c808] uppercase">1. Export Portfolio JSON</h4>
                <p className="text-xs text-gray-300">
                  Download a backup file of all your current portfolio configuration, projects, and bio data.
                </p>
                <button
                  onClick={handleExportJSON}
                  className="px-4 py-2 rounded-lg bg-[#086838] hover:bg-[#087808] text-white text-xs font-mono font-bold flex items-center gap-2"
                >
                  <Download className="w-3.5 h-3.5" /> Download Portfolio Backup (.json)
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#085828]/20 border border-[#086838] space-y-3">
                <h4 className="text-xs font-mono font-bold text-[#f8c808] uppercase">2. Import Portfolio JSON</h4>
                <p className="text-xs text-gray-300">Paste raw JSON data below to load a saved setup:</p>
                <textarea
                  rows={4}
                  value={jsonInput}
                  onChange={(e) => setJsonInput(e.target.value)}
                  placeholder='{"profile": {...}, "projects": [...], "brands": [...]}'
                  className="w-full p-2.5 text-xs font-mono bg-[#080808] border border-[#086838] rounded text-white"
                />
                <button
                  onClick={handleImportJSON}
                  className="px-4 py-2 rounded-lg bg-[#f8c808] text-[#080808] text-xs font-mono font-bold flex items-center gap-2"
                >
                  <Upload className="w-3.5 h-3.5" /> Load JSON Data
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 bg-[#085828]/30 border-t border-[#086838]/50 flex items-center justify-between gap-4">
          <button
            onClick={() => {
              if (confirm('Reset portfolio data back to default initial values?')) {
                onReset();
                onClose();
              }
            }}
            className="px-4 py-2 rounded-lg bg-[#080808] border border-[#086838] text-gray-400 hover:text-white text-xs font-mono flex items-center gap-1.5"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset to Defaults
          </button>

          <button
            onClick={handleSaveAll}
            className="px-6 py-2.5 rounded-lg bg-[#f8c808] text-[#080808] font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-[0_0_15px_rgba(248,200,8,0.4)]"
          >
            {saveSuccess ? (
              <>
                <Check className="w-4 h-4 text-[#080808]" /> Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-[#080808]" /> Save Changes
              </>
            )}
          </button>
        </div>

      </div>

    </div>
  );
}
