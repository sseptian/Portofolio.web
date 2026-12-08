import React, { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import SwipeableViews from "react-swipeable-views";
import { useTheme } from "@mui/material/styles";
import AppBar from "@mui/material/AppBar";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes } from "lucide-react";
import { projects, getLocalizedProject } from "../data/projects";
import { certificates } from "../data/certificates";
import { techStackCategories } from "../data/techStack";
import DiaTextReveal from "../components/ui/DiaTextReveal";
import { useLanguage } from "../context/LanguageContext";

const ToggleButton = ({ onClick, isShowingMore, seeMoreLabel, seeLessLabel }) => (
  <button
    onClick={onClick}
    className="px-3 py-1.5 text-slate-700 hover:text-blue-700 dark:text-slate-300 dark:hover:text-white text-sm font-medium transition-all duration-300 ease-in-out flex items-center gap-2 bg-white/80 hover:bg-blue-50 dark:bg-white/5 dark:hover:bg-white/10 rounded-md border border-blue-200/80 dark:border-white/10 dark:hover:border-white/20 backdrop-blur-sm group relative overflow-hidden"
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? seeLessLabel : seeMoreLabel}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-transform duration-300 ${
          isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"
        }`}
      >
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500/60 dark:bg-sky-400/60 transition-all duration-300 group-hover:w-full"></span>
  </button>
);

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: { xs: 1, sm: 3 } }}>
          <Typography component="div">{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

export default function FullWidthTabs() {
  const theme = useTheme();
  const { language, t } = useLanguage();
  const [value, setValue] = useState(0);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const toggleShowMore = useCallback((type) => {
    if (type === "projects") {
      setShowAllProjects((prev) => !prev);
    } else {
      setShowAllCertificates((prev) => !prev);
    }
  }, []);

  const displayedProjects = showAllProjects
    ? projects
    : projects.slice(0, initialItems);
  const displayedCertificates = showAllCertificates
    ? certificates
    : certificates.slice(0, initialItems);

  return (
    <div
      className="md:px-[10%] px-[5%] w-full sm:mt-0 mt-[3rem] bg-slate-50 dark:bg-[#020817] transition-colors duration-300 overflow-hidden"
      id="Portofolio"
    >
      {/* Header section */}
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto">
          <DiaTextReveal
            key={`${language}-portfolio-heading`}
            text={t.portfolio.heading}
            duration={1.3}
            textColor="var(--accent-primary)"
          />
        </h2>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          {t.portfolio.subtitle}
        </p>
      </div>

      <Box sx={{ width: "100%" }}>
        <AppBar
          position="static"
          elevation={0}
          sx={{
            bgcolor: "transparent",
            border: "1px solid var(--border-subtle)",
            borderRadius: "20px",
            position: "relative",
            overflow: "hidden",
            "&::before": {
              content: '""',
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "var(--surface-card)",
              backdropFilter: "blur(10px)",
              zIndex: 0,
            },
          }}
          className="md:px-4"
        >
          <Tabs
            value={value}
            onChange={handleChange}
            textColor="primary"
            indicatorColor="primary"
            variant="fullWidth"
            sx={{
              minHeight: "70px",
              "& .MuiTab-root": {
                fontSize: { xs: "0.9rem", md: "1rem" },
                fontWeight: "600",
                color: "var(--tab-text)",
                textTransform: "none",
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                padding: "20px 0",
                zIndex: 1,
                margin: "8px",
                borderRadius: "12px",
                "&:hover": {
                  color: "var(--tab-selected-text)",
                  backgroundColor: "var(--tab-hover-bg)",
                  transform: "translateY(-2px)",
                  "& .lucide": {
                    transform: "scale(1.1) rotate(5deg)",
                  },
                },
                "&.Mui-selected": {
                  color: "var(--tab-selected-text)",
                  background: "var(--tab-selected-bg)",
                  boxShadow: "0 4px 15px -3px rgba(37, 99, 235, 0.2)",
                  "& .lucide": {
                    color: "var(--tab-selected-icon)",
                  },
                },
              },
              "& .MuiTabs-indicator": {
                height: 0,
              },
              "& .MuiTabs-flexContainer": {
                gap: "8px",
              },
            }}
          >
            <Tab
              icon={<Code className="mb-2 w-5 h-5 transition-all duration-300" />}
              label={t.portfolio.tabProjects}
              {...a11yProps(0)}
            />
            <Tab
              icon={<Award className="mb-2 w-5 h-5 transition-all duration-300" />}
              label={t.portfolio.tabCertificates}
              {...a11yProps(1)}
            />
            <Tab
              icon={<Boxes className="mb-2 w-5 h-5 transition-all duration-300" />}
              label={t.portfolio.tabTechStack}
              {...a11yProps(2)}
            />
          </Tabs>
        </AppBar>

        <SwipeableViews
          axis={theme.direction === "rtl" ? "x-reverse" : "x"}
          index={value}
          onChangeIndex={setValue}
        >
          {/* Tab 0: Projects */}
          <TabPanel value={value} index={0} dir={theme.direction}>
            <div className="container mx-auto flex justify-center items-center overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 w-full">
                {displayedProjects.map((project, index) => {
                  const localized = getLocalizedProject(project, language);
                  return (
                    <div
                      key={project.id || index}
                      data-aos={
                        index % 3 === 0
                          ? "fade-up-right"
                          : index % 3 === 1
                          ? "fade-up"
                          : "fade-up-left"
                      }
                      data-aos-duration={index % 3 === 1 ? "1200" : "1000"}
                    >
                      <CardProject
                        Img={localized.Img}
                        Title={localized.displayTitle}
                        SlugTitle={localized.Title}
                        Description={localized.displayDescription}
                        Link={localized.Link}
                        Github={localized.Github}
                        imageFit={localized.imageFit}
                        id={localized.id}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
            {projects.length > initialItems && (
              <div className="mt-6 w-full flex justify-start">
                <ToggleButton
                  onClick={() => toggleShowMore("projects")}
                  isShowingMore={showAllProjects}
                  seeMoreLabel={t.portfolio.seeMore}
                  seeLessLabel={t.portfolio.seeLess}
                />
              </div>
            )}
          </TabPanel>

          {/* Tab 1: Certificates */}
          <TabPanel value={value} index={1} dir={theme.direction}>
            {certificates.length > 0 ? (
              <>
                <div className="container mx-auto flex justify-center items-center overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5 gap-4 w-full">
                    {displayedCertificates.map((certificate, index) => (
                      <div
                        key={certificate.id || index}
                        data-aos={
                          index % 3 === 0
                            ? "fade-up-right"
                            : index % 3 === 1
                            ? "fade-up"
                            : "fade-up-left"
                        }
                        data-aos-duration={index % 3 === 1 ? "1200" : "1000"}
                      >
                        <Certificate
                          ImgSertif={certificate.Img}
                          title={certificate.title}
                          issuer={certificate.issuer}
                          year={certificate.year}
                          verifyUrl={certificate.verifyUrl}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                {certificates.length > initialItems && (
                  <div className="mt-6 w-full flex justify-start">
                    <ToggleButton
                      onClick={() => toggleShowMore("certificates")}
                      isShowingMore={showAllCertificates}
                      seeMoreLabel={t.portfolio.seeMore}
                      seeLessLabel={t.portfolio.seeLess}
                    />
                  </div>
                )}
              </>
            ) : (
              <div className="container mx-auto py-12">
                <div className="max-w-xl mx-auto rounded-2xl bg-white/80 dark:bg-white/5 border border-blue-200 dark:border-white/10 p-8 text-center backdrop-blur-md">
                  <Award className="w-10 h-10 text-blue-600 dark:text-sky-400 mx-auto mb-3 opacity-80" />
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {t.portfolio.emptyCertificatesTitle}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {t.portfolio.emptyCertificatesDesc}
                  </p>
                </div>
              </div>
            )}
          </TabPanel>

          {/* Tab 2: Tech Stack */}
          <TabPanel value={value} index={2} dir={theme.direction}>
            <div className="container mx-auto pb-[5%] space-y-10">
              {techStackCategories.map((group) => (
                <div key={group.category} className="space-y-4">
                  <h3 className="text-lg md:text-xl font-semibold text-slate-800 dark:text-white/90 flex items-center gap-3">
                    <span className="inline-block w-6 h-1 rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8]" />
                    {group.category}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
                    {group.items.map((stack, index) => (
                      <div
                        key={stack.language}
                        data-aos={
                          index % 3 === 0
                            ? "fade-up-right"
                            : index % 3 === 1
                            ? "fade-up"
                            : "fade-up-left"
                        }
                        data-aos-duration={index % 3 === 1 ? "1200" : "1000"}
                      >
                        <TechStackIcon
                          iconKey={stack.key}
                          iconPath={stack.iconPath}
                          Language={stack.language}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </TabPanel>
        </SwipeableViews>
      </Box>
    </div>
  );
}
