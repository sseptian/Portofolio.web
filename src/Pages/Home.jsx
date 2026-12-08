import React, { useState, useEffect, memo } from "react";
import { Helmet } from "react-helmet-async";
import { Github, Linkedin, Mail, ExternalLink, Sparkles } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { profile } from "../data/profile";
import DiaTextReveal from "../components/ui/DiaTextReveal";
import { useLanguage } from "../context/LanguageContext";

const StatusBadge = memo(({ label }) => (
  <div className="inline-block animate-float lg:mx-0" data-aos="zoom-in" data-aos-delay="400">
    <div className="relative group">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] rounded-full blur opacity-25 dark:opacity-30 group-hover:opacity-50 transition duration-1000"></div>
      <div className="relative px-3 sm:px-4 py-2 rounded-full bg-white/85 dark:bg-black/40 backdrop-blur-xl border border-blue-200/80 dark:border-white/10 shadow-sm dark:shadow-none">
        <span className="bg-gradient-to-r from-blue-700 to-sky-600 dark:from-[#60a5fa] dark:to-[#38bdf8] text-transparent bg-clip-text sm:text-sm text-[0.7rem] font-medium flex items-center">
          <Sparkles className="sm:w-4 sm:h-4 w-3 h-3 mr-2 text-blue-600 dark:text-sky-400" />
          {label}
        </span>
      </div>
    </div>
  </div>
));

const MainTitle = memo(() => (
  <div className="space-y-2" data-aos="fade-up" data-aos-delay="600">
    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
      <span className="relative inline-block">
        <span className="absolute -inset-2 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] blur-2xl opacity-15 dark:opacity-20"></span>
        <span className="relative bg-gradient-to-r from-slate-900 via-blue-900 to-blue-700 dark:from-white dark:via-blue-100 dark:to-sky-200 bg-clip-text text-transparent">
          Septian
        </span>
      </span>
      <br />
      <span className="relative inline-block mt-2">
        <span className="absolute -inset-2 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] blur-2xl opacity-15 dark:opacity-20"></span>
        <span className="relative bg-gradient-to-r from-blue-600 to-sky-500 dark:from-[#3b82f6] dark:to-[#38bdf8] bg-clip-text text-transparent">
          Ambara Jati
        </span>
      </span>
    </h1>
  </div>
));

const TechStack = memo(({ tech }) => (
  <div className="px-4 py-2 hidden sm:block rounded-full bg-white/80 dark:bg-white/5 backdrop-blur-sm border border-blue-200/80 dark:border-blue-400/15 text-sm text-slate-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors shadow-sm dark:shadow-none">
    {tech}
  </div>
));

const CTAButton = memo(({ href, text, icon: Icon }) => (
  <a href={href}>
    <button className="group relative w-[160px]">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1d4ed8] to-[#0284c7] rounded-xl opacity-40 dark:opacity-50 blur-md group-hover:opacity-85 transition-all duration-700"></div>
      <div className="relative h-11 bg-blue-600 dark:bg-[#020817] backdrop-blur-xl rounded-lg border border-blue-500/30 dark:border-white/10 leading-none overflow-hidden">
        <div className="absolute inset-0 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 bg-gradient-to-r from-sky-400/20 to-blue-400/20 dark:from-[#2563eb]/20 dark:to-[#0ea5e9]/20"></div>
        <span className="absolute inset-0 flex items-center justify-center gap-2 text-sm group-hover:gap-3 transition-all duration-300">
          <span className="text-white dark:bg-gradient-to-r dark:from-gray-200 dark:to-white dark:bg-clip-text dark:text-transparent font-medium z-10">
            {text}
          </span>
          <Icon
            className={`w-4 h-4 text-white dark:text-gray-200 ${
              text === "Contact"
                ? "group-hover:translate-x-1"
                : "group-hover:rotate-45"
            } transform transition-all duration-300 z-10`}
          />
        </span>
      </div>
    </button>
  </a>
));

const SocialLink = memo(({ icon: Icon, link, label, external = true }) => (
  <a
    href={link}
    target={external ? "_blank" : undefined}
    rel={external ? "noopener noreferrer" : undefined}
    aria-label={label}
  >
    <button className="group relative p-3" aria-label={label}>
      <div className="absolute inset-0 bg-gradient-to-r from-[#2563eb] to-[#38bdf8] rounded-xl blur opacity-15 dark:opacity-20 group-hover:opacity-40 transition duration-300"></div>
      <div className="relative rounded-xl bg-white/85 dark:bg-black/50 backdrop-blur-xl p-2 flex items-center justify-center border border-blue-200/80 dark:border-white/10 group-hover:border-blue-500/50 dark:group-hover:border-sky-400/30 transition-all duration-300 shadow-sm dark:shadow-none">
        <Icon className="w-5 h-5 text-slate-600 group-hover:text-blue-700 dark:text-gray-400 dark:group-hover:text-white transition-colors" />
      </div>
    </button>
  </a>
));

const TECH_STACK = profile.heroTechStack;
const SOCIAL_LINKS = [
  { icon: Github, link: profile.github, label: "GitHub Profile", external: true },
  { icon: Linkedin, link: profile.linkedin, label: "LinkedIn Profile", external: true },
  { icon: Mail, link: `mailto:${profile.email}`, label: "Send Email", external: false },
];

