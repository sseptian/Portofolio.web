import React, { useEffect, useState, memo, useMemo } from "react";
import { FileText, Code, Award, Boxes, ArrowUpRight, Sparkles, X, ExternalLink } from "lucide-react";
import { Modal, Backdrop, Box, IconButton } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import { certificates } from "../data/certificates";
import { allTechStacks } from "../data/techStack";
import DiaTextReveal from "../components/ui/DiaTextReveal";
import { useLanguage } from "../context/LanguageContext";

const Header = memo(({ heading, subtitle, language }) => (
  <div className="text-center lg:mb-8 mb-2 px-[5%]">
    <div className="inline-block relative group">
      <h2
        className="text-4xl md:text-5xl font-bold"
        data-aos="zoom-in-up"
        data-aos-duration="600"
      >
        <DiaTextReveal
          key={`${language}-about-heading`}
          text={heading}
          duration={1.3}
          textColor="var(--accent-primary)"
        />
      </h2>
    </div>
    <p
      className="mt-2 text-slate-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg flex items-center justify-center gap-2"
      data-aos="zoom-in-up"
      data-aos-duration="800"
    >
      <Sparkles className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" />
      <span>{subtitle}</span>
      <Sparkles className="w-5 h-5 text-blue-600 dark:text-sky-400 shrink-0" />
    </p>
  </div>
));

const ProfileImage = memo(() => (
  <div className="flex justify-end items-center sm:p-12 sm:py-0 sm:pb-0 p-0 py-2 pb-2">
    <div
      className="relative group"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="absolute -inset-6 opacity-[25%] z-0 hidden sm:block">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 rounded-full blur-2xl animate-spin-slower" />
        <div className="absolute inset-0 bg-gradient-to-l from-sky-500 via-blue-600 to-cyan-500 rounded-full blur-2xl animate-pulse-slow opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-700 via-cyan-500 to-sky-400 rounded-full blur-2xl animate-float opacity-50" />
      </div>

      <div className="relative">
        <div className="w-72 h-72 sm:w-80 sm:h-80 rounded-full overflow-hidden shadow-[0_12px_40px_rgba(37,99,235,0.22)] dark:shadow-[0_0_40px_rgba(56,189,248,0.28)] transform transition-all duration-700 group-hover:scale-105 bg-gradient-to-br from-blue-100 via-sky-50 to-white dark:from-[#07142b] dark:via-[#0c2348] dark:to-[#020817] flex items-center justify-center">
          <div className="absolute inset-0 border-4 border-blue-200/80 dark:border-white/20 rounded-full z-20 transition-all duration-700 group-hover:border-blue-500/60 dark:group-hover:border-sky-300/40 group-hover:scale-105" />

          {profile.profilePhoto ? (
            <>
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/25 dark:from-black/20 dark:to-black/40 z-10 transition-opacity duration-700 group-hover:opacity-0 hidden sm:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-500/20 via-transparent to-blue-500/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 hidden sm:block" />
              <img
                src={profile.profilePhoto}
                alt={profile.name}
                className="w-full h-full object-cover object-top transition-all duration-700 group-hover:scale-110 group-hover:rotate-2"
                loading="lazy"
              />
            </>
          ) : (
            <div
              role="img"
              aria-label={profile.name}
              className="relative z-10 flex flex-col items-center justify-center text-center select-none px-6"
            >
              <span className="text-6xl sm:text-7xl font-bold tracking-tight bg-gradient-to-r from-blue-700 to-sky-500 dark:from-blue-300 dark:via-white dark:to-sky-300 bg-clip-text text-transparent">
                SA
              </span>
              <span className="mt-2 text-xs sm:text-sm font-medium text-blue-700/80 dark:text-blue-200/80">
                {profile.name}
              </span>
            </div>
          )}

          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 z-20 hidden sm:block pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-white/10 to-transparent transform translate-y-full group-hover:-translate-y-full transition-transform duration-1000 delay-100" />
            <div className="absolute inset-0 rounded-full border-8 border-white/10 scale-0 group-hover:scale-100 transition-transform duration-700 animate-pulse-slow" />
          </div>
        </div>
      </div>
    </div>
  </div>
));

