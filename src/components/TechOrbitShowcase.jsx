import React from "react";
import {
  Database,
  Flame,
  GitBranch,
  Map,
  Figma as FigmaIcon,
  Layers,
} from "lucide-react";
import { OrbitingCircles } from "./ui/OrbitingCircles";
import { useLanguage } from "../context/LanguageContext";

const OrbitIconPill = ({ title, children }) => (
  <div
    title={title}
    aria-label={title}
    className="w-full h-full rounded-full flex items-center justify-center p-2 bg-white dark:bg-[#0b1933] border border-blue-200 dark:border-blue-500/30 shadow-md dark:shadow-blue-950/50 transition-transform duration-300 hover:scale-110"
  >
    {children}
  </div>
);

const PythonIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path
      d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6S2 6.1 2 11.1s3.4 4.8 3.4 4.8h2v-2.3s-.1-3.4 3.3-3.4h4.2s3.1.1 3.1-3V4.3S18.4 2 11.9 2Zm-2.1 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
      fill="#3776AB"
    />
    <path
      d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s4 .4 4-4.6-3.4-4.8-3.4-4.8h-2v2.3s.1 3.4-3.3 3.4H9.1s-3.1-.1-3.1 3v2.9S5.6 22 12.1 22Zm2.1-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
      fill="#FFD43B"
    />
  </svg>
);

const FlutterIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
    <path d="M14.3 2 4 12.3l3.1 3.1L20.5 2h-6.2Z" fill="#54C5F8" />
    <path d="M14.3 11.4 8.7 17l3.1 3.1 8.7-8.7h-6.2Z" fill="#29B6F6" />
    <path d="m11.8 20.1 2.5 2.4h6.2l-5.6-5.5-3.1 3.1Z" fill="#01579B" />
  </svg>
);

const TechOrbitShowcase = () => {
  const { t } = useLanguage();
  return (
    <div
      className="w-full h-full flex flex-col justify-between bg-white/90 dark:bg-[#071226]/90 border border-blue-100 dark:border-blue-500/20 rounded-2xl backdrop-blur-xl shadow-md dark:shadow-xl overflow-hidden"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      {/* Header */}
      <div className="p-6 border-b border-blue-100 dark:border-blue-500/20 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-500/15 dark:bg-blue-500/20">
            <Layers className="w-6 h-6 text-blue-600 dark:text-sky-400" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              {t.contact.ecosystemTitle}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
              {t.contact.ecosystemSubtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Orbiting Circles Visualization */}
      <div className="relative flex h-[380px] sm:h-[440px] w-full items-center justify-center overflow-hidden px-4">
        <div className="pointer-events-none absolute w-72 h-72 rounded-full bg-blue-500/10 dark:bg-blue-600/15 blur-3xl" />

        {/* Center Hub */}
        <div className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-blue-600 to-sky-500 p-[2px] shadow-lg shadow-blue-500/25">
          <div className="w-full h-full rounded-full bg-white dark:bg-[#020817] flex items-center justify-center">
            <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-sky-500 dark:from-blue-300 dark:to-sky-400 bg-clip-text text-transparent">
              SA
            </span>
          </div>
        </div>

        {/* Inner Orbit: Data & GIS */}
        <OrbitingCircles radius={80} duration={22} iconSize={44}>
          <OrbitIconPill title="Python">
            <PythonIcon />
          </OrbitIconPill>
          <OrbitIconPill title="QGIS">
            <Map className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
          </OrbitIconPill>
          <OrbitIconPill title="PostgreSQL">
            <Database className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          </OrbitIconPill>
          <OrbitIconPill title="Streamlit">
            <Flame className="w-5 h-5 text-rose-500 dark:text-rose-400" />
          </OrbitIconPill>
        </OrbitingCircles>

        {/* Outer Orbit: Development & Design */}
        <OrbitingCircles radius={145} reverse duration={30} iconSize={48}>
          <OrbitIconPill title="Flutter">
            <FlutterIcon />
          </OrbitIconPill>
          <OrbitIconPill title="JavaScript">
            <img
              src="/javascript.svg"
              alt="JavaScript"
              className="w-5 h-5 object-contain"
              loading="lazy"
            />
          </OrbitIconPill>
          <OrbitIconPill title="Node.js">
            <img
              src="/nodejs.svg"
              alt="Node.js"
              className="w-5 h-5 object-contain"
              loading="lazy"
            />
          </OrbitIconPill>
          <OrbitIconPill title="Firebase">
            <img
              src="/firebase.svg"
              alt="Firebase"
              className="w-5 h-5 object-contain"
              loading="lazy"
            />
          </OrbitIconPill>
          <OrbitIconPill title="Figma">
            <FigmaIcon className="w-5 h-5 text-sky-600 dark:text-sky-300" />
          </OrbitIconPill>
          <OrbitIconPill title="Git & GitHub">
            <GitBranch className="w-5 h-5 text-orange-500 dark:text-orange-400" />
          </OrbitIconPill>
        </OrbitingCircles>
      </div>

      {/* Footer Tags */}
      <div className="px-6 py-4 border-t border-blue-100 dark:border-blue-500/20 flex flex-wrap items-center justify-center gap-2.5">
        {["Data & GIS", "Web & Mobile", "IT Governance"].map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium px-3 py-1 rounded-full bg-blue-50 dark:bg-[#0b1933] text-blue-700 dark:text-sky-300 border border-blue-200 dark:border-blue-500/25"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TechOrbitShowcase;
