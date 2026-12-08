import React from "react";
import { Globe } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { cn } from "../../utils/cn";

export const LanguageToggle = ({ className }) => {
  const { language, toggleLanguage } = useLanguage();
  const nextLangLabel = language === "id" ? "Switch to English" : "Ganti ke Bahasa Indonesia";

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={nextLangLabel}
      title={nextLangLabel}
      className={cn(
        "relative inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs sm:text-sm font-semibold border backdrop-blur-md transition-all duration-300",
        "bg-white/80 hover:bg-blue-50 text-slate-700 border-blue-200/80 shadow-sm",
        "dark:bg-white/5 dark:hover:bg-blue-500/15 dark:text-sky-300 dark:border-white/10 dark:hover:border-sky-400/40",
        className
      )}
    >
      <Globe className="w-4 h-4 shrink-0" />
      <span>{language.toUpperCase()}</span>
    </button>
  );
};

export default LanguageToggle;
