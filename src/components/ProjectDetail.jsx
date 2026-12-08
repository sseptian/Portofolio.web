import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Code2,
  Star,
  ChevronLeft,
  ChevronRight,
  Layers,
  Layout,
  Globe,
  Package,
  Cpu,
  Code,
  Database,
  Map,
  Smartphone,
  BarChart3,
  Flame,
  Figma,
  Sparkles,
} from "lucide-react";
import { toSlug } from "../utils/slug";
import { projects, getLocalizedProject } from "../data/projects";
import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";

const TECH_ICONS = {
  React: Globe,
  Tailwind: Layout,
  Express: Cpu,
  "Express.js": Cpu,
  "Node.js": Cpu,
  Python: Code,
  Javascript: Code,
  JavaScript: Code,
  HTML: Code,
  CSS: Code,
  Dart: Code,
  Flutter: Smartphone,
  SQLite: Database,
  PostgreSQL: Database,
  Firestore: Database,
  Firebase: Flame,
  Streamlit: Flame,
  Plotly: BarChart3,
  "Chart.js": BarChart3,
  Pandas: BarChart3,
  "Scikit-learn": Cpu,
  QGIS: Map,
  GIS: Map,
  "Spatial Analysis": Map,
  OpenStreetMap: Map,
  Figma: Figma,
  SolidJS: Layers,
  "Google Gemini AI": Sparkles,
  default: Package,
};

const TechBadge = ({ tech }) => {
  const Icon = TECH_ICONS[tech] || TECH_ICONS.default;
  return (
    <div className="group relative overflow-hidden px-3 py-2 md:px-4 md:py-2.5 bg-gradient-to-r from-blue-50 to-sky-50 dark:from-blue-600/10 dark:to-sky-500/10 rounded-xl border border-blue-200 dark:border-blue-500/15 hover:border-blue-400 dark:hover:border-sky-400/35 transition-all duration-300 cursor-default">
      <div className="relative flex items-center gap-1.5 md:gap-2">
        <Icon className="w-3.5 h-3.5 md:w-4 md:h-4 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-sky-300 transition-colors" />
        <span className="text-xs md:text-sm font-medium text-blue-800 dark:text-blue-200/90 group-hover:text-blue-950 dark:group-hover:text-sky-100 transition-colors">
          {tech}
        </span>
      </div>
    </div>
  );
};

const FeatureItem = ({ feature }) => (
  <li className="group flex items-start space-x-3 p-2.5 md:p-3.5 rounded-xl hover:bg-blue-50/80 dark:hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-blue-200/80 dark:hover:border-white/10">
    <div className="relative mt-2">
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600/20 to-sky-500/20 rounded-full blur group-hover:opacity-100 opacity-0 transition-opacity duration-300" />
      <div className="relative w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 group-hover:scale-125 transition-transform duration-300" />
    </div>
    <span className="text-sm md:text-base text-slate-700 dark:text-gray-300 group-hover:text-slate-950 dark:group-hover:text-white transition-colors">
      {feature}
    </span>
  </li>
);

