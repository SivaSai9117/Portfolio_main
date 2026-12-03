"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SectionHeading from "./SectionHeading";

gsap.registerPlugin(ScrollTrigger);

const STATS = [
  { value: 40, suffix: "k+", label: "Images Classified" },
  { value: 95, suffix: "%", label: "Higher Secondary" },
  { value: 10, suffix: "/10", label: "High School GPA" },
  { value: 1, suffix: " Paper", label: "IEEE Published" },
];

const JOURNEY = [
  {
    year: "2020 — 2021",
    title: "Foundational Academic Excellence",
    description:
      "Graduated from Sri Chaitanya High School with a perfect 10.0/10 GPA, developing strong analytical and quantitative foundations.",
  },
  {
    year: "2021 — 2023",
    title: "Higher Secondary Education",
    description:
      "Secured 95.1% at Sri Chaitanya Junior College, focusing on mathematics and computer science fundamentals.",
  },
  {
    year: "2023",
    title: "AI & Data Science at Amrita",
    description:
      "Began B.Tech in Artificial Intelligence & Data Science at Amrita Vishwa Vidyapeetam, immersing into algorithms, data structures, and Python.",
  },
  {
    year: "2024 — 2025",
    title: "Deep Learning & Cloud Systems",
    description:
      "Earned AWS Academy Cloud Certification. Built computer vision models over 40,000 images and created decentralized QR validation systems.",
  },
  {
    year: "2025 — 2026",
    title: "IEEE Research Publication",
    description:
      "Published IEEE paper on distributed web server log processing using Apache Spark and Hadoop (DOI: 10.1109/ICKECS70176.2026.11527568).",
  },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Stats counter animation
      if (statsRef.current) {
        const statEls = statsRef.current.querySelectorAll(".stat-value");
        statEls.forEach((el) => {
          const endValue = parseInt(el.getAttribute("data-value") || "0");
          const suffix = el.getAttribute("data-suffix") || "";
          const obj = { value: 0 };

          gsap.to(obj, {
            value: endValue,
            duration: 2,
            ease: "power2.out",
            onUpdate: () => {
              el.textContent = `${Math.round(obj.value)}${suffix}`;
            },
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          });
        });
      }

      // Stats cards reveal
      if (statsRef.current) {
        const cards = statsRef.current.querySelectorAll(".stat-card");
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Timeline line draw
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: timelineRef.current,
              start: "top 70%",
              end: "bottom 30%",
              scrub: 1,
            },
          }
        );
      }

      // Timeline items reveal
      if (timelineRef.current) {
        const items = timelineRef.current.querySelectorAll(".timeline-item");
        items.forEach((item, i) => {
          gsap.fromTo(
            item,
            { x: i % 2 === 0 ? -50 : 50, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 1,
              ease: "expo.out",
              scrollTrigger: {
                trigger: item,
                start: "top 85%",
                toggleActions: "play none none none",
              },
            }
          );
        });
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="relative py-32 md:py-48">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="From Curiosity to Craft"
          subtitle="A developer who treats code as a creative medium and every project as an opportunity to build something extraordinary."
        />

        {/* Stats grid */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-24 md:mb-32">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="stat-card glass-card p-6 md:p-8 text-center group"
            >
              <span
                className="stat-value block text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2"
                data-value={stat.value}
                data-suffix={stat.suffix}
                style={{ fontFamily: "var(--font-display)" }}
              >
                0{stat.suffix}
              </span>
              <span className="text-xs md:text-sm text-ash tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Journey Timeline */}
        <div className="mb-8">
          <span
            className="text-ember text-xs font-medium tracking-[0.3em] uppercase block mb-12"
            style={{ fontFamily: "var(--font-display)" }}
          >
            The Journey
          </span>
        </div>

        <div ref={timelineRef} className="relative">
          {/* Animated line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-iron">
            <div
              ref={lineRef}
              className="absolute inset-0 bg-ember origin-top"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          {/* Timeline items */}
          <div className="space-y-12 md:space-y-16">
            {JOURNEY.map((item, i) => (
              <div
                key={item.year}
                className={`timeline-item relative flex items-start gap-8 ${
                  i % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                } pl-12 md:pl-0`}
              >
                {/* Content */}
                <div className={`md:w-[calc(50%-30px)] ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  <div className="glass-card p-6 md:p-8">
                    <span
                      className="text-ember text-sm font-bold"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.year}
                    </span>
                    <h3
                      className="text-xl md:text-2xl font-bold text-white mt-2 mb-3"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-ash leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 top-8 -translate-x-1/2 w-3 h-3 rounded-full bg-ember border-2 border-void z-10" />

                {/* Spacer for other side */}
                <div className="hidden md:block md:w-[calc(50%-30px)]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
