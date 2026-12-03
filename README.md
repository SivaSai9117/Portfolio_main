# Siva Sai Raju — AI & Data Science Engineer Portfolio

Personal developer portfolio of **Chamarthi Venkata Siva Sai Raju**, an Artificial Intelligence & Data Science student and engineer at Amrita Vishwa Vidyapeetam, Bengaluru, India. Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP, Three.js / React Three Fiber, Framer Motion, and Lenis smooth scrolling.

## Description

An interactive, dark-themed portfolio showcasing work across **Machine Learning**, **Deep Learning & Computer Vision**, **Distributed Big Data Analytics (Apache Spark & Hadoop)**, **Cloud Computing (AWS)**, and **Decentralized & Cryptographic Verification Systems**.

## Features & Sections

- **Loading Screen & Scroll Progress** — Custom preloader, noise grain overlay, and smooth Lenis scrolling (`src/lib/smooth-scroll.tsx`).
- **Staggered Navigation Menu** — Left-aligned animated drawer navigation (`StaggeredMenu`) with section links and social profiles.
- **Hero** — Interactive `TextPressure` display typography, WebGL `GhostCursor` trail, radial spotlight, floating particles, and magnetic CTA buttons (`MagneticButton`).
- **The Philosophy (`Introduction`)** — Scroll-driven expanding viewport frame (`ScrollExpand`) presenting engineering philosophy and objectives.
- **Selected Projects (`Projects`)** — Showcases key engineering and research work:
  - **Web Server Log Analysis** — Log parsing, anomaly detection, and traffic pattern visualization (`Python`, `Pandas`, `NumPy`, `Matplotlib`, `Regex`).
  - **Digital Certificate Verification System** — QR-based decentralized credential validation with SQL backend (`Blockchain`, `SQL`, `JavaScript`, `HTML5`, `CSS3`).
  - **Movie Genre Prediction** — Multi-label CNN poster classification using transfer learning (`TensorFlow`, `Keras`, `OpenCV`, `ResNet50`) trained on 40,000+ movie posters.
  - **Distributed Log Analyzer** — Scalable log processing and anomaly detection with `Apache Spark` and `Hadoop` ([IEEE ICKECS 2026](https://doi.org/10.1109/ICKECS70176.2026.11527568)).
- **Core Capabilities (`Skills`)** — Full-bleed 3D `DriftWall` highlighting skills across Programming, AI & ML, Data Science, Big Data, AWS Cloud, Databases, Web Development, and Developer Tools.
- **Experience (`Experience`)** — Research publication (IEEE ICKECS), academic work at Amrita Vishwa Vidyapeetam, and campus technical leadership.
- **Education & Certifications (`Education`)** — Academic timeline, certifications (AWS Academy, IEEE Research Publication, Deep Learning, Decentralized Verification), and animated achievement counters.
- **Contact (`Contact`)** — Direct contact details, social links, and an interactive inquiry form.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) & [React 19](https://react.dev/)
- **Language:** [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) & custom CSS design tokens (`src/app/globals.css`)
- **Animations & Smooth Scroll:** [GSAP](https://gsap.com/) (`ScrollTrigger`), [Framer Motion](https://www.framer.com/motion/), [Lenis](https://lenis.darkroom.engineering/)
- **3D & Shaders:** [Three.js](https://threejs.org/), `@react-three/fiber`, `@react-three/drei`
- **Typography:** Space Grotesk, Inter, Poppins, and Josefin Sans via `next/font/google`

## Project Structure

```text
├── public/
│   └── images/           # Portfolio visuals, project previews, and backgrounds
├── src/
│   ├── app/
│   │   ├── globals.css   # Design tokens and global styles
│   │   ├── layout.tsx    # Metadata, SEO tags, and Google Fonts setup
│   │   └── page.tsx      # Main portfolio page composition
│   ├── components/       # Section components, interactive cursors, and scroll effects
│   └── lib/              # Animation utilities and Lenis smooth-scroll provider
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Available scripts:**
   - `npm run dev` — Start the Next.js development server
   - `npm run build` — Build the static export into `out/`
   - `npm run start` — Start the production server
   - `npm run lint` — Run ESLint checks

## Deployment (GitHub Pages)

This repository includes static export support (`output: "export"` in `next.config.ts`) and a GitHub Actions workflow (`.github/workflows/deploy.yml`) that builds with `basePath: "/Portfolio_main"` and deploys `./out` on every push to `main`.

To enable hosting on GitHub:
1. Open the repository **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Your site will be published at `https://sivasai9117.github.io/Portfolio_main/`.

## Connect

- **GitHub:** [github.com/SivaSai9117](https://github.com/SivaSai9117)
- **LinkedIn:** [linkedin.com/in/c-venkata-siva-sai-raju](https://www.linkedin.com/in/c-venkata-siva-sai-raju/)
- **Email:** [chamarthivenkyraju@gmail.com](mailto:chamarthivenkyraju@gmail.com)
