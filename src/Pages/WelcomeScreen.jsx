import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Github, Globe, User } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { profile } from "../data/profile";
import DiaTextReveal from "../components/ui/DiaTextReveal";
import { useLanguage } from "../context/LanguageContext";

const BackgroundEffect = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/15 to-sky-500/15 dark:from-blue-600/20 dark:to-sky-500/20 blur-3xl animate-pulse" />
    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/10 via-transparent to-cyan-500/10 blur-2xl animate-float" />
  </div>
);

const IconButton = ({ Icon }) => (
  <div className="relative group hover:scale-110 transition-transform duration-300">
    <div className="absolute -inset-2 bg-gradient-to-r from-blue-600 to-sky-500 rounded-full blur opacity-25 dark:opacity-30 group-hover:opacity-75 transition duration-300" />
    <div className="relative p-2 sm:p-3 bg-white/85 dark:bg-black/50 backdrop-blur-sm rounded-full border border-blue-200/80 dark:border-white/10 shadow-sm">
      <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-blue-700 dark:text-white" />
    </div>
  </div>
);

const WelcomeScreen = ({ onLoadingComplete }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: false,
    });

    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => {
        onLoadingComplete?.();
      }, 900);
    }, 3200);

    return () => clearTimeout(timer);
  }, [onLoadingComplete]);

  const containerVariants = {
    exit: {
      opacity: 0,
      scale: 1.06,
      filter: "blur(8px)",
      transition: {
        duration: 0.75,
        ease: "easeInOut",
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const childVariants = {
    exit: {
      y: -20,
      opacity: 0,
      transition: {
        duration: 0.35,
        ease: "easeInOut",
      },
    },
  };

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-50 bg-slate-50 dark:bg-[#020817] transition-colors duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit="exit"
          variants={containerVariants}
        >
          <BackgroundEffect />

          <div className="relative min-h-screen flex items-center justify-center px-4">
            <div className="w-full max-w-4xl mx-auto">
              {/* Icons */}
              <motion.div
                className="flex justify-center gap-3 sm:gap-4 md:gap-8 mb-6 sm:mb-8 md:mb-12"
                variants={childVariants}
              >
                {[Code2, User, Github].map((Icon, index) => (
                  <div key={index} data-aos="fade-down" data-aos-delay={index * 180}>
                    <IconButton Icon={Icon} />
                  </div>
                ))}
              </motion.div>

              {/* Welcome Text with Magic UI DiaTextReveal */}
              <motion.div
                className="text-center mb-6 sm:mb-8 md:mb-12"
                variants={childVariants}
              >
                <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold space-y-2 sm:space-y-4">
                  <div className="mb-2 sm:mb-4">
                    <DiaTextReveal
                      text={t.welcome.line1}
                      startOnView={false}
                      duration={1.1}
                      delay={0.15}
                      textColor="var(--foreground)"
                    />
                  </div>
                  <div>
                    <DiaTextReveal
                      text={t.welcome.line2}
                      startOnView={false}
                      duration={1.25}
                      delay={0.55}
                      textColor="var(--accent-primary)"
                    />
                  </div>
                </h1>
              </motion.div>

              {/* GitHub Link with DiaTextReveal */}
              <motion.div
                className="text-center"
                variants={childVariants}
                data-aos="fade-up"
                data-aos-delay="900"
              >
                <a
                  href={profile.github}
                  className="inline-flex items-center gap-2 px-4 py-2 sm:px-6 sm:py-3 rounded-full relative group hover:scale-105 transition-transform duration-300"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-600/15 to-sky-500/15 dark:from-blue-600/20 dark:to-sky-500/20 rounded-full blur-md group-hover:blur-lg transition-all duration-300" />
                  <div className="relative flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-medium">
                    <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-sky-400" />
                    <DiaTextReveal
                      text="github.com/sseptian"
                      startOnView={false}
                      duration={1.0}
                      delay={1.05}
                      textColor="var(--accent-secondary)"
                    />
                  </div>
                </a>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeScreen;