const Home = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const { language, t } = useLanguage();

  useEffect(() => {
    const initAOS = () => {
      AOS.init({
        once: true,
        offset: 10,
      });
    };

    initAOS();
    window.addEventListener("resize", initAOS);
    return () => window.removeEventListener("resize", initAOS);
  }, []);

  useEffect(() => {
    setIsLoaded(true);
    return () => setIsLoaded(false);
  }, []);

  return (
    <>
      <Helmet>
        <title>{profile.name} | Information Systems Student</title>
        <meta name="description" content={t.about.bio} />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content={`${profile.name} | Information Systems Student`} />
        <meta property="og:description" content={t.hero.description} />
        <meta property="og:type" content="website" />
      </Helmet>

      <div
        className="min-h-screen bg-slate-50 dark:bg-[#020817] transition-colors duration-300 overflow-hidden px-[5%] sm:px-[5%] lg:px-[10%]"
        id="Home"
      >
        <div
          className={`relative z-10 transition-all duration-1000 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="container mx-auto min-h-screen">
            <div className="flex flex-col lg:flex-row items-center justify-center min-h-screen pt-24 pb-10 lg:pt-20 lg:pb-10 md:justify-between gap-8 lg:gap-20">
              {/* Left Column */}
              <div
                className="w-full lg:w-1/2 space-y-6 sm:space-y-8 text-left lg:text-left order-1 lg:order-1 lg:mt-0"
                data-aos="fade-right"
                data-aos-delay="200"
              >
                <div className="space-y-4 sm:space-y-6">
                  <StatusBadge label={t.hero.badge} />
                  <MainTitle />

                  {/* Rotating Headline with DiaTextReveal */}
                  <div className="min-h-[2.25rem] flex items-center" data-aos="fade-up" data-aos-delay="800">
                    <DiaTextReveal
                      key={`${language}-hero-headline`}
                      text={t.hero.headlineWords}
                      repeat={true}
                      repeatDelay={1.6}
                      duration={1.3}
                      startOnView={false}
                      textColor="var(--foreground)"
                      className="text-lg sm:text-xl md:text-2xl font-medium"
                    />
                  </div>

                  {/* Description */}
                  <p
                    className="text-base md:text-lg text-slate-600 dark:text-gray-400 max-w-xl leading-relaxed font-normal dark:font-light"
                    data-aos="fade-up"
                    data-aos-delay="1000"
                  >
                    {t.hero.description}
                  </p>

                  {/* Tech Stack */}
                  <div
                    className="flex flex-wrap gap-3 justify-start"
                    data-aos="fade-up"
                    data-aos-delay="1200"
                  >
                    {TECH_STACK.map((tech, index) => (
                      <TechStack key={index} tech={tech} />
                    ))}
                  </div>

                  {/* CTA Buttons */}
                  <div
                    className="flex flex-row gap-3 w-full justify-start"
                    data-aos="fade-up"
                    data-aos-delay="1400"
                  >
                    <CTAButton href="#Portofolio" text={t.hero.ctaProjects} icon={ExternalLink} />
                    <CTAButton href="#Contact" text={t.hero.ctaContact} icon={Mail} />
                  </div>

                  {/* Social Links */}
                  <div
                    className="hidden sm:flex gap-4 justify-start"
                    data-aos="fade-up"
                    data-aos-delay="1600"
                  >
                    {SOCIAL_LINKS.map((social, index) => (
                      <SocialLink key={index} {...social} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div
                className="w-full py-0 md:py-[10%] sm:py-0 lg:w-1/2 h-[260px] sm:h-[400px] lg:h-[600px] xl:h-[750px] relative flex items-center justify-center order-2 lg:order-2 mt-5 sm:mt-0"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
                data-aos="fade-left"
                data-aos-delay="600"
              >
                <div className="relative w-full opacity-95 dark:opacity-90">
                  <div
                    className={`absolute inset-0 bg-gradient-to-r from-[#2563eb]/15 to-[#38bdf8]/15 rounded-3xl blur-3xl transition-all duration-700 ease-in-out ${
                      isHovering ? "opacity-50 scale-105" : "opacity-20 scale-100"
                    }`}
                  ></div>

                  <div
                    className={`relative lg:left-12 z-10 w-full transform transition-transform duration-500 ${
                      isHovering ? "scale-105" : "scale-100"
                    }`}
                  >
                    <img
                      src="/Animation1.gif"
                      alt="Developer Animation"
                      className={`w-full h-full object-contain transition-all duration-500 ${
                        isHovering
                          ? "scale-[95%] sm:scale-[90%] md:scale-[90%] lg:scale-[90%] rotate-2"
                          : "scale-[90%] sm:scale-[80%] md:scale-[80%] lg:scale-[80%]"
                      }`}
                    />
                  </div>

                  <div
                    className={`absolute inset-0 pointer-events-none transition-all duration-700 ${
                      isHovering ? "opacity-50" : "opacity-20"
                    }`}
                  >
                    <div
                      className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gradient-to-br from-blue-500/15 to-sky-500/15 blur-3xl animate-[pulse_6s_cubic-bezier(0.4,0,0.6,1)_infinite] transition-all duration-700 ${
                        isHovering ? "scale-110" : "scale-100"
                      }`}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default memo(Home);
