## Dheeraj Panday – Ultra-modern 3D Portfolio

An ultra-modern, cyber-neon, 3D portfolio for **Java Developer / DSA Specialist / Modern Web Engineer – Dheeraj Panday**.

Built with **Next.js App Router, React, Tailwind CSS, shadcn-style UI, Framer Motion, and React-Three-Fiber (Three.js)**. Fully responsive and ready for Vercel.

### 1. Tech Stack

- **Next.js** (App Router, TypeScript)
- **React 18**
- **Tailwind CSS** + `tailwindcss-animate`
- **shadcn-style UI primitives** (`Button`, `Card`)
- **Framer Motion** for page/scroll/hover animations
- **Three.js / @react-three/fiber / @react-three/drei** for the 3D hero orb

### 2. Getting Started (Local Development)

```bash
# 1. Install dependencies
npm install

# 2. Run dev server
npm run dev

# 3. Open in browser
# Visit: http://localhost:3000
```

### 3. Project Structure (Key Files)

- `app/layout.tsx` – Root layout, dark neon background, global shell
- `app/page.tsx` – Main landing page composing all sections
- `app/globals.css` – Tailwind setup + glassmorphism, neon, and utility styles
- `components/navbar.tsx` – Sticky glass navbar
- `components/hero.tsx` – Hero section with 3D orb, headline, CTAs
- `components/about.tsx` – About section focused on Java, OOP, DSA
- `components/skills.tsx` – Animated skills grid with icons/emojis
- `components/projects.tsx` – Project cards (Student/Restaurant/Cab systems)
- `components/contact.tsx` – Contact CTA + footer
- `components/three/SceneCanvas.tsx` – React-Three-Fiber 3D orb with OrbitControls
- `components/ui/button.tsx` & `components/ui/card.tsx` – shadcn-style UI primitives
- `tailwind.config.ts` – Theme, colors, animations, glassmorphism tokens

### 4. Vercel Deployment

1. Push this project to a Git repository (GitHub/GitLab/Bitbucket).
2. Go to Vercel and create a **New Project**.
3. Import the repository and let Vercel auto-detect **Next.js**.
4. Use the default build settings:
   - Build command: `npm run build`
   - Output: `.next`
5. Deploy – your portfolio will be live on a Vercel URL.

### 5. Customization

- Update hero text, About content, and Skills in:
  - `components/hero.tsx`
  - `components/about.tsx`
  - `components/skills.tsx`
- Update project list in `components/projects.tsx`.
- Update contact details (email, GitHub, LinkedIn) in `components/contact.tsx`.
- Replace `/Dheeraj_Panday_Resume.pdf` with your real resume path or upload the file to `public/`.

### 6. Notes

- The 3D scene is intentionally lightweight: single glowing orb + wireframe shell with soft OrbitControls.
- All sections use **Framer Motion** for scroll-triggered and hover animations tuned for 2026-like, premium-feel interaction.