const ProjectStats = ({ project, totalTechLabel, keyFeaturesLabel }) => {
  const techStackCount = project?.TechStack?.length || 0;
  const featuresCount = project?.displayFeatures?.length || project?.Features?.length || 0;

  return (
    <div className="grid grid-cols-2 gap-3 md:gap-4 p-3 md:p-4 bg-white/85 dark:bg-[#071226] border border-blue-200/80 dark:border-white/10 rounded-xl overflow-hidden relative shadow-sm dark:shadow-none">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 to-sky-100/40 dark:from-blue-900/25 dark:to-sky-900/25 opacity-50 blur-2xl z-0" />
      <div className="relative z-10 flex items-center space-x-2 md:space-x-3 bg-blue-50/70 dark:bg-white/5 p-2 md:p-3 rounded-lg border border-blue-200 dark:border-blue-500/25 transition-all duration-300 hover:scale-105 hover:border-blue-400/60 hover:shadow-md">
        <div className="bg-blue-600/15 dark:bg-blue-500/20 p-1.5 md:p-2 rounded-full">
          <Code2 className="text-blue-700 dark:text-blue-300 w-4 h-4 md:w-6 md:h-6" strokeWidth={1.5} />
        </div>
        <div className="flex-grow">
          <div className="text-lg md:text-xl font-semibold text-blue-900 dark:text-blue-200">
            {techStackCount}
          </div>
          <div className="text-[10px] md:text-xs text-slate-600 dark:text-gray-400">
            {totalTechLabel}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center space-x-2 md:space-x-3 bg-sky-50/70 dark:bg-white/5 p-2 md:p-3 rounded-lg border border-sky-200 dark:border-sky-500/25 transition-all duration-300 hover:scale-105 hover:border-sky-400/60 hover:shadow-md">
        <div className="bg-sky-600/15 dark:bg-sky-500/20 p-1.5 md:p-2 rounded-full">
          <Layers className="text-sky-700 dark:text-sky-300 w-4 h-4 md:w-6 md:h-6" strokeWidth={1.5} />
        </div>
        <div className="flex-grow">
          <div className="text-lg md:text-xl font-semibold text-sky-900 dark:text-sky-200">
            {featuresCount}
          </div>
          <div className="text-[10px] md:text-xs text-slate-600 dark:text-gray-400">
            {keyFeaturesLabel}
          </div>
        </div>
      </div>
    </div>
  );
};

