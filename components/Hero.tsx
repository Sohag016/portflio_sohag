"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight, Linkedin, Github, Twitter } from "lucide-react";
import TypingText from "./TypingText";
import { personalInfo } from "@/data/portfolio";
import { smoothScrollTo } from "@/lib/scroll";

export default function Hero() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    smoothScrollTo(href, 75, 650);
  };

  const badges = personalInfo.heroBadges ?? [];

  return (
    <section
      id="home"
      className="hero-reference-bg relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden text-white scroll-mt-24"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        event.currentTarget.style.setProperty("--hero-mx", `${x}px`);
        event.currentTarget.style.setProperty("--hero-my", `${y}px`);
      }}
      onMouseLeave={(event) => {
        event.currentTarget.style.setProperty("--hero-mx", "0px");
        event.currentTarget.style.setProperty("--hero-my", "0px");
      }}
    >
      <div className="hero-reference-grid absolute inset-0 z-0 pointer-events-none" />
      <div className="hero-reference-dust absolute inset-0 z-[1] pointer-events-none" />
      <div className="hero-reference-particles absolute inset-0 z-[1] overflow-hidden pointer-events-none" aria-hidden="true">
        <span className="hero-particle hero-particle-1" />
        <span className="hero-particle hero-particle-2" />
        <span className="hero-particle hero-particle-3" />
        <span className="hero-particle hero-particle-4" />
        <span className="hero-particle hero-particle-5" />
        <span className="hero-particle hero-particle-6" />
        <span className="hero-particle hero-particle-7" />
        <span className="hero-particle hero-particle-8" />
        <span className="hero-particle hero-particle-9" />
        <span className="hero-particle hero-particle-10" />
      </div>
      <svg
        className="hero-reference-network absolute inset-0 z-[2] h-full w-full pointer-events-none"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="refCircuit" x1="760" y1="120" x2="1400" y2="820" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2a6fd6" stopOpacity="0.06" />
            <stop offset=".5" stopColor="#2772dc" stopOpacity="0.25" />
            <stop offset="1" stopColor="#4aa2ff" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="refLine" x1="720" y1="450" x2="1440" y2="450" gradientUnits="userSpaceOnUse">
            <stop stopColor="#5fa9ff" stopOpacity=".05" />
            <stop offset=".55" stopColor="#67b3ff" stopOpacity=".22" />
            <stop offset="1" stopColor="#67b3ff" stopOpacity=".04" />
          </linearGradient>
          <filter id="refGlow" x="-150%" y="-150%" width="400%" height="400%">
            <feGaussianBlur stdDeviation="3.2" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <g className="ref-left-circuit" fill="none" stroke="#4387d3" strokeOpacity=".13" strokeWidth=".8">
          <path d="M0 155 H310 V120 H520" />
          <path d="M0 280 H260 V238 H470" />
          <path d="M0 405 H345 V370 H540" />
          <path d="M0 535 H300 V500 H520" />
          <path d="M0 685 H390 V735 H575" />
          <path d="M160 155 V85 H330" />
          <path d="M260 280 V210 H410" />
          <path d="M345 405 V330 H520" />
        </g>

        <g className="ref-right-circuit" fill="none" stroke="url(#refCircuit)" strokeLinecap="square" strokeLinejoin="round" strokeWidth="1">
          <path d="M760 390 H870 V330 H970 V270 H1080 V125" />
          <path d="M970 270 H1135 V190 H1240 V95" />
          <path d="M1080 125 H1180 V55" />
          <path d="M1135 190 H1340 V155" />
          <path d="M760 465 H880 V510 H1010 V590 H1120 V690" />
          <path d="M1010 590 H1190 V640 H1370" />
          <path d="M1120 690 H1260 V790 H1440" />
          <path d="M880 510 H760 V620 H680" />
          <path d="M760 620 H650 V740 H540" />
          <path d="M1010 590 V720 H920 V825" />
          <path d="M1190 640 V820" />
          <path d="M1260 790 V900" />
        </g>

        <g className="ref-poly-network" fill="none" stroke="url(#refLine)" strokeWidth=".9">
          <path d="M760 60 L840 0 L930 95 L840 195 Z" />
          <path d="M840 195 L930 95 L1040 150 L1120 70 L1240 20" />
          <path d="M930 95 L1040 150 L1140 250 L1280 180 L1380 245" />
          <path d="M1040 150 L1120 70 L1240 20 L1320 120" />
          <path d="M1120 70 L1180 150 L1240 20" />
          <path d="M1140 250 L1240 300 L1380 245 L1440 330" />
          <path d="M840 195 L760 300 L900 380 L1040 330 L1140 250" />
          <path d="M760 300 L650 240" />
          <path d="M900 380 L820 470 L930 540 L1040 460 L1140 500" />
        </g>

        <g className="ref-network-nodes" fill="#75baff" filter="url(#refGlow)">
          <circle cx="840" cy="195" r="2.8" /><circle cx="930" cy="95" r="3.2" />
          <circle cx="1040" cy="150" r="2.5" /><circle cx="1120" cy="70" r="3.2" />
          <circle cx="1240" cy="20" r="2.7" /><circle cx="1140" cy="250" r="3.2" />
          <circle cx="1280" cy="180" r="2.6" /><circle cx="1380" cy="245" r="3" />
          <circle cx="760" cy="300" r="2.7" /><circle cx="900" cy="380" r="3.1" />
          <circle cx="1040" cy="330" r="2.5" /><circle cx="820" cy="470" r="2.8" />
          <circle cx="930" cy="540" r="3" /><circle cx="1040" cy="460" r="2.7" />
          <circle cx="1140" cy="500" r="3.2" /><circle cx="1190" cy="640" r="2.5" />
          <circle cx="1260" cy="790" r="2.7" />
        </g>

        <g className="ref-flow-particles" fill="#67e8f9" filter="url(#refGlow)">
          <circle r="2.1" opacity=".9">
            <animateMotion dur="7.5s" repeatCount="indefinite" path="M760 390 H870 V330 H970 V270 H1080 V125" />
            <animate attributeName="opacity" values=".15;.95;.15" dur="7.5s" repeatCount="indefinite" />
          </circle>
          <circle r="1.8" opacity=".75">
            <animateMotion dur="9s" begin="-3s" repeatCount="indefinite" path="M760 465 H880 V510 H1010 V590 H1120 V690" />
            <animate attributeName="opacity" values=".1;.8;.1" dur="9s" repeatCount="indefinite" />
          </circle>
          <circle r="1.9" opacity=".7">
            <animateMotion dur="11s" begin="-5s" repeatCount="indefinite" path="M840 195 L930 95 L1040 150 L1140 250 L1280 180 L1380 245" />
            <animate attributeName="opacity" values=".08;.75;.08" dur="11s" repeatCount="indefinite" />
          </circle>
          <circle r="1.7" opacity=".65">
            <animateMotion dur="8.5s" begin="-2s" repeatCount="indefinite" path="M900 380 L820 470 L930 540 L1040 460 L1140 500" />
            <animate attributeName="opacity" values=".08;.7;.08" dur="8.5s" repeatCount="indefinite" />
          </circle>
          <circle r="2" opacity=".72">
            <animateMotion dur="10s" begin="-6s" repeatCount="indefinite" path="M1135 190 H1340 V155" />
            <animate attributeName="opacity" values=".1;.85;.1" dur="10s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      <div className="relative z-10 container w-[90%] sm:w-[95%] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Availability Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 px-4 py-1.5 rounded-full mb-6 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              <span className="text-blue-400 text-xs sm:text-sm font-semibold uppercase tracking-widest">
                {personalInfo.statusBadge}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Hi, I'm <br />
              <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
                {personalInfo.heroName}
              </span>
            </h1>

            {/* Subtitle with Typing Animation */}
            <p className="text-xl sm:text-2xl text-slate-300 font-normal mb-8 border-l-4 border-blue-500 pl-4 py-1">
              Expertise in{" "}
              <TypingText
                strings={personalInfo.typingTexts}
                className="text-white font-bold"
              />
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 items-center mb-10">
              <a
                href="#about"
                onClick={(e) => handleNavClick(e, "#about")}
                className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-semibold text-base rounded-xl transition-all shadow-lg shadow-blue-500/25 hover:-translate-y-0.5 touch-manipulation"
              >
                About Me <ChevronRight size={18} />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="px-6 py-4 text-slate-300 hover:text-blue-400 font-medium text-base transition-colors touch-manipulation"
              >
                Get In Touch
              </a>
            </div>

            {/* Social Icons Bar */}
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold sm:text-xs">
                Connect:
              </span>
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <a
                  href="https://www.linkedin.com/in/sohag-a5550a374/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/30 touch-manipulation"
                >
                  <Linkedin size={18} className="sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://github.com/Sohag016"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/30 touch-manipulation"
                >
                  <Github size={18} className="sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://x.com/Sohag_H75"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/30 touch-manipulation"
                >
                  <Twitter size={18} className="sm:w-5 sm:h-5" />
                </a>
                <a
                  href="https://orcid.org/0009-0003-8398-071X"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="ORCID"
                  title="ORCID"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center justify-center hover:bg-[#a6ce39] hover:text-white hover:border-[#a6ce39] transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[#a6ce39]/30 touch-manipulation"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    className="sm:w-5 sm:h-5"
                    fill="currentColor"
                  >
                    <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zM7.369 4.378c.525 0 .947.431.947.947s-.422.947-.947.947a.95.95 0 0 1-.947-.947c0-.525.422-.947.947-.947zm-.722 3.038h1.444v10.041H6.647V7.416zm3.562 0h3.9c3.712 0 5.344 2.653 5.344 5.025 0 2.578-2.016 5.016-5.325 5.016h-3.919V7.416zm1.444 1.303v7.444h2.297c3.272 0 4.022-2.484 4.022-3.722 0-2.016-1.284-3.722-4.097-3.722h-2.222z" />
                  </svg>
                </a>
                <a
                  href="https://wa.me/8801640368708"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp: 01640368708"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/5 border border-white/10 text-slate-400 flex items-center justify-center hover:bg-[#25D366] hover:text-white hover:border-[#25D366] transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[#25D366]/30 touch-manipulation"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="18"
                    height="18"
                    className="sm:w-5 sm:h-5"
                    fill="currentColor"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Image Column with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="lg:col-span-5 relative flex flex-col items-center justify-center mt-6 lg:mt-0"
          >
            <div className="relative flex justify-center items-center w-full py-6 sm:py-8">
              {/* Outer Glow */}
              <div className="absolute w-[300px] sm:w-[420px] h-[300px] sm:h-[420px] bg-blue-500/20 rounded-full blur-[60px] z-0 pointer-events-none" />

              {/* Profile Frame */}
              <div className="relative z-10 w-[260px] sm:w-[360px] h-[260px] sm:h-[360px] rounded-full overflow-hidden border-8 border-white/10 shadow-2xl shadow-black/60">
                <Image
                  src="/assets/images/hero.png"
                  alt="Sohag Hossain"
                  fill
                  priority
                  className="object-cover object-top hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
              </div>

              {/* Badge 1: Top-Right (Aspire Leaders) */}
              {badges[1] && (
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.55, duration: 0.6 }}
                  className="hidden sm:block absolute -top-2 right-0 xl:-right-2 bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 shadow-xl z-20 max-w-[215px]"
                >
                  <p
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: badges[1].color || "#a855f7" }}
                  >
                    {badges[1].title}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    {badges[1].subtitle}
                  </p>
                  {badges[1].extra && (
                    <p className="text-[10px] text-slate-400 font-normal leading-tight mt-0.5">
                      {badges[1].extra}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Badge 2: Bottom-Left (NASA Space Apps Challenge) */}
              {badges[0] && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="hidden sm:block absolute -bottom-2 left-0 xl:-left-2 bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 shadow-xl z-20 max-w-[220px]"
                >
                  <p
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: badges[0].color || "#60a5fa" }}
                  >
                    {badges[0].title}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    {badges[0].subtitle}
                  </p>
                  {badges[0].extra && (
                    <p className="text-[10px] text-slate-400 font-normal leading-tight mt-0.5">
                      {badges[0].extra}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Badge 3: Bottom-Right (SOLVIO AI Hackathon) */}
              {badges[2] && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.85, duration: 0.6 }}
                  className="hidden sm:block absolute bottom-4 right-0 xl:-right-2 bg-slate-900/90 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 shadow-xl z-20 max-w-[225px]"
                >
                  <p
                    className="text-[10px] font-bold uppercase tracking-wider"
                    style={{ color: badges[2].color || "#a78bfa" }}
                  >
                    {badges[2].title}
                  </p>
                  <p className="text-xs sm:text-sm font-bold text-white">
                    {badges[2].subtitle}
                  </p>
                  {badges[2].extra && (
                    <p className="text-[10px] text-slate-400 font-normal leading-tight mt-0.5">
                      {badges[2].extra}
                    </p>
                  )}
                </motion.div>
              )}
            </div>

            {/* Mobile View: Clean Stacked Badges Below Image */}
            {badges.length > 0 && (
              <div className="grid grid-cols-1 gap-2.5 w-full max-w-[340px] mt-2 sm:hidden z-20">
                {badges.map((badge, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-900/90 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 shadow-lg text-left"
                  >
                    <p
                      className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: badge.color || "#60a5fa" }}
                    >
                      {badge.title}
                    </p>
                    <p className="text-xs font-bold text-white">
                      {badge.subtitle}
                    </p>
                    {badge.extra && (
                      <p className="text-[10px] text-slate-400 font-normal leading-tight mt-0.5">
                        {badge.extra}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}