const StatCard = memo(({ icon: Icon, color, value, label, description, animation }) => (
  <div data-aos={animation} data-aos-duration={1300} className="relative group">
    <div className="relative z-10 bg-white/85 dark:bg-gray-900/50 backdrop-blur-lg rounded-2xl p-6 border border-blue-200/70 dark:border-white/10 overflow-hidden transition-all duration-300 hover:scale-105 shadow-md hover:shadow-xl dark:shadow-none dark:hover:shadow-2xl h-full flex flex-col justify-between">
      <div className={`absolute -z-10 inset-0 bg-gradient-to-br ${color} opacity-[0.06] dark:opacity-10 group-hover:opacity-15 dark:group-hover:opacity-20 transition-opacity duration-300`}></div>

      <div className="flex items-center justify-between mb-4">
        <div className="w-16 h-16 rounded-full flex items-center justify-center bg-blue-100/80 dark:bg-white/10 transition-transform group-hover:rotate-6">
          <Icon className="w-8 h-8 text-blue-700 dark:text-white" />
        </div>
        <span
          className="text-4xl font-bold text-slate-900 dark:text-white"
          data-aos="fade-up-left"
          data-aos-duration="1500"
          data-aos-anchor-placement="top-bottom"
        >
          {value}
        </span>
      </div>

      <div>
        <p
          className="text-sm uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-2 font-medium"
          data-aos="fade-up"
          data-aos-duration="800"
          data-aos-anchor-placement="top-bottom"
        >
          {label}
        </p>
        <div className="flex items-center justify-between">
          <p
            className="text-xs text-slate-500 dark:text-gray-400"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-anchor-placement="top-bottom"
          >
            {description}
          </p>
          <ArrowUpRight className="w-4 h-4 text-blue-600/60 group-hover:text-blue-700 dark:text-white/50 dark:group-hover:text-white transition-colors" />
        </div>
      </div>
    </div>
  </div>
));

