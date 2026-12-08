import React from "react";
import { Link } from "react-router-dom";
import { ExternalLink, ArrowRight, Github } from "lucide-react";
import { toSlug } from "../utils/slug";
import { useLanguage } from "../context/LanguageContext";

const CardProject = ({
  Img,
  Title,
  SlugTitle,
  Description,
  Link: ProjectLink,
  Github: GithubLink,
  imageFit = "cover",
  id,
}) => {
  const { t } = useLanguage();
  const isContain = imageFit === "contain";
  const slugTarget = toSlug(SlugTitle || Title);

  return (
    <div className="group relative w-full h-full">
      <div className="relative h-full flex flex-col overflow-hidden rounded-xl bg-white/90 dark:bg-[#071226] dark:bg-gradient-to-br dark:from-slate-900/90 dark:to-slate-800/90 backdrop-blur-lg border border-blue-200/80 dark:border-white/10 shadow-lg hover:shadow-xl dark:shadow-2xl transition-all duration-300 hover:shadow-blue-500/20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-sky-500/5 to-cyan-500/5 dark:from-blue-500/10 dark:via-sky-500/10 dark:to-cyan-500/10 opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>

        <div className="relative p-5 z-10 flex flex-col flex-grow">
          <div
            className={`relative overflow-hidden rounded-lg ${
              isContain ? "bg-slate-900 dark:bg-slate-950/80 p-2" : ""
            }`}
          >
            <img
              src={Img}
              alt={Title}
              loading="lazy"
              className={`w-full aspect-[16/9] transform group-hover:scale-105 transition-transform duration-500 ${
                isContain ? "object-contain" : "object-cover"
              }`}
            />
          </div>

          <div className="mt-4 space-y-3 flex flex-col flex-grow justify-between">
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-slate-900 dark:bg-gradient-to-r dark:from-white dark:via-blue-100 dark:to-sky-200 dark:bg-clip-text dark:text-transparent">
                {Title}
              </h3>

              <p className="text-slate-600 dark:text-gray-300/80 text-sm leading-relaxed line-clamp-3">
                {Description}
              </p>
            </div>

            <div className="pt-4 flex items-center justify-between gap-2">
              {ProjectLink ? (
                <a
                  href={ProjectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
                >
                  <span className="text-sm font-medium">{t.portfolio.liveDemo}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : GithubLink ? (
                <a
                  href={GithubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 transition-colors duration-200"
                >
                  <Github className="w-4 h-4" />
                  <span className="text-sm font-medium">GitHub</span>
                </a>
              ) : (
                <span className="text-slate-400 dark:text-gray-400 text-xs sm:text-sm">
                  {t.portfolio.projectShowcase}
                </span>
              )}

              {id ? (
                <Link
                  to={`/project/${slugTarget}`}
                  className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 dark:bg-white/5 dark:hover:bg-white/10 dark:text-white/90 transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                >
                  <span className="text-sm font-medium">{t.portfolio.details}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              ) : null}
            </div>
          </div>

          <div className="absolute inset-0 border border-transparent group-hover:border-blue-400/50 dark:group-hover:border-sky-400/50 rounded-xl transition-colors duration-300 -z-50"></div>
        </div>
      </div>
    </div>
  );
};

export default CardProject;
