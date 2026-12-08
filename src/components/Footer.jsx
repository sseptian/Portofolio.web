import { profile } from "../data/profile";
import { useLanguage } from "../context/LanguageContext";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-50 dark:bg-[#020817] transition-colors duration-300">
      <div className="text-center">
        <hr className="my-3 border-slate-300 dark:border-gray-400 opacity-30 dark:opacity-15 sm:mx-auto lg:my-6 text-center" />
        <span className="block text-sm pb-4 text-slate-600 dark:text-gray-400 text-center">
          © {currentYear}{" "}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline text-blue-700 dark:text-sky-300"
          >
            {profile.name}
          </a>
          . {t.footer.rights}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
