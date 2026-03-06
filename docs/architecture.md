# Architecture Document: Developer Portfolio

## 1. Core Technology Stack
- **Framework:** Next.js (App Router) - Provides robust SSR/SSG capabilities, optimized routing, and SEO benefits.
- **Styling:** Tailwind CSS - Utility-first CSS framework for rapid UI development and implementing the dark, neon-accented aesthetic.

## 2. 3D & Graphics Engine
- **Core Library:** Three.js - For rendering 3D geometries, materials, and lighting.
- **React Adapter:** React Three Fiber (R3F) - Declarative Three.js for React, allowing seamless integration of 3D objects (like the hero geometric shape) into the DOM structure.
- **Helpers:** React Three Drei - Utility components for R3F (e.g., environment setups, orbit controls, text 3D).

## 3. Motion & Animation
- **Scroll Animations:** GSAP (GreenSock Animation Platform) - Used for complex, scroll-triggered animation sequences (e.g., revealing sections, parallax UI layers).
- **Micro-interactions:** Framer Motion - Ideal for declarative hover states, layout transitions, and simple UI element mounting animations (fades, scales).

## 4. Scroll Experience
- **Smooth Scrolling:** Lenis - A lightweight, robust smooth scroll library to create the requested buttery smooth, inertia-based scrolling feel.

## 5. Design & Asset Generation
- **UI/UX Design:** Figma - For laying out the 2D interface, typography, and glassmorphism specs.
- **3D Modeling:** Blender - Used to design, optimize, and export the low-poly 3D models (GLTF/GLB formats) used in the hero section.

## 6. System Design & Component Structure
- `app/`
  - `layout.tsx` (Global Lenis setup, Font loading, global styles)
  - `page.tsx` (Main composition view)
- `components/`
  - `canvas/`
    - `HeroScene.tsx` (R3F Canvas, lighting, particles)
    - `WireframeGlobe.tsx` (The specific 3D model)
  - `ui/`
    - `NeonButton.tsx` (Framer Motion enhanced button)
    - `GlassCard.tsx` (Project showcase container)
    - `Marquee.tsx` (Auto-scrolling tech ticker)
  - `sections/`
    - `HeroSection.tsx`
    - `TechStrip.tsx`
    - `ProjectsSection.tsx`
    - `AboutContact.tsx`

## 7. Performance Considerations
- **3D Asset Optimization:** Draco compression for GLTF models.
- **Lazy Loading:** `next/dynamic` for heavy 3D canvas components so the initial HTML loads instantly.
- **Frame Rate:** Limit R3F rendering on idle, only render on scroll or animation updates where possible.
