"use client";

import { useState } from "react";
import { assetPath } from "@/lib/asset-path";

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  image: string;
  color: string;
  glowColor: string;
  githubUrl?: string;
  liveUrl?: string;
}

const PROJECTS: Project[] = [
  {
    id: "log-analysis",
    title: "Web Server Log Analysis",
    category: "Data Analytics & Insights",
    description:
      "Analyzed web server log files to uncover user behavior and traffic patterns. Extracted IP addresses, status codes, and timestamps, detecting anomalies and error trends with rich visualizations.",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Regex"],
    color: "#FC6B2F",
    glowColor: "rgba(252, 107, 47, 0.35)",
    image: assetPath("/images/project-flux.png"),
  },
  {
    id: "certificate-verification",
    title: "Digital Certificate Verification System",
    category: "Decentralized & Cryptographic Security",
    description:
      "Built a secure decentralized certificate verification platform using QR codes with an integrated SQL backend for cryptographic checks and tamper-proof credential validation.",
    tags: ["Blockchain", "SQL", "JavaScript", "HTML5", "CSS3"],
    color: "#6366F1",
    glowColor: "rgba(99, 102, 241, 0.35)",
    image: assetPath("/images/project-nexus.png"),
  },
  {
    id: "movie-genre",
    title: "Movie Genre Prediction",
    category: "Deep Learning & Computer Vision",
    description:
      "Engineered a multi-label image classification system using CNN architectures and transfer learning (MobileNetV2, ResNet50, DenseNet121) trained on 40,000+ movie posters.",
    tags: ["TensorFlow", "Keras", "OpenCV", "Python", "ResNet50"],
    color: "#10B981",
    glowColor: "rgba(16, 185, 129, 0.35)",
    image: assetPath("/images/project-zenith.png"),
  },
  {
    id: "spark-hadoop-analyzer",
    title: "Distributed Log Analyzer",
    category: "Big Data & IEEE Publication",
    description:
      "Distributed web log processing, traffic analytics, and anomaly detection architecture utilizing Apache Spark and Hadoop. Published in IEEE ICKECS proceedings.",
    tags: ["Apache Spark", "Hadoop", "Big Data", "Python", "IEEE"],
    color: "#D4A373",
    glowColor: "rgba(212, 163, 115, 0.35)",
    image: assetPath("/images/mocha-miso.png"),
    liveUrl: "https://doi.org/10.1109/ICKECS70176.2026.11527568",
  },
];

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="projects"
      className="relative pt-32 pb-24 md:pt-48 md:pb-36 overflow-hidden"
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      {/* Divider */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-iron to-transparent"
        aria-hidden="true"
      />

      {/* Dynamic ambient background glow */}
      <div
        className="absolute top-1/3 -left-48 w-96 h-96 rounded-full opacity-25 pointer-events-none blur-[140px] transition-all duration-700"
        style={{
          backgroundColor:
            hoveredIndex !== null
              ? PROJECTS[hoveredIndex]?.color || "var(--ember)"
              : "var(--ember)",
        }}
      />

      <div className="section-container relative z-10">
        {/* Minimal Section Header */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-8 h-[2px] bg-ember inline-block rounded-full" />
            <span className="text-ember text-xs font-bold tracking-[0.25em] uppercase">
              Featured Work
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
            Selected Projects
          </h2>
          <p className="mt-4 text-base md:text-lg text-ash max-w-xl leading-relaxed font-normal">
            Key software solutions spanning artificial intelligence, big data analytics, and secure decentralized systems.
          </p>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative rounded-2xl overflow-hidden border border-white/10 group hover:border-white/30 transition-all duration-500 shadow-2xl bg-obsidian flex flex-col justify-end min-h-[380px] md:min-h-[420px]"
            >
              {/* Background image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out opacity-40 group-hover:opacity-50"
              />

              {/* Gradient scrim */}
              <div
                className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"
                aria-hidden="true"
              />

              {/* Glowing gradient hover overlay */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${project.glowColor} 0%, transparent 75%)`,
                }}
              />

              {/* Top Bar: Category Pill & Link */}
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between z-10">
                <span className="text-[11px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white backdrop-blur-md">
                  {project.category}
                </span>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-black/80 backdrop-blur-md p-2.5 rounded-full text-white border border-white/15 hover:border-ember transition-colors shadow-lg"
                    title="View Publication / Link"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>

              {/* Bottom Card Content */}
              <div className="relative z-10 p-6 md:p-8">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2.5 group-hover:text-ember transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs md:text-sm text-ash leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-silver"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
