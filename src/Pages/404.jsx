import React from "react";
import { Home, ArrowLeft, Search } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export default function NotFoundPage() {
  const { t } = useLanguage();

  const handleGoBack = () => {
    window.history.back();
  };

  const handleGoHome = () => {
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#020817] flex items-center justify-center px-4 transition-colors duration-300">
      <div className="text-center">
        <div className="mb-8">
          <h1 className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500 dark:from-blue-400 dark:to-sky-400 mb-4 animate-bounce">
            404
          </h1>
          <div className="w-24 h-1 bg-blue-600 dark:bg-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="mb-8">
          <h2 className="text-3xl font-semibold text-slate-900 dark:text-white mb-4">
            {t.notFound.title}
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
            {t.notFound.desc}
          </p>
        </div>

        <div className="mb-8">
          <div className="w-28 h-28 mx-auto bg-blue-500/10 dark:bg-blue-500/15 border border-blue-300 dark:border-blue-500/30 rounded-full flex items-center justify-center mb-6">
            <Search className="w-12 h-12 text-blue-600 dark:text-sky-400" />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={handleGoBack}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-white/10 text-slate-800 dark:text-white rounded-lg hover:bg-blue-50 dark:hover:bg-white/15 border border-blue-200 dark:border-white/10 transition-colors duration-200"
          >
            <ArrowLeft size={20} />
            {t.notFound.back}
          </button>

          <button
            onClick={handleGoHome}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            <Home size={20} />
            {t.notFound.home}
          </button>
        </div>
      </div>
    </div>
  );
}
