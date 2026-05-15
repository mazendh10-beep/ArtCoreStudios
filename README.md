# Art Core Studios

Premium atmospheric portfolio website for **Art Core Studios**, an indie game development studio focused on immersive gameplay systems, stylized art direction, and experimental interactive worlds.

The site is built as a responsive React web experience with a cinematic dark-mode presentation, animated game showcases, project detail modals, ambient motion, and a contemporary digital art gallery feel.

## Repository Description

Premium atmospheric React portfolio for Art Core Studios, built with Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Live Experience

This project is designed as a single-page web portfolio with smooth section navigation:

- Hero section with animated ambient lighting, particles, reveal text, and magnetic calls to action
- About Studio section with asymmetric art-gallery composition
- Featured Games showcase for KNIFEMARE, PHY6, and HARVEST SEASON
- Interactive project detail modal with features, tech stack, gameplay pillars, media placeholders, and status indicators
- Development Philosophy section with large artistic typography
- Horizontal gallery strip with cinematic hover transitions
- Contact section with glassmorphism form styling and social links
- Minimal footer with navigation links

## Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- CSS animations and responsive layout utilities

This is a **React web project**, not a React Native project. It is optimized for desktop, tablet, and mobile browsers.

## Design Direction

The visual language combines:

- Minimalist contemporary art gallery spacing
- Cinematic indie game showcase composition
- Premium dark-mode UI
- Subtle horror, sci-fi, and farming atmosphere shifts per game section
- Soft gradients, matte blacks, charcoal surfaces, muted crimson accents, and desaturated blue-green highlights

The interface avoids a generic template feel by using custom animated artwork panels, ambient background systems, a custom cursor on pointer devices, cinematic reveal motion, and restrained glass effects.

## Featured Games

### KNIFEMARE

A knife-based psychological horror game with a dark, brutal, tense visual direction.

Core mood:

- Black and muted crimson palette
- Distorted overlays
- Scanline movement
- Close-quarter combat tension
- Glitch-inspired hover atmosphere

### PHY6

A VR physics powers simulation game built around scientific experimentation and immersive interaction.

Core mood:

- Cool blue lighting
- Holographic UI accents
- Floating simulation particles
- Scientific grid and orbit visuals
- Experimental VR systems presentation

### HARVEST SEASON

A 2D top-down farming game focused on seasonal rhythm, cozy systems, and peaceful worldbuilding.

Core mood:

- Warm earthy palette
- Soft sunlight
- Wind and crop-row motion
- Painterly seasonal feeling
- Calm farming-life atmosphere

## Project Structure

```text
.
|-- index.html
|-- package.json
|-- postcss.config.js
|-- tailwind.config.js
|-- vite.config.js
|-- src
|   |-- App.jsx
|   |-- main.jsx
|   |-- data
|   |   `-- games.js
|   |-- components
|   |   |-- AmbientBackground.jsx
|   |   |-- CustomCursor.jsx
|   |   |-- Footer.jsx
|   |   |-- GameArtwork.jsx
|   |   |-- GameDetailModal.jsx
|   |   |-- Hero.jsx
|   |   |-- MagneticButton.jsx
|   |   |-- Navbar.jsx
|   |   |-- PageLoader.jsx
|   |   |-- Reveal.jsx
|   |   |-- ScrollProgress.jsx
|   |   `-- Section.jsx
|   |-- sections
|   |   |-- About.jsx
|   |   |-- Contact.jsx
|   |   |-- FeaturedGames.jsx
|   |   |-- Gallery.jsx
|   |   `-- Philosophy.jsx
|   `-- styles
|       `-- index.css
```

## Getting Started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server. |
| `npm run build` | Builds the production-ready site into `dist`. |
| `npm run preview` | Serves the production build locally for review. |

## Customization Notes

Most content for the game sections lives in:

```text
src/data/games.js
```

Update this file to change:

- Game titles
- Descriptions
- Genres and mood text
- Platform tags
- Feature lists
- Tech stacks
- Gameplay pillars
- Development status

The major site sections are split into reusable files under:

```text
src/sections
```

Shared UI building blocks live under:

```text
src/components
```

Global styling, custom animation layers, game artwork effects, form styles, gallery visuals, and responsive polish are defined in:

```text
src/styles/index.css
```

## Deployment

The project can be deployed to any static hosting provider that supports Vite builds, including:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

General build settings:

```text
Build command: npm run build
Output directory: dist
```

## Accessibility and Responsiveness

The layout is responsive across desktop, tablet, and mobile breakpoints. Motion-heavy elements include support for reduced-motion preferences through CSS media queries, and the custom cursor is disabled on coarse pointer and touch devices.

## Status

Initial portfolio implementation is complete and ready for content refinement, real media replacement, production deployment, and optional custom domain setup.
