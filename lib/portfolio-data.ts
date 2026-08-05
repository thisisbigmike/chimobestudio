import { Profile, Project, Brand, Testimonial } from './types';

export const initialProfile: Profile = {
  name: "DUKE OKEKE",
  title: "Graphic Designer & AI Enthusiast",
  tagline: "Crafting bold visual identities, futuristic AI artwork, and high-conversion brand experiences.",
  bio: "I specialize in turning complex brand narratives into unforgettable visual systems. Bridging traditional graphic design principles with cutting-edge generative AI workflows, I craft high-octane branding, editorial graphics, and immersive digital assets.",
  specialization: "Visual Identity • Generative AI Artistry • Poster Architecture • Packaging & Typography",
  status: "Available for Q3/Q4 Projects & Global Remote Contracts",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800",
  yearsExperience: "6+",
  projectsCompleted: "140+",
  happyBrands: "35+",
  awardsCount: "12",
  location: "Lagos / Remote Worldwide",
  whatsappNumber: "2348123456789", // Default demo WhatsApp number
  email: "hello@iamduke.xyz",
  behanceUrl: "https://behance.net",
  dribbbleUrl: "https://dribbble.com",
  instagramUrl: "https://instagram.com",
  twitterUrl: "https://x.com",
  linkedinUrl: "https://linkedin.com",
};

export const initialProjects: Project[] = [
  {
    id: "proj-1",
    title: "NEO-CYBER: AI Brand Identity & Visual Language",
    brand: "AETHER AI LABS",
    category: "Brand Identity",
    year: "2025",
    client: "Aether AI Inc.",
    thumbnail: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=1200"
    ],
    summary: "Complete rebrand and futuristic visual identity system for an AI-native research studio, integrating generative synthetic art with crisp brutalist typography.",
    challenge: "Aether needed to separate itself from generic corporate AI aesthetics. The goal was to build a visceral, mysterious yet trustworthy visual voice that resonates with developers and creative directors alike.",
    approach: "We crafted a modular brand architecture anchored by custom emerald-accented iconography, procedural grain shaders, and high-contrast display typography. Every asset was created using custom AI workflows combined with vector refinement.",
    deliverables: ["Brand Identity Guide", "Logo Architecture", "Generative Key Visuals", "Social Media Suite", "3D Motion Assets"],
    tools: ["Midjourney v6", "Adobe Illustrator", "Photoshop", "Figma", "Cinema 4D"],
    featured: true
  },
  {
    id: "proj-2",
    title: "HYPER-DRIFT: Editorial Poster Series",
    brand: "DRIFT MAGAZINE",
    category: "Poster & Print",
    year: "2024",
    client: "Drift Cultural Collective",
    thumbnail: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=1200"
    ],
    summary: "A limited-edition series of 12 silk-screened streetwear and art exhibition posters blending liquid typography with high-density halftone textures.",
    challenge: "Capturing the kinetic energy of underground electronic music culture in static print media while maintaining high visual hierarchy and legibility.",
    approach: "Utilized physical distortion techniques—scanning printed text on moving flatbed scanners, then merging them with generative noise maps and vibrant neon-emerald accents.",
    deliverables: ["12 Exhibition Posters", "Physical Exhibition Flyers", "Digital Promo Animations", "Merchandise Prints"],
    tools: ["Photoshop", "Analog Scanner", "InDesign", "Illustrator"],
    featured: true
  },
  {
    id: "proj-3",
    title: "SYNTHETICA: AI Surrealism & Concept Key Visuals",
    brand: "VORTEX STUDIOS",
    category: "AI & 3D Art",
    year: "2025",
    client: "Vortex Entertainment",
    thumbnail: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200"
    ],
    summary: "High-concept promotional artwork for a sci-fi documentary feature, generated through fine-tuned Stable Diffusion models and post-processed in Photoshop.",
    challenge: "Creating cinema-grade visual assets within a tight 2-week turnaround for film festival submissions.",
    approach: "Designed specialized prompt matrices and LoRA pipelines combined with manual digital painting to produce ultra-detailed 8K key art featuring gold and emerald lighting highlights.",
    deliverables: ["Film Key Visual", "IMDb Promo Banners", "Press Kit Visual Assets", "Social Teaser Stills"],
    tools: ["Stable Diffusion", "Midjourney", "Photoshop", "Lightroom"],
    featured: true
  },
  {
    id: "proj-4",
    title: "CHRONO: Luxury Craft Spirits Packaging Design",
    brand: "CHRONO DISTILLERY",
    category: "Packaging",
    year: "2024",
    client: "Chrono Beverage Co.",
    thumbnail: "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1527061011665-3652c757a4d4?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&q=80&w=1200"
    ],
    summary: "Premium label design, metallic foil stamping specs, and custom unboxing box packaging for a boutique 18-year aged dark rum.",
    challenge: "Elevating the brand to target high-end luxury collectors with a tactile gold-foil design on matte dark emerald paper stock.",
    approach: "Created intricate Victorian-meets-modern geometric line work with gold hot-foil embossing and custom debossed glass typography.",
    deliverables: ["Bottle Label Layouts", "Custom Unboxing Box", "3D Product Renders", "POS Display Material"],
    tools: ["Illustrator", "Dimension 3D", "Photoshop"],
    featured: true
  },
  {
    id: "proj-5",
    title: "NEXUS FINTECH: Web Interface & Visual System",
    brand: "NEXUS PAY",
    category: "UI/UX & Web",
    year: "2025",
    client: "Nexus Global Tech",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1200"
    ],
    summary: "High-contrast dark-mode web application interface with dark green and gold status indicators, custom micro-interactions, and visual design system.",
    challenge: "Transforming dense financial analytics into an intuitive, high-status dark mode UI experience that feels fast and precise.",
    approach: "Designed a component-driven atomic library in Figma, incorporating high contrast ratio data visualizations with glowing emerald accents.",
    deliverables: ["Full Web App UI", "Mobile App Screens", "Design System Specs", "Interactive Prototypes"],
    tools: ["Figma", "Tailwind CSS", "After Effects"],
    featured: false
  },
  {
    id: "proj-6",
    title: "KINETIC TYPE: Afro-Futurism Typeface Exhibition",
    brand: "LAGOS DESIGN WEEK",
    category: "Poster & Print",
    year: "2024",
    client: "Lagos Creative Guild",
    thumbnail: "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=1200",
    gallery: [
      "https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1200"
    ],
    summary: "Custom display typography and outdoor billboard campaign celebrating West African geometric patterns combined with modern cybernetics.",
    challenge: "Creating a standout visual campaign across 50+ digital and physical billboards across major city hubs.",
    approach: "Engineered a custom variable font family 'AFRO-GRID' with reactive glyph weights and electric gold-emerald gradient fills.",
    deliverables: ["Custom Font Family", "Billboard Campaigns", "Exhibition Catalog", "Digital Motion Trailers"],
    tools: ["Glyphs", "Illustrator", "After Effects"],
    featured: false
  }
];