const AboutPage = () => {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const { language, t } = useLanguage();

  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        once: false,
      });
    };

    initAOS();

    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAOS, 250);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  const statsData = useMemo(
    () => [
      {
        icon: Code,
        color: "from-[#2563eb] to-[#0ea5e9]",
        value: projects.length,
        label: t.about.stats.projectsLabel,
        description: t.about.stats.projectsDesc,
        animation: "fade-right",
      },
      {
        icon: Award,
        color: "from-[#0ea5e9] to-[#2563eb]",
        value: certificates.length,
        label: t.about.stats.certsLabel,
        description: t.about.stats.certsDesc,
        animation: "fade-up",
      },
      {
        icon: Boxes,
        color: "from-[#2563eb] to-[#38bdf8]",
        value: allTechStacks.length,
        label: t.about.stats.toolsLabel,
        description: t.about.stats.toolsDesc,
        animation: "fade-left",
      },
    ],
    [t]
  );

  return (
    <div
      className="h-auto pb-[10%] text-slate-900 dark:text-white overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%] mt-10 sm:mt-0 transition-colors duration-300"
      id="About"
      itemScope
      itemType="https://schema.org/Person"
    >
      <Header
        heading={t.about.heading}
        subtitle={t.about.subtitle}
        language={language}
      />

      <div className="w-full mx-auto pt-8 sm:pt-12 relative">
        <div className="flex flex-col-reverse lg:grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold"
              data-aos="fade-right"
              data-aos-duration="1000"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500 dark:from-[#3b82f6] dark:to-[#38bdf8]">
                {t.about.greeting}
              </span>
              <span
                className="block mt-2 text-slate-900 dark:text-gray-200"
                data-aos="fade-right"
                data-aos-duration="1300"
                itemProp="name"
              >
                {profile.name}
              </span>
            </h2>

            <p
              className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-gray-400 leading-relaxed text-justify pb-4 sm:pb-0"
              data-aos="fade-right"
              data-aos-duration="1500"
            >
              {t.about.bio}
            </p>

            {/* Quote Section */}
            <div
              className="relative bg-gradient-to-br from-blue-50 via-white to-sky-50 dark:from-[#2563eb]/10 dark:via-transparent dark:to-[#0ea5e9]/10 border border-blue-200 dark:border-[#3b82f6]/30 rounded-2xl p-4 my-6 backdrop-blur-md shadow-md dark:shadow-2xl overflow-hidden"
              data-aos="fade-up"
              data-aos-duration="1700"
            >
              <div className="absolute top-2 right-4 w-16 h-16 bg-gradient-to-r from-[#2563eb]/20 to-[#38bdf8]/20 rounded-full blur-xl"></div>
              <div className="absolute -bottom-4 -left-2 w-12 h-12 bg-gradient-to-r from-[#38bdf8]/20 to-[#2563eb]/20 rounded-full blur-lg"></div>

              <div className="absolute top-3 left-4 text-blue-600/40 dark:text-[#38bdf8] dark:opacity-35">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                </svg>
              </div>

              <blockquote className="text-slate-700 dark:text-gray-300 text-center lg:text-left italic font-medium text-sm relative z-10 pl-6">
                &ldquo;{t.about.quote}&rdquo;
              </blockquote>
            </div>

            <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-4 lg:px-0 w-full">
              <button
                type="button"
                onClick={() => setCvModalOpen(true)}
                data-aos="fade-up"
                data-aos-duration="800"
                className="w-full lg:w-auto sm:px-6 py-2 sm:py-3 rounded-lg bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] text-white font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center lg:justify-start gap-2 shadow-lg hover:shadow-xl"
              >
                <FileText className="w-4 h-4 sm:w-5 sm:h-5" /> {t.about.previewCv}
              </button>
              <a href="#Portofolio" className="w-full lg:w-auto">
                <button
                  type="button"
                  data-aos="fade-up"
                  data-aos-duration="1000"
                  className="w-full lg:w-auto sm:px-6 py-2 sm:py-3 rounded-lg border border-blue-600/40 dark:border-[#38bdf8]/50 text-blue-700 dark:text-[#38bdf8] font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center lg:justify-start gap-2 hover:bg-blue-50 dark:hover:bg-[#38bdf8]/10"
                >
                  <Code className="w-4 h-4 sm:w-5 sm:h-5" /> {t.about.viewProjects}
                </button>
              </a>
            </div>
          </div>

          <ProfileImage />
        </div>

        <a href="#Portofolio">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 cursor-pointer">
            {statsData.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </a>
      </div>

      {/* CV Preview Modal */}
      <Modal
        open={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        aria-labelledby="cv-preview-modal-title"
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 250,
          sx: {
            backgroundColor: "rgba(2, 8, 23, 0.78)",
            backdropFilter: "blur(6px)",
          },
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: { xs: 1.5, sm: 3 },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: "960px",
            bgcolor: "var(--surface-modal)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "16px",
            overflow: "hidden",
            outline: "none",
            boxShadow: "0 24px 48px rgba(0, 0, 0, 0.35)",
          }}
        >
          <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-blue-100 dark:border-white/10 bg-slate-50 dark:bg-white/[0.02]">
            <h3 id="cv-preview-modal-title" className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white truncate">
              {t.about.cvModalTitle} - {profile.name}
            </h3>
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-blue-700 hover:text-blue-800 dark:text-sky-300 dark:hover:text-sky-200 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-white/5 dark:hover:bg-white/10 transition-colors"
              >
                <span>{t.about.openInDrive}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <IconButton
                onClick={() => setCvModalOpen(false)}
                aria-label={t.about.closeCvAria}
                size="small"
                sx={{
                  color: "var(--foreground)",
                  opacity: 0.8,
                  "&:hover": { opacity: 1, bgcolor: "rgba(37, 99, 235, 0.12)" },
                }}
              >
                <X className="w-5 h-5" />
              </IconButton>
            </div>
          </div>

          <div className="p-2 sm:p-4 bg-slate-100 dark:bg-[#020817]">
            <iframe
              src={profile.cvPreviewUrl}
              title={`Preview CV ${profile.name}`}
              className="w-full h-[76vh] rounded-xl bg-white border-0"
              allow="autoplay"
            />
          </div>
        </Box>
      </Modal>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes spin-slower {
          to { transform: rotate(360deg); }
        }
        .animate-bounce-slow {
          animation: bounce 3s infinite;
        }
        .animate-pulse-slow {
          animation: pulse 3s infinite;
        }
        .animate-spin-slower {
          animation: spin-slower 8s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default memo(AboutPage);
