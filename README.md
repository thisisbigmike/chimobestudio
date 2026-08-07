# Chimobe Studio — Graphic Designer & AI Visual Artistry Portfolio

A high-octane, modern portfolio web application built for graphic designers, visual architects, and generative AI artists. **Chimobe Studio** combines bold visual identity showcases, detailed project case studies, interactive real-time content customization, and direct client inquiry integration.

---

## ✨ Features

- 🎨 **Visual Identity & Case Studies**: Showcase brand identity, poster architecture, packaging design, UI/UX interfaces, and generative AI visual art with rich modal breakdowns.
- ⚡ **Interactive Portfolio Customizer**: Live client-side editor allowing real-time modification of profile details, project showcases, and client brand lists with `localStorage` persistence and instant reset option.
- 💬 **WhatsApp Direct Inquiry**: Integrated WhatsApp action trigger with pre-formulated client inquiry messages for fast conversion.
- 🌌 **High-Octane Dark Aesthetic**: Engineered with sleek dark surfaces (`#080808`), vibrant emerald and gold accents, dynamic brand marquees, smooth motion transitions, and glassmorphism.
- 📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile viewing with clean typography and adaptive layout structures.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI & Logic**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/), `tw-animate-css`
- **Animations**: [Motion](https://motion.dev/) (Framer Motion)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI Integration**: [@google/genai](https://www.npmjs.com/package/@google/genai)

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18.x or higher)
- **npm** or **yarn** / **pnpm**

### Installation

1. **Clone the repository:**
   ```bash
   git clone git@github.com:thisisbigmike/chimobestudio.git
   cd chimobestudio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Copy the example environment file or create a `.env.local` file in the root directory:
   ```bash
   cp .env.example .env.local
   ```
   Add your Google Gemini API key (optional for AI features):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 📁 Project Structure

```
├── app/
│   ├── globals.css        # Global CSS & Tailwind styling setup
│   ├── layout.tsx         # Root layout configuration & metadata
│   └── page.tsx           # Main homepage layout & portfolio state manager
├── components/
│   ├── Navbar.tsx         # Top navigation bar & editor trigger
│   ├── HeroSection.tsx    # Hero intro section with stats & profile details
│   ├── ProjectsSection.tsx# Interactive project grid & category filter
│   ├── ProjectModal.tsx   # Detailed project case study breakdown modal
│   ├── BrandsMarquee.tsx  # Dynamic infinite brand client ticker
│   ├── ContactSection.tsx # Contact section with WhatsApp inquiry integration
│   ├── EditPortfolioModal.tsx # Live portfolio content editor drawer
│   └── Footer.tsx         # Footer with social links & copyright
├── lib/
│   ├── portfolio-data.ts  # Default profile, project, and brand datasets
│   └── types.ts           # TypeScript interfaces & types
└── public/                # Static assets & images
```

---

## 📜 License

This project is open-source under the [MIT License](LICENSE).
