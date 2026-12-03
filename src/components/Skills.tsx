"use client";

import { useMemo } from "react";
import SectionHeading from "./SectionHeading";
import DriftWall, { DriftWallItem } from "./DriftWall";
import { assetPath } from "@/lib/asset-path";

interface Skill {
  name: string;
  icon: string;
  category: string;
}

const SKILLS: Skill[] = [
  // Programming Languages
  { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB", category: "Programming" },
  { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/ED8B00", category: "Programming" },
  { name: "SQL", icon: "https://cdn.simpleicons.org/mysql/4479A1", category: "Programming" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript/F7DF1E", category: "Programming" },
  // AI, Deep Learning & Vision
  { name: "TensorFlow", icon: "https://cdn.simpleicons.org/tensorflow/FF6F00", category: "AI & ML" },
  { name: "Keras", icon: "https://cdn.simpleicons.org/keras/D00000", category: "AI & ML" },
  { name: "OpenCV", icon: "https://cdn.simpleicons.org/opencv/5C3EE8", category: "AI & ML" },
  { name: "Scikit-Learn", icon: "https://cdn.simpleicons.org/scikitlearn/F7931E", category: "AI & ML" },
  { name: "Pandas", icon: "https://cdn.simpleicons.org/pandas/150458", category: "Data Science" },
  { name: "NumPy", icon: "https://cdn.simpleicons.org/numpy/013243", category: "Data Science" },
  { name: "Matplotlib", icon: "https://cdn.simpleicons.org/python/3776AB", category: "Data Science" },
  // Big Data & Cloud
  { name: "Apache Spark", icon: "https://cdn.simpleicons.org/apachespark/E25A1C", category: "Big Data" },
  { name: "Apache Hadoop", icon: "https://cdn.simpleicons.org/apachehadoop/66CCFF", category: "Big Data" },
  { name: "AWS", icon: "https://cdn.simpleicons.org/amazonwebservices/232F3E", category: "Cloud" },
  // Databases & Web
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1", category: "Databases" },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/4479A1", category: "Databases" },
  { name: "Flask", icon: "https://cdn.simpleicons.org/flask/ffffff", category: "Web Development" },
  { name: "REST APIs", icon: "https://cdn.simpleicons.org/fastapi/009688", category: "Web Development" },
  { name: "HTML5", icon: "https://cdn.simpleicons.org/html5/E34F26", category: "Web Development" },
  { name: "CSS3", icon: "https://cdn.simpleicons.org/css/1572B6", category: "Web Development" },
  // Tools
  { name: "Git", icon: "https://cdn.simpleicons.org/git/F05032", category: "Tools" },
  { name: "GitHub", icon: "https://cdn.simpleicons.org/github/ffffff", category: "Tools" },
  { name: "Jupyter", icon: "https://cdn.simpleicons.org/jupyter/F37626", category: "Tools" },
  { name: "VS Code", icon: "https://cdn.simpleicons.org/visualstudiocode/007ACC", category: "Tools" },
];

export default function Skills() {
  const driftWallItems: DriftWallItem[] = useMemo(() => {
    return SKILLS.map((skill) => ({
      image: assetPath("/images/skill-tile-bg.png"),
      title: skill.name,
      icon: skill.icon,
    }));
  }, []);

  return (
    <section id="skills" className="relative py-24 md:py-36 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-iron to-transparent"
        aria-hidden="true"
      />

      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Stack &amp; Tools"
          title="Core Capabilities"
          subtitle="Specialized stack across Artificial Intelligence, Deep Learning, Big Data Analytics, Cloud, and Software Engineering."
          align="center"
        />

        {/* DriftWall 3D animated skills container - full screen full bleed */}
        <div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen h-screen overflow-hidden -translate-x-12 sm:-translate-x-16">
          <DriftWall
            items={driftWallItems}
            columns={6}
            tileWidth={210}
            tileHeight={138}
            gap={20}
            tilt={14}
            turn={-16}
            perspective={1000}
            depth={100}
            speed={40}
            direction="up"
            variance={0.4}
            parallax={0.6}
            lift={65}
            fade={0.4}
            dim={0.6}
            overlayColor="#050505"
          />
        </div>
      </div>
    </section>
  );
}
