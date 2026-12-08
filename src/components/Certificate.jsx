import React, { useState } from "react";
import { Modal, IconButton, Box, Backdrop, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FullscreenIcon from "@mui/icons-material/Fullscreen";
import { ExternalLink } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Certificate = ({
  ImgSertif,
  title = "Certificate",
  issuer = "",
  year = "",
  verifyUrl = "",
}) => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <Box component="div" sx={{ width: "100%", height: "100%" }}>
      {/* Card Container */}
      <Box
        onClick={handleOpen}
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 2.5,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          bgcolor: "var(--surface-card)",
          border: "1px solid var(--border-subtle)",
          cursor: "pointer",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "translateY(-4px)",
            borderColor: "rgba(56, 189, 248, 0.55)",
            boxShadow: "0 12px 24px rgba(37, 99, 235, 0.18)",
            "& .overlay": {
              opacity: 1,
            },
            "& .hover-content": {
              transform: "translate(-50%, -50%)",
              opacity: 1,
            },
          },
        }}
      >
        {/* Certificate Image */}
        <Box
          sx={{
            position: "relative",
            bgcolor: "#ffffff",
            aspectRatio: "16/11.3",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <img
            className="certificate-image"
            src={ImgSertif}
            alt={title}
            loading="lazy"
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              objectFit: "contain",
            }}
          />

          {/* Hover Overlay */}
          <Box
            className="overlay"
            sx={{
              position: "absolute",
              inset: 0,
              bgcolor: "rgba(2, 8, 23, 0.58)",
              opacity: 0,
              transition: "opacity 0.3s ease",
              zIndex: 2,
            }}
          >
            <Box
              className="hover-content"
              sx={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -60%)",
                opacity: 0,
                transition: "all 0.35s ease",
                textAlign: "center",
                width: "100%",
                color: "white",
              }}
            >
              <FullscreenIcon sx={{ fontSize: 36, mb: 0.5 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {t.portfolio.viewCertificate}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Compact Card Footer */}
        <div className="p-3.5 flex flex-col justify-between flex-grow bg-white/95 dark:bg-slate-900/80 border-t border-blue-100 dark:border-white/10">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white/95 line-clamp-2 leading-snug">
            {title}
          </h3>
          {(issuer || year) && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 truncate">
              {[issuer, year].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </Box>

      {/* Lightbox Modal */}
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="certificate-modal-title"
        BackdropComponent={Backdrop}
        BackdropProps={{
          timeout: 300,
          sx: {
            backgroundColor: "rgba(2, 8, 23, 0.85)",
            backdropFilter: "blur(5px)",
          },
        }}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 2,
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "auto",
            maxWidth: "90vw",
            maxHeight: "92vh",
            bgcolor: "var(--surface-modal)",
            border: "1px solid var(--border-subtle)",
            borderRadius: 2.5,
            overflow: "hidden",
            outline: "none",
          }}
        >
          <IconButton
            onClick={handleClose}
            aria-label="Close certificate preview"
            sx={{
              position: "absolute",
              right: 12,
              top: 12,
              color: "white",
              bgcolor: "rgba(2, 8, 23, 0.72)",
              zIndex: 1,
              "&:hover": {
                bgcolor: "rgba(2, 8, 23, 0.9)",
                transform: "scale(1.06)",
              },
            }}
            size="medium"
          >
            <CloseIcon sx={{ fontSize: 22 }} />
          </IconButton>

          <img
            src={ImgSertif}
            alt={title}
            style={{
              display: "block",
              maxWidth: "100%",
              maxHeight: "80vh",
              margin: "0 auto",
              objectFit: "contain",
              backgroundColor: "#ffffff",
            }}
          />

          <div className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 border-t border-blue-100 dark:border-white/10 bg-white dark:bg-[#071226]">
            <div>
              <p id="certificate-modal-title" className="text-sm font-semibold text-slate-900 dark:text-white">
                {title}
              </p>
              {(issuer || year) && (
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {[issuer, year].filter(Boolean).join(" · ")}
                </p>
              )}
            </div>
            {verifyUrl && (
              <a
                href={verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:text-blue-800 dark:text-sky-300 dark:hover:text-sky-200 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-white/5 dark:hover:bg-white/10 border border-blue-200 dark:border-white/10 transition-colors"
              >
                <span>{t.portfolio.verifyCredential}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </Box>
      </Modal>
    </Box>
  );
};

export default Certificate;