export const initialBrands: Brand[] = [
  { id: "b1", name: "AETHER AI", logoText: "⚡ AETHER", category: "AI Technology", accentColor: "#087808" },
  { id: "b2", name: "CHRONO DISTILLERY", logoText: "🥃 CHRONO", category: "Luxury Beverage", accentColor: "#f8c808" },
  { id: "b3", name: "DRIFT MAG", logoText: "🌀 DRIFT", category: "Editorial & Fashion", accentColor: "#086838" },
  { id: "b4", name: "VORTEX STUDIOS", logoText: "🪐 VORTEX", category: "Film & Entertainment", accentColor: "#f8c808" },
  { id: "b5", name: "NEXUS PAY", logoText: "💎 NEXUS", category: "Fintech", accentColor: "#087808" },
  { id: "b6", name: "LAGOS DESIGN WEEK", logoText: "🌍 LDW", category: "Cultural Festival", accentColor: "#f8c808" },
  { id: "b7", name: "SPECTRA SOUNDS", logoText: "🔊 SPECTRA", category: "Music Label", accentColor: "#086828" },
  { id: "b8", name: "HYPERION 3D", logoText: "📐 HYPERION", category: "Architectural AI", accentColor: "#f8c808" },
];

export const initialTestimonials: Testimonial[] = [
  {
    id: "t1",
    quote: "Duke delivered a brand identity that completely redefined how investors see us. His mastery over generative AI visuals combined with pristine typography is unmatched.",
    author: "Marcus Vance",
    role: "CEO & Founder",
    company: "Aether AI Labs",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    id: "t2",
    quote: "Working with Duke on our luxury spirits packaging was effortless. The gold foil and emerald paper details won us two international packaging design awards!",
    author: "Elena Rostova",
    role: "Creative Director",
    company: "Chrono Beverage Co.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
  }
];
