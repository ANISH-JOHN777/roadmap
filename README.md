# 🚀 My 3-Month Career Roadmap

A **premium, ultra-smooth, highly animated** personal roadmap website showcasing a 3-month career plan (January–March 2026). Built with world-class animations inspired by Apple, Stripe, Linear, and Vercel.

![Roadmap Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16.1.4-black?style=for-the-badge&logo=next.js)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Latest-ff69b4?style=for-the-badge)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Latest-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎨 Premium Design
- **Dark theme** with neon gradient accents (purple, blue, cyan)
- **Glassmorphism** effects with soft glows
- **Modern typography** (Inter & Space Grotesk)
- **Responsive design** for all devices

### ⚡ Beast Mode Animations
- ✅ Smooth scroll-based animations
- ✅ Timeline reveals using Framer Motion
- ✅ Cards slide in with blur + fade effects
- ✅ Progress bars that animate on scroll
- ✅ Hover effects with magnetic movement
- ✅ Floating particles & gradient orbs in background
- ✅ Cinematic section transitions
- ✅ Animated counters with spring physics
- ✅ Ripple effects on buttons
- ✅ Word-by-word quote animations

### 📋 Roadmap Content

#### **January 2026** ✅
- Solve 30 LeetCode problems
- Complete AWS Cloud Practitioner / AV-10 certification
- Finish internship
- Finish 2 freelancing projects
- Participate in 2 hackathons
  - Hackathon 1: First round participated 🎯
  - Hackathon 2 (Odoo): First round cleared ✅

#### **February 2026** 🔥
- Complete AV-10 certification
- Solve 30 LeetCode problems
- Finish cohort project
- Finish 2 freelancing projects for startup
- Participate in 2 hackathons
  - Odoo Hackathon: Final round (Feb 7–8) 🔥

#### **March 2026** 🏆
- Complete AV-10 certification
- Solve 30 LeetCode problems
- Publish paper on cohort project
- Finish 2 freelancing projects for startup
- Participate in 2 hackathons
  - **Goal: Need to get selected / win** 🏆

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript
- **Font:** Google Fonts (Inter, Space Grotesk)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd roadmap
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
roadmap/
├── app/
│   ├── globals.css          # Global styles & animations
│   ├── layout.tsx            # Root layout with metadata
│   └── page.tsx              # Main page component
├── components/
│   ├── Hero.tsx              # Hero section with animated title
│   ├── Timeline.tsx          # Animated timeline with roadmap
│   ├── Progress.tsx          # Progress metrics with counters
│   ├── Motivation.tsx        # Motivational quote section
│   └── CTA.tsx               # Call-to-action section
├── public/                   # Static assets
├── tailwind.config.ts        # Tailwind configuration
├── package.json              # Dependencies
└── README.md                 # This file
```

## 🎯 Key Components

### Hero Section
- Animated gradient text
- Floating background orbs
- Smooth scroll indicator

### Timeline Section
- Vertical timeline with month cards
- Glassmorphism cards with hover effects
- Animated checkmarks for completed tasks
- Hackathon milestone badges
- Scroll-triggered reveal animations

### Progress Section
- Animated counters using Framer Motion springs
- Progress bars that fill on scroll
- Stat cards with gradient backgrounds
- Overall roadmap progress tracker

### Motivation Section
- Word-by-word animated quote reveal
- Floating particles background
- Rotating decorative elements
- Supporting stats cards

### CTA Section
- Animated button with ripple effects
- Pulsing glow effects
- Gradient animation
- Mission mindset cards

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color palette:
```typescript
colors: {
  neon: {
    purple: '#a855f7',
    blue: '#3b82f6',
    cyan: '#06b6d4',
  }
}
```

### Animations
Modify animation durations in `app/globals.css`:
```css
.float {
  animation: float 6s ease-in-out infinite;
}
```

### Content
Update roadmap data in `components/Timeline.tsx`:
```typescript
const roadmapData = [
  {
    month: 'January',
    goals: [...],
    hackathons: [...]
  }
]
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1440px+)

## ⚡ Performance

- **Optimized animations** using Framer Motion's hardware acceleration
- **Lazy loading** for smooth scrolling
- **Minimal bundle size** with tree-shaking
- **Fast page loads** with Next.js optimization

## 🎭 Animation Details

### Scroll-Based Animations
- Uses Framer Motion's `useInView` hook
- Triggers animations when elements enter viewport
- Staggered delays for cascading effects

### Counter Animations
- Spring physics for natural motion
- Smooth easing curves
- Viewport-triggered activation

### Hover Effects
- Scale transformations
- Glow effects
- Magnetic movement
- Color transitions

## 🌟 Inspiration

This website draws inspiration from:
- **Apple** - Smooth, cinematic animations
- **Stripe** - Clean, professional design
- **Linear** - Modern, fast interactions
- **Vercel** - Premium dark theme aesthetics

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own roadmap!

## 📧 Contact

Built with 🔥 by **Anish John**

---

**"Consistency beats talent when talent doesn't stay consistent."**

*January - March 2026 • The Journey to Excellence*
