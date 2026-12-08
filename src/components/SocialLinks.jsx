import { useEffect } from "react";
import { Linkedin, Github, Mail, ExternalLink } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";

const socialLinks = [
  {
    name: "LinkedIn",
    displayName: "LinkedIn",
    subText: profile.linkedinHandle,
    icon: Linkedin,
    url: profile.linkedin,
    color: "#0A66C2",
    gradient: "from-[#0A66C2] to-[#0077B5]",
    isPrimary: true,
    external: true,
  },
  {
    name: "GitHub",
    displayName: "GitHub",
    subText: profile.githubHandle,
    icon: Github,
    url: profile.github,
    color: "#3b82f6",
    gradient: "from-[#1d4ed8] to-[#2563eb]",
    external: true,
  },
  {
    name: "Email",
    displayName: "Email",
    subText: profile.email,
    icon: Mail,
    url: `mailto:${profile.email}`,
    color: "#0ea5e9",
    gradient: "from-[#2563eb] to-[#38bdf8]",
    external: false,
  },
];

const SocialLinks = () => {
  const { t } = useLanguage();
  const linkedIn = socialLinks.find((link) => link.isPrimary);
  const otherLinks = socialLinks.filter((link) => !link.isPrimary);

  useEffect(() => {
    AOS.init({
      offset: 10,
    });
  }, []);

  return (
    <div className="w-full bg-slate-50/90 dark:bg-[#071226]/90 border border-blue-100 dark:border-blue-500/20 rounded-2xl p-6 py-8 backdrop-blur-xl">
      <h3
        className="text-xl font-semibold text-slate-900 dark:text-white mb-6 flex items-center gap-2"
        data-aos="fade-down"
      >
        <span className="inline-block w-8 h-1 bg-blue-600 dark:bg-sky-500 rounded-full"></span>
        {t.contact.connectTitle}
      </h3>

      <div className="flex flex-col gap-4">
        {/* LinkedIn - Primary Row */}
        <a
          href={linkedIn.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex items-center justify-between p-4 rounded-lg bg-white dark:bg-[#0b1933]/90 border border-blue-100 dark:border-blue-500/20 overflow-hidden hover:border-blue-300 dark:hover:border-sky-400/40 transition-all duration-500 shadow-sm dark:shadow-none"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <div
            className={`absolute inset-0 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r ${linkedIn.gradient}`}
          />

          <div className="relative flex items-center gap-4">
            <div className="relative flex items-center justify-center">
              <div
                className="absolute inset-0 opacity-15 dark:opacity-20 rounded-md transition-all duration-500 group-hover:scale-110 group-hover:opacity-25 dark:group-hover:opacity-30"
                style={{ backgroundColor: linkedIn.color }}
              />
              <div className="relative p-2 rounded-md">
                <linkedIn.icon
                  className="w-6 h-6 transition-all duration-500 group-hover:scale-105"
                  style={{ color: linkedIn.color }}
                />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-lg font-bold pt-[0.2rem] text-slate-800 dark:text-gray-200 tracking-tight leading-none group-hover:text-blue-700 dark:group-hover:text-white transition-colors duration-300">
                {linkedIn.displayName}
              </span>
              <span className="text-sm text-slate-500 dark:text-gray-400 group-hover:text-slate-700 dark:group-hover:text-gray-300 transition-colors duration-300">
                {linkedIn.subText}
              </span>
            </div>
          </div>

          <ExternalLink className="relative w-5 h-5 text-slate-400 dark:text-gray-500 group-hover:text-blue-700 dark:group-hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-1" />

          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
          </div>
        </a>

        {/* Second Row - GitHub & Email */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          {otherLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="group relative flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-[#0b1933]/90 border border-blue-100 dark:border-blue-500/20 overflow-hidden hover:border-blue-300 dark:hover:border-sky-400/40 transition-all duration-500 shadow-sm dark:shadow-none"
              data-aos="fade-up"
              data-aos-delay={200 + index * 100}
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-10 dark:group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r ${link.gradient}`}
              />

              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-15 dark:opacity-20 rounded-lg transition-all duration-500 group-hover:scale-125 group-hover:opacity-25 dark:group-hover:opacity-30"
                  style={{ backgroundColor: link.color }}
                />
                <div className="relative p-2 rounded-lg">
                  <link.icon
                    className="w-5 h-5 transition-all duration-500 group-hover:scale-110"
                    style={{ color: link.color }}
                  />
                </div>
              </div>

              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-slate-800 dark:text-gray-200 group-hover:text-blue-700 dark:group-hover:text-white transition-colors duration-300">
                  {link.displayName}
                </span>
                <span className="text-xs text-slate-500 dark:text-gray-400 truncate group-hover:text-slate-700 dark:group-hover:text-gray-300 transition-colors duration-300">
                  {link.subText}
                </span>
              </div>

              <ExternalLink className="w-4 h-4 text-slate-400 dark:text-gray-500 group-hover:text-blue-700 dark:group-hover:text-white ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-2" />

              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SocialLinks;