const ProjectDetails = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const rawProject = projects.find((p) => toSlug(p.Title) === slug) || null;
  const project = rawProject ? getLocalizedProject(rawProject, language) : null;

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIndex(0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#020817] flex items-center justify-center px-4">
        <div className="text-center space-y-6 animate-fadeIn max-w-md">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
            {t.projectDetail.notFoundTitle}
          </h2>
          <p className="text-slate-600 dark:text-gray-400 text-sm md:text-base">
            {t.projectDetail.notFoundDesc}
          </p>
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.projectDetail.backHome}</span>
          </button>
        </div>
      </div>
    );
  }

  const galleryImages = project.displayGallery;
  const currentSlide = galleryImages[activeImageIndex] || {
    src: project.Img,
    label: project.displayTitle,
  };
  const isContain = project.imageFit === "contain";

  const handlePrevSlide = () => {
    setActiveImageIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNextSlide = () => {
    setActiveImageIndex((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <>
      <Helmet>
        <title>{project.displayTitle} | {profile.name}</title>
        <meta
          name="description"
          content={
            project.displayDescription
              ? project.displayDescription.slice(0, 155)
              : `Project ${project.displayTitle} - ${profile.name}.`
          }
        />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={`${project.displayTitle} | ${profile.name}`} />
        <meta property="og:description" content={project.displayDescription?.slice(0, 155)} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            "name": "${project.displayTitle.replace(/"/g, '\\"')}",
            "description": "${(project.displayDescription || "").replace(/"/g, '\\"')}",
            "author": {
              "@type": "Person",
              "name": "${profile.name}"
            }
          }
        `}</script>
      </Helmet>

      <div className="min-h-screen bg-slate-50 dark:bg-[#020817] transition-colors duration-300 px-[2%] sm:px-0 relative overflow-hidden">
        <div className="fixed inset-0 pointer-events-none">
          <div className="absolute -inset-[10px] opacity-15 dark:opacity-20">
            <div className="absolute top-0 -left-4 w-72 md:w-96 h-72 md:h-96 bg-blue-500 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob" />
            <div className="absolute top-0 -right-4 w-72 md:w-96 h-72 md:h-96 bg-sky-400 dark:bg-sky-500 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-8 left-20 w-72 md:w-96 h-72 md:h-96 bg-cyan-400 dark:bg-cyan-500 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-3xl opacity-70 animate-blob animation-delay-4000" />
          </div>
        </div>

        <div className="relative">
          <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-16">
            <div className="flex items-center space-x-2 md:space-x-4 mb-8 md:mb-12 animate-fadeIn">
              <button
                onClick={() => navigate(-1)}
                className="group inline-flex items-center space-x-1.5 md:space-x-2 px-3 md:px-5 py-2 md:py-2.5 bg-white/85 dark:bg-white/5 backdrop-blur-xl rounded-xl text-slate-800 dark:text-white/90 hover:bg-blue-50 dark:hover:bg-white/10 transition-all duration-300 border border-blue-200/80 dark:border-white/10 hover:border-blue-400 dark:hover:border-white/20 text-sm md:text-base shadow-sm dark:shadow-none"
              >
                <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 group-hover:-translate-x-1 transition-transform" />
                <span>{t.projectDetail.back}</span>
              </button>
              <div className="flex items-center space-x-1 md:space-x-2 text-sm md:text-base text-slate-500 dark:text-white/50 min-w-0">
                <span>{t.projectDetail.projectsBreadcrumb}</span>
                <ChevronRight className="w-3 h-3 md:w-4 md:h-4 shrink-0" />
                <span className="text-slate-900 dark:text-white/90 truncate">{project.displayTitle}</span>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8 md:gap-16">
              <div className="space-y-6 md:space-y-10 animate-slideInLeft">
                <div className="space-y-4 md:space-y-6">
                  <h1 className="text-3xl md:text-5xl font-bold text-slate-900 dark:bg-gradient-to-r dark:from-white dark:via-blue-100 dark:to-sky-200 dark:bg-clip-text dark:text-transparent leading-tight">
                    {project.displayTitle}
                  </h1>
                  <div className="relative h-1 w-16 md:w-24">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-400 dark:from-blue-500 dark:to-cyan-400 rounded-full animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-sky-400 dark:from-blue-500 dark:to-cyan-400 rounded-full blur-sm" />
                  </div>
                </div>

                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-base md:text-lg text-slate-600 dark:text-gray-300/90 leading-relaxed">
                    {project.displayDescription}
                  </p>
                </div>

                <ProjectStats
                  project={project}
                  totalTechLabel={t.projectDetail.totalTech}
                  keyFeaturesLabel={t.projectDetail.keyFeaturesStat}
                />

                {(project.Link || project.Github) && (
                  <div className="flex flex-wrap gap-3 md:gap-4">
                    {project.Link && (
                      <a
                        href={project.Link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center space-x-1.5 md:space-x-2 px-4 md:px-8 py-2.5 md:py-4 bg-blue-600 hover:bg-blue-700 text-white dark:bg-[#0b1933] dark:bg-gradient-to-r dark:from-blue-600/15 dark:to-sky-500/15 dark:hover:from-blue-600/25 dark:hover:to-sky-500/25 dark:text-blue-300 rounded-xl transition-all duration-300 border border-blue-600 dark:border-blue-500/25 dark:hover:border-blue-400/45 backdrop-blur-xl overflow-hidden text-sm md:text-base shadow-md dark:shadow-none"
                      >
                        <ExternalLink className="relative w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform" />
                        <span className="relative font-medium">{t.projectDetail.liveDemo}</span>
                      </a>
                    )}

                    {project.Github && (
                      <a
                        href={project.Github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative inline-flex items-center space-x-1.5 md:space-x-2 px-4 md:px-8 py-2.5 md:py-4 bg-white/85 hover:bg-blue-50 text-blue-700 dark:bg-[#0b1933] dark:bg-gradient-to-r dark:from-sky-600/15 dark:to-cyan-500/15 dark:hover:from-sky-600/25 dark:hover:to-cyan-500/25 dark:text-sky-300 rounded-xl transition-all duration-300 border border-blue-200 dark:border-sky-500/25 dark:hover:border-sky-400/45 backdrop-blur-xl overflow-hidden text-sm md:text-base shadow-sm dark:shadow-none"
                      >
                        <Github className="relative w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform" />
                        <span className="relative font-medium">{t.projectDetail.github}</span>
                      </a>
                    )}
                  </div>
                )}

                <div className="space-y-4 md:space-y-6">
                  <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white/90 mt-[3rem] md:mt-0 flex items-center gap-2 md:gap-3">
                    <Code2 className="w-4 h-4 md:w-5 md:h-5 text-blue-600 dark:text-blue-400" />
                    {t.projectDetail.techUsed}
                  </h3>
                  {project.TechStack?.length > 0 ? (
                    <div className="flex flex-wrap gap-2 md:gap-3">
                      {project.TechStack.map((tech, index) => (
                        <TechBadge key={index} tech={tech} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm md:text-base text-slate-500 dark:text-gray-400 opacity-70">
                      No technologies added.
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-6 md:space-y-10 animate-slideInRight">
                <div className="space-y-3">
                  <div
                    className={`relative rounded-2xl overflow-hidden border border-blue-200/80 dark:border-white/10 shadow-xl dark:shadow-2xl group ${
                      isContain ? "bg-slate-900 dark:bg-slate-950/80 p-4 flex items-center justify-center" : ""
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    <img
                      src={currentSlide.src}
                      alt={`${project.Title} - ${currentSlide.label}`}
                      className={`w-full transform transition-transform duration-700 will-change-transform group-hover:scale-105 ${
                        isContain ? "max-h-[480px] object-contain" : "object-cover"
                      }`}
                    />
                    <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/10 transition-colors duration-300 rounded-2xl pointer-events-none" />

                    {galleryImages.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrevSlide}
                          aria-label="Previous screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15 backdrop-blur-sm transition-all hover:scale-105"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextSlide}
                          aria-label="Next screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white border border-white/15 backdrop-blur-sm transition-all hover:scale-105"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {galleryImages.length > 1 && (
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 px-1">
                        <span className="font-medium text-blue-700 dark:text-sky-200">
                          {currentSlide.label}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {activeImageIndex + 1} / {galleryImages.length}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 overflow-x-auto pb-2">
                        {galleryImages.map((slide, idx) => (
                          <button
                            key={slide.label + idx}
                            type="button"
                            onClick={() => setActiveImageIndex(idx)}
                            className={`shrink-0 flex flex-col items-center gap-1 rounded-xl overflow-hidden border transition-all p-1.5 bg-slate-900 dark:bg-slate-950/80 ${
                              activeImageIndex === idx
                                ? "border-blue-500 dark:border-sky-400 ring-2 ring-blue-500/30 dark:ring-sky-500/30 opacity-100"
                                : "border-slate-700 dark:border-white/10 opacity-70 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={slide.src}
                              alt={`${project.Title} - ${slide.label}`}
                              className="h-16 w-16 object-contain"
                            />
                            <span className="text-[10px] text-slate-200 max-w-[72px] truncate">
                              {slide.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-white/85 dark:bg-white/[0.02] backdrop-blur-xl rounded-2xl p-8 border border-blue-200/80 dark:border-white/10 space-y-6 hover:border-blue-300 dark:hover:border-white/20 transition-colors duration-300 group shadow-md dark:shadow-none">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white/90 flex items-center gap-3">
                    <Star className="w-5 h-5 text-amber-500 dark:text-yellow-400 group-hover:rotate-[20deg] transition-transform duration-300" />
                    {t.projectDetail.keyFeatures}
                  </h3>
                  {project.displayFeatures?.length > 0 ? (
                    <ul className="list-none space-y-2">
                      {project.displayFeatures.map((feature, index) => (
                        <FeatureItem key={index} feature={feature} />
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-500 dark:text-gray-400 opacity-70">No features added.</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes blob {
            0% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
            100% { transform: translate(0px, 0px) scale(1); }
          }
          .animate-blob { animation: blob 10s infinite; }
          .animation-delay-2000 { animation-delay: 2s; }
          .animation-delay-4000 { animation-delay: 4s; }
          .animate-fadeIn { animation: fadeIn 0.7s ease-out; }
          .animate-slideInLeft { animation: slideInLeft 0.7s ease-out; }
          .animate-slideInRight { animation: slideInRight 0.7s ease-out; }
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideInLeft {
            from { opacity: 0; transform: translateX(-30px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(30px); }
            to { opacity: 1; transform: translateX(0); }
          }
        `}</style>
      </div>
    </>
  );
};

export default ProjectDetails;
