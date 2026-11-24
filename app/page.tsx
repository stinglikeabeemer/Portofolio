"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SplashScreen } from "@/components/SplashScreen";
import { HeroSection } from "@/components/HeroSection";
import { AboutSkillsSection } from "@/components/AboutSkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { BackToTop } from "@/components/BackToTop";
import { CyberBackground } from "@/components/CyberBackground";
import { MascotStage, NightCrewLineup } from "@/components/MascotStage";
import { SectionDecor } from "@/components/Decor";

export default function HomePage() {
  const [splashFinished, setSplashFinished] = useState(false);

  return (
    <>
      {/* Splash Screen with Jump-in "Hallo!" and Curtain Exit Animation */}
      <SplashScreen onFinish={() => setSplashFinished(true)} />

      {/* Main Content with Entrance Transition */}
      <motion.main
        initial={false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative overflow-hidden"
      >
        {/* Full-bleed Hero: dark back room + hanging ID-card lanyard */}
        <HeroSection />

        {/* Post-Hero Container with Living Architecture Graph Background Effect */}
        <div className="relative">
          {/* Cybernetic Node Graph & Technical Matrix Background (Starts AFTER Julian) */}
          <CyberBackground />

          {/* Combined About & Skills Section (py-20) */}
          <div className="relative">
            <SectionDecor variant="about" />
            <AboutSkillsSection />
          </div>

          {/* Featured Projects Section (py-20) */}
          <div className="relative">
            <SectionDecor variant="projects" />
            <ProjectsSection />
          </div>

          {/* Organizational Experience & Achievements Timeline Section (py-20) */}
          <div className="relative">
            <SectionDecor variant="experience" />
            <ExperienceSection />
          </div>

          {/* Contact Hub Section (py-20) */}
          <div className="relative">
            <SectionDecor variant="contact" />
            <ContactSection />
          </div>

          {/* Finale: the whole night crew rises as you reach the bottom */}
          <NightCrewLineup />
        </div>

        {/* One crew member peeks up from the screen edge per section */}
        <MascotStage />

        {/* Floating Back to Top Button */}
        <BackToTop />
      </motion.main>
    </>
  );
}
