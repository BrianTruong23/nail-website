# Luxe Nails & Spa - Website

A modern, elegant nail salon website built with Next.js, TypeScript, and Tailwind CSS.

## Phase 1 - Marketing Pages ✅

This phase includes:
- **Home Page** (`/`) - Hero section with salon introduction
- **Services Page** (`/services`) - Comprehensive list of nail services with prices
- **About Page** (`/about`) - Salon story, values, and team profiles
- **Contact Page** (`/contact`) - Contact form and business information

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Google Fonts** - Playfair Display (serif) & Inter (sans-serif)

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Verify Each Page

Navigate to the following pages to verify they're working:

- **Home:** [http://localhost:3000](http://localhost:3000)
- **Services:** [http://localhost:3000/services](http://localhost:3000/services)
- **About:** [http://localhost:3000/about](http://localhost:3000/about)
- **Contact:** [http://localhost:3000/contact](http://localhost:3000/contact)

## Project Structure

```
nail-website/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with Header & Footer
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles & Tailwind
│   │   ├── services/
│   │   │   └── page.tsx        # Services page
│   │   ├── about/
│   │   │   └── page.tsx        # About page
│   │   └── contact/
│   │       └── page.tsx        # Contact page
│   └── components/
│       ├── Header.tsx          # Header with navigation
│       └── Footer.tsx          # Footer with contact info
├── public/                     # Static assets
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
├── next.config.mjs            # Next.js configuration
└── package.json               # Dependencies

```

## Design Features

### Color Palette
- **Primary (Pink):** Soft, elegant pink tones for main brand color
- **Secondary (Neutral):** Warm beige/tan for subtle accents
- **Accent (Orange):** Warm coral/orange for CTAs and highlights

### Typography
- **Headings:** Playfair Display (serif) for elegance
- **Body:** Inter (sans-serif) for readability

### Components
- Responsive navigation with mobile menu
- Custom button styles (`btn-primary`, `btn-secondary`)
- Reusable utility classes for consistent spacing
- Smooth hover transitions and shadows

## What's Working

✅ All 4 pages are functional  
✅ Responsive design (mobile, tablet, desktop)  
✅ Navigation with active mobile menu  
✅ Contact form UI (no backend yet)  
✅ Modern, salon-appropriate design  
✅ SEO-friendly metadata  

## What's NOT Included Yet

❌ Supabase database integration  
❌ Online booking system  
❌ PayPal payment integration  
❌ Form submission backend  

These features will be added in future phases.

## Build for Production

```bash
npm run build
npm start
```

## Next Steps

Wait for instructions for **Phase 2**, which will likely include:
- Supabase setup and database schema
- User authentication
- Booking system foundation
