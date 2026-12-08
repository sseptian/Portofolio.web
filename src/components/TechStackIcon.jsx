import React from "react";
import {
  BarChart3,
  Database,
  Flame,
  GitBranch,
  Globe,
  Layers,
  Map,
  Network,
  ShieldCheck,
  Smartphone,
  Terminal,
  Workflow,
  Figma as FigmaIcon,
} from "lucide-react";

const CUSTOM_ICONS = {
  python: () => (
    <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12" fill="none">
      <path
        d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6S2 6.1 2 11.1s3.4 4.8 3.4 4.8h2v-2.3s-.1-3.4 3.3-3.4h4.2s3.1.1 3.1-3V4.3S18.4 2 11.9 2Zm-2.1 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6Z"
        fill="#3776AB"
      />
      <path
        d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s4 .4 4-4.6-3.4-4.8-3.4-4.8h-2v2.3s.1 3.4-3.3 3.4H9.1s-3.1-.1-3.1 3v2.9S5.6 22 12.1 22Zm2.1-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6Z"
        fill="#FFD43B"
      />
    </svg>
  ),
  postgresql: () => (
    <Database className="w-10 h-10 md:w-12 md:h-12 text-sky-600 dark:text-sky-400" strokeWidth={1.7} />
  ),
  sqlite: () => (
    <Database className="w-10 h-10 md:w-12 md:h-12 text-cyan-600 dark:text-cyan-300" strokeWidth={1.7} />
  ),
  powerbi: () => (
    <BarChart3 className="w-10 h-10 md:w-12 md:h-12 text-amber-500 dark:text-amber-400" strokeWidth={1.7} />
  ),
  streamlit: () => (
    <Flame className="w-10 h-10 md:w-12 md:h-12 text-rose-500 dark:text-rose-400" strokeWidth={1.7} />
  ),
  qgis: () => (
    <Map className="w-10 h-10 md:w-12 md:h-12 text-emerald-600 dark:text-emerald-400" strokeWidth={1.7} />
  ),
  flutter: () => (
    <svg viewBox="0 0 24 24" className="w-10 h-10 md:w-12 md:h-12" fill="none">
      <path d="M14.3 2 4 12.3l3.1 3.1L20.5 2h-6.2Z" fill="#54C5F8" />
      <path d="M14.3 11.4 8.7 17l3.1 3.1 8.7-8.7h-6.2Z" fill="#29B6F6" />
      <path d="m11.8 20.1 2.5 2.4h6.2l-5.6-5.5-3.1 3.1Z" fill="#01579B" />
    </svg>
  ),
  dart: () => (
    <Smartphone className="w-10 h-10 md:w-12 md:h-12 text-sky-600 dark:text-sky-300" strokeWidth={1.7} />
  ),
  chartjs: () => (
    <BarChart3 className="w-10 h-10 md:w-12 md:h-12 text-blue-600 dark:text-sky-400" strokeWidth={1.7} />
  ),
  git: () => (
    <GitBranch className="w-10 h-10 md:w-12 md:h-12 text-orange-500 dark:text-orange-400" strokeWidth={1.7} />
  ),
  figma: () => (
    <FigmaIcon className="w-10 h-10 md:w-12 md:h-12 text-sky-600 dark:text-sky-300" strokeWidth={1.7} />
  ),
  bpmn: () => (
    <Workflow className="w-10 h-10 md:w-12 md:h-12 text-blue-600 dark:text-blue-300" strokeWidth={1.7} />
  ),
  cobit: () => (
    <ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-cyan-600 dark:text-cyan-300" strokeWidth={1.7} />
  ),
  togaf: () => (
    <Layers className="w-10 h-10 md:w-12 md:h-12 text-blue-600 dark:text-blue-300" strokeWidth={1.7} />
  ),
  javascript: () => (
    <Terminal className="w-10 h-10 md:w-12 md:h-12 text-amber-500 dark:text-yellow-300" strokeWidth={1.7} />
  ),
  htmlcss: () => (
    <Globe className="w-10 h-10 md:w-12 md:h-12 text-orange-500 dark:text-orange-300" strokeWidth={1.7} />
  ),
  nodejs: () => (
    <Network className="w-10 h-10 md:w-12 md:h-12 text-green-600 dark:text-green-400" strokeWidth={1.7} />
  ),
  firebase: () => (
    <Flame className="w-10 h-10 md:w-12 md:h-12 text-amber-500 dark:text-amber-400" strokeWidth={1.7} />
  ),
};

const TechStackIcon = ({ iconKey, iconPath, Language }) => {
  const CustomIcon = iconKey ? CUSTOM_ICONS[iconKey] : null;

  return (
    <div className="group p-5 rounded-2xl bg-white/85 hover:bg-blue-50/90 dark:bg-slate-900/60 dark:hover:bg-blue-950/50 border border-blue-200/70 hover:border-blue-400/60 dark:border-blue-500/10 dark:hover:border-sky-400/30 transition-all duration-300 ease-in-out flex flex-col items-center justify-center gap-3 hover:scale-105 cursor-default shadow-md hover:shadow-lg dark:shadow-lg dark:hover:shadow-xl">
      <div className="relative h-14 w-14 md:h-16 md:w-16 flex items-center justify-center">
        <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full opacity-0 group-hover:opacity-30 dark:group-hover:opacity-40 blur transition duration-300"></div>
        <div className="relative flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110">
          {iconPath ? (
            <img
              src={iconPath}
              alt={`${Language} icon`}
              className="h-12 w-12 md:h-14 md:w-14 object-contain"
              loading="lazy"
            />
          ) : CustomIcon ? (
            <CustomIcon />
          ) : (
            <Layers className="w-10 h-10 md:w-12 md:h-12 text-blue-600 dark:text-sky-300" strokeWidth={1.7} />
          )}
        </div>
      </div>
      <span className="text-slate-700 group-hover:text-blue-700 dark:text-slate-300 dark:group-hover:text-white font-semibold text-xs sm:text-sm text-center tracking-wide transition-colors duration-300">
        {Language}
      </span>
    </div>
  );
};

export default TechStackIcon;
