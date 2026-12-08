import React, { useState, useEffect } from "react";
import { Share2, User, Mail, MessageSquare, Send } from "lucide-react";
import SocialLinks from "../components/SocialLinks";
import TechOrbitShowcase from "../components/TechOrbitShowcase";
import Swal from "sweetalert2";
import AOS from "aos";
import "aos/dist/aos.css";
import axios from "axios";
import { profile } from "../data/profile";
import DiaTextReveal from "../components/ui/DiaTextReveal";
import { useLanguage } from "../context/LanguageContext";

const ContactPage = () => {
  const { language, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    AOS.init({
      once: false,
    });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    Swal.fire({
      title: t.contact.swalSendingTitle,
      html: t.contact.swalSendingText,
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    try {
      const formSubmitUrl = `https://formsubmit.co/${profile.email}`;

      const submitData = new FormData();
      submitData.append("name", formData.name);
      submitData.append("email", formData.email);
      submitData.append("message", formData.message);
      submitData.append("_subject", `Pesan Baru dari Portfolio ${profile.name}`);
      submitData.append("_captcha", "false");
      submitData.append("_template", "table");

      await axios.post(formSubmitUrl, submitData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      Swal.fire({
        title: t.contact.swalSuccessTitle,
        text: t.contact.swalSuccessText,
        icon: "success",
        confirmButtonColor: "#2563eb",
        timer: 2000,
        timerProgressBar: true,
      });

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      if (error.request && error.request.status === 0) {
        Swal.fire({
          title: t.contact.swalSuccessTitle,
          text: t.contact.swalSuccessText,
          icon: "success",
          confirmButtonColor: "#2563eb",
          timer: 2000,
          timerProgressBar: true,
        });

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        Swal.fire({
          title: t.contact.swalErrorTitle,
          text: t.contact.swalErrorText,
          icon: "error",
          confirmButtonColor: "#2563eb",
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="px-[5%] sm:px-[5%] lg:px-[10%] bg-slate-50 dark:bg-[#020817] transition-colors duration-300">
      <div className="text-center lg:pt-[5%] pt-10 mb-2 sm:px-0 px-[5%]">
        <h2
          data-aos="fade-down"
          data-aos-duration="1000"
          className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto"
        >
          <DiaTextReveal
            key={`${language}-contact-heading`}
            text={t.contact.heading}
            duration={1.3}
            textColor="var(--accent-primary)"
          />
        </h2>
        <p
          data-aos="fade-up"
          data-aos-duration="1100"
          className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2"
        >
          {t.contact.subtitle}
        </p>
      </div>

      <div
        className="h-auto py-10 flex items-center justify-center 2xl:pr-[3.1%] lg:pr-[3.8%] md:px-0"
        id="Contact"
      >
        <div className="container px-[1%] grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-[45%_55%] 2xl:grid-cols-[35%_65%] gap-12">
          <div className="bg-white/90 dark:bg-[#071226]/80 backdrop-blur-xl border border-blue-200/80 dark:border-blue-500/20 rounded-3xl shadow-xl dark:shadow-2xl p-5 py-10 sm:p-10 transform transition-all duration-500 hover:shadow-blue-500/15">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500 dark:from-[#3b82f6] dark:to-[#38bdf8]">
                  {t.contact.formTitle}
                </h2>
                <p className="text-slate-600 dark:text-gray-400">
                  {t.contact.formSubtitle}
                </p>
              </div>
              <Share2 className="w-10 h-10 text-blue-600 dark:text-sky-400 opacity-60 dark:opacity-50" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div data-aos="fade-up" data-aos-delay="100" className="relative group">
                <User className="absolute left-4 top-4 w-5 h-5 text-slate-400 dark:text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-sky-400 transition-colors" />
                <input
                  type="text"
                  name="name"
                  placeholder={t.contact.namePlaceholder}
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full p-4 pl-12 bg-slate-50 dark:bg-[#0b1933] rounded-xl border border-blue-200/80 dark:border-blue-500/25 placeholder-slate-400 dark:placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-blue-400/60 dark:hover:border-sky-400/40 disabled:opacity-50"
                  required
                />
              </div>
              <div data-aos="fade-up" data-aos-delay="200" className="relative group">
                <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-400 dark:text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-sky-400 transition-colors" />
                <input
                  type="email"
                  name="email"
                  placeholder={t.contact.emailPlaceholder}
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full p-4 pl-12 bg-slate-50 dark:bg-[#0b1933] rounded-xl border border-blue-200/80 dark:border-blue-500/25 placeholder-slate-400 dark:placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-blue-400/60 dark:hover:border-sky-400/40 disabled:opacity-50"
                  required
                />
              </div>
              <div data-aos="fade-up" data-aos-delay="300" className="relative group">
                <MessageSquare className="absolute left-4 top-4 w-5 h-5 text-slate-400 dark:text-gray-400 group-focus-within:text-blue-600 dark:group-focus-within:text-sky-400 transition-colors" />
                <textarea
                  name="message"
                  placeholder={t.contact.messagePlaceholder}
                  value={formData.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className="w-full resize-none p-4 pl-12 bg-slate-50 dark:bg-[#0b1933] rounded-xl border border-blue-200/80 dark:border-blue-500/25 placeholder-slate-400 dark:placeholder-slate-400 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all duration-300 hover:border-blue-400/60 dark:hover:border-sky-400/40 h-[9.9rem] disabled:opacity-50"
                  required
                />
              </div>
              <button
                data-aos="fade-up"
                data-aos-delay="400"
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-[#2563eb] to-[#0ea5e9] text-white py-4 rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <Send className="w-5 h-5" />
                {isSubmitting ? t.contact.sendingBtn : t.contact.sendBtn}
              </button>
            </form>

            <div className="mt-10 pt-6 border-t border-blue-100 dark:border-blue-500/20 flex justify-center">
              <SocialLinks />
            </div>
          </div>

          <div className="bg-white/90 dark:bg-[#071226]/80 backdrop-blur-xl border border-blue-200/80 dark:border-blue-500/20 rounded-3xl p-3 py-3 md:p-8 md:py-8 shadow-xl dark:shadow-2xl transform transition-all duration-500 hover:shadow-blue-500/15 flex">
            <TechOrbitShowcase />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
