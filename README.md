# NEXA DIGITAL - Premium Business Website

A modern, responsive business website for a fictional digital agency built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Premium Dark Theme** - Charcoal/black background with purple accent gradients
- **Fully Responsive** - Mobile-first design optimized for all devices
- **Modern Animations** - Subtle Framer Motion animations for enhanced UX
- **SEO Optimized** - Comprehensive meta tags for all pages
- **Accessible** - ARIA labels, keyboard navigation, focus states
- **Form Validation** - React Hook Form with Zod schemas
- **TypeScript** - Full type safety throughout the project

## 📄 Pages

1. **Home** - Hero, Services, Projects, About, Why Choose Us, CTA
2. **About** - Company story, mission, vision, timeline, core values
3. **Services** - Detailed service offerings with features
4. **Work** - Portfolio with category filtering
5. **Contact** - Working form with validation

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod
- **Deployment Ready:** Vercel, Netlify, or any Node.js host

## 🏁 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 📁 Project Structure

```
nexa-digital/
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page with form
│   ├── services/          # Services page
│   ├── work/              # Portfolio page
│   ├── layout.tsx         # Root layout with nav & footer
│   ├── page.tsx           # Homepage
│   └── globals.css        # Global styles & theme
├── components/
│   ├── layout/            # Navbar & Footer
│   ├── sections/          # Homepage sections
│   └── ui/                # Reusable UI components
├── lib/
│   ├── constants.ts       # Site content & data
│   └── utils.ts           # Utility functions
└── types/
    └── index.ts           # TypeScript types
```

## 🎨 Design System

### Colors
- Background: `#0a0a0a` (charcoal black)
- Surface: `#111111` / `#1a1a1a`
- Accent Purple: `#8b5cf6` to `#7c3aed`
- Text: `#ffffff` / `#a0a0a0`

### Typography
- Font: Inter (Google Fonts)
- Headings: Bold, gradient text effects
- Body: Regular weight, comfortable line height

## ⚙️ Configuration

### Environment Variables

Create `.env.local` file:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For production, update with your actual domain.

### Customization

1. **Content:** Edit `lib/constants.ts` to update services, projects, company info
2. **Styling:** Modify `app/globals.css` for theme colors and design tokens
3. **Components:** All components are in `components/` directory

## 📝 Important Notes

- All portfolio projects shown are **concept designs** for demonstration purposes
- The website clearly labels all demo/fictional content
- Contact form currently simulates submission (add your backend/API)
- No real client testimonials or claims are made

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms

Build the project and deploy the `.next` output:

```bash
npm run build
npm start
```

## 📸 Screenshots

The website features:
- Animated hero section with gradient backgrounds
- Interactive service cards with hover effects
- Filterable portfolio grid
- Responsive navigation with mobile menu
- Working contact form with validation
- Smooth scroll animations throughout

## 📄 License

This is a demonstration project. Feel free to use it as a template for your own projects.

## 🤝 Support

For questions or issues, please open an issue in the repository.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
