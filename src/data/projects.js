import droughtImg from "../assets/Streamlit-dashboard_kekeringan.png";
import healthGisImg from "../assets/Peta Pesebaran Wabah TBC di Provinsi Banten 3.png";
import tourneyHubImg from "../assets/tourney-hub.png";
import smartTaniSplashImg from "../assets/SmartTani-splash.png";
import smartTaniLoginImg from "../assets/SmartTani login.png";
import smartTaniDashboardImg from "../assets/dashboard.png";
import smartTaniPetaImg from "../assets/peta-akumulasi.png";
import smartTaniIotImg from "../assets/iot.png";
import smartTaniAiImg from "../assets/Asisten-AI.png";
import smartTaniBlockchainImg from "../assets/blockchain.png";
import smartTaniMinigameImg from "../assets/minigame.png";
import smartTaniProfilImg from "../assets/profil.png";
import siKaretImg from "../assets/Sikaret-landing_page.png";

export const projects = [
  {
    id: 1,
    Title: "Indonesian Soil Drought Risk Dashboard (2021–2026)",
    TitleEn: "Indonesian Soil Drought Risk Dashboard (2021-2026)",
    Description:
      "Dashboard web bertema gelap untuk memantau risiko kekeringan tanah di Indonesia selama periode 2021 hingga 2026. Pengunjung bisa menyaring data berdasarkan tahun, musim, kawasan, dan pulau melalui tiga halaman utama: ringkasan KPI dan peta spasial kelembapan tanah per provinsi, perbandingan kondisi antar pulau serta hubungan antar variabel iklim, dan evaluasi performa model prediksi Random Forest beserta tingkat pengaruh tiap fitur.",
    DescriptionEn:
      "A dark-themed analytics dashboard for tracking soil drought risk across Indonesia from 2021 to 2026. Users can filter records by year, season, region, and island across three views: an executive KPI summary with provincial soil moisture maps, inter-island climate comparisons, and a Random Forest prediction evaluation page with feature importance rankings.",
    Img: droughtImg,
    Gallery: [droughtImg],
    imageFit: "cover",
    Link: "https://dashboard-kekeringan-indonesia.streamlit.app/",
    Github: "https://github.com/sseptian/dashboard-kekeringan-indonesia",
    TechStack: [
      "Python",
      "Streamlit",
      "Plotly",
      "Pandas",
      "Scikit-learn",
      "SQLite",
    ],
    Features: [
      "Filter interaktif berdasarkan rentang tahun (2021-2026), musim, kawasan, dan pulau.",
      "Ringkasan KPI harian mencakup kelembapan tanah, suhu udara, curah hujan, neraca air, dan persentase hari berisiko tinggi.",
      "Peta spasial tingkat kekeringan per provinsi dan grafik perbandingan kelembapan tanah antar pulau.",
      "Analisis hubungan antar variabel iklim terhadap risiko kekeringan.",
      "Evaluasi performa model prediksi berbasis Random Forest lengkap dengan feature importance.",
    ],
    FeaturesEn: [
      "Interactive filters across year range (2021-2026), season, region, and island.",
      "Daily KPI summary covering soil moisture, air temperature, rainfall, water balance, and high-risk day share.",
      "Provincial drought risk spatial map paired with an island-by-island soil moisture comparison chart.",
      "Correlation view exploring how climate variables relate to drought risk.",
      "Random Forest model performance metrics with feature importance rankings.",
    ],
  },
  {
    id: 2,
    Title: "Health GIS: Analisis Spasial Layanan Kesehatan Banten",
    TitleEn: "Health GIS: Spatial Analysis of Healthcare Access in Banten",
    Description:
      "Pemetaan berbasis Sistem Informasi Geografis (GIS) untuk melihat seberapa merata sebaran rumah sakit dan Puskesmas dibandingkan dengan jumlah kasus Tuberkulosis (TBC) di Provinsi Banten. Peta klasifikasi empat tingkat kasus ini membantu mengidentifikasi kabupaten dan kota yang beban kasusnya tinggi namun masih kekurangan akses fasilitas kesehatan.",
    DescriptionEn:
      "A GIS mapping study comparing hospital and community clinic (Puskesmas) locations against Tuberculosis (TB) case counts across Banten Province. Using a four-tier classification, the map pinpoints districts and cities with high case loads that still lack adequate healthcare coverage.",
    Img: healthGisImg,
    Gallery: [healthGisImg],
    imageFit: "cover",
    Link: "",
    Github: "",
    TechStack: ["QGIS", "Spatial Analysis", "GIS"],
    Features: [
      "Klasifikasi tingkat sebaran kasus TBC ke dalam empat kategori: Rendah, Sedang, Tinggi, dan Sangat Tinggi.",
      "Overlay titik lokasi Rumah Sakit dan Puskesmas di seluruh wilayah Provinsi Banten.",
      "Identifikasi area dengan kesenjangan akses antara kepadatan kasus dan ketersediaan fasilitas kesehatan.",
      "Layout peta kartografi siap cetak lengkap dengan legenda, skala, grid koordinat, dan peta inset regional.",
    ],
    FeaturesEn: [
      "Four-tier TB case density classification: Low, Moderate, High, and Very High.",
      "Point overlay of hospitals and Puskesmas facilities across Banten Province.",
      "Spatial gap identification between disease burden and nearby healthcare availability.",
      "Print-ready cartographic layout with legend, scale bar, coordinate grid, and regional inset map.",
    ],
  },
  {
    id: 3,
    Title: "TourneyHub (Mobile App Prototype)",
    TitleEn: "TourneyHub (Mobile App Prototype)",
    Description:
      "Prototipe aplikasi mobile untuk membantu pemain game mencari turnamen aktif, mendaftar dalam beberapa langkah, dan memantau jadwal pertandingan dari satu tempat. Rancangannya menekankan navigasi yang ringkas, daftar katalog turnamen yang mudah dipindai, serta alur registrasi yang jelas di layar ponsel.",
    DescriptionEn:
      "A mobile app prototype built to help gamers discover active tournaments, register in a few steps, and track match schedules from one place. The design prioritizes compact navigation, scannable tournament listings, and a clear registration flow on small screens.",
    Img: tourneyHubImg,
    Gallery: [tourneyHubImg],
    imageFit: "contain",
    Link: "",
    Github: "",
    TechStack: ["Flutter", "Dart", "Figma"],
    Features: [
      "Katalog turnamen game dengan informasi jadwal, kategori, dan kuota peserta.",
      "Alur pendaftaran turnamen yang ringkas dan terstruktur untuk pemain maupun tim.",
      "Tampilan jadwal pertandingan agar peserta mudah memantau agenda turnamen.",
      "Navigasi antarmuka mobile yang dirancang terlebih dahulu di Figma sebelum diimplementasikan dengan Flutter.",
    ],
    FeaturesEn: [
      "Game tournament catalog displaying schedules, categories, and slot limits.",
      "Streamlined registration flow structured for both solo players and teams.",
      "Match schedule view so participants can follow upcoming tournament rounds easily.",
      "Mobile interface prototyped in Figma prior to Flutter implementation.",
    ],
  },
  {
    id: 4,
    Title: "Smart Tani",
    TitleEn: "Smart Tani",
    Description:
      "Aplikasi mobile pertanian cerdas untuk membantu pengelola greenhouse dan peneliti agronomi memantau kondisi lahan secara langsung. Smart Tani berjalan dengan konsep offline-first berbasis SQLite dan mendukung autentikasi biometrik serta enkripsi lokal, pemetaan lokasi greenhouse di OpenStreetMap, pemantauan sensor suhu, kelembapan, dan cahaya, hingga pencatatan riwayat perawatan dengan simulasi rantai hash SHA-256 dan konsultasi agronomi via Google Gemini AI.",
    DescriptionEn:
      "A smart agriculture mobile app for greenhouse operators and agronomy researchers to monitor field conditions directly. Built offline-first with SQLite, Smart Tani combines biometric login, custom local encryption, OpenStreetMap greenhouse mapping, temperature/humidity/light IoT telemetry, SHA-256 maintenance logs, and agronomy consultation powered by Google Gemini AI.",
    Img: smartTaniSplashImg,
    Gallery: [
      { src: smartTaniSplashImg, label: "Splash Screen", labelEn: "Splash Screen" },
      { src: smartTaniLoginImg, label: "Login", labelEn: "Login" },
      { src: smartTaniDashboardImg, label: "Dashboard", labelEn: "Dashboard" },
      { src: smartTaniPetaImg, label: "Peta Akumulasi", labelEn: "Greenhouse Map" },
      { src: smartTaniIotImg, label: "Monitoring IoT", labelEn: "IoT Monitoring" },
      { src: smartTaniAiImg, label: "Asisten AI", labelEn: "AI Assistant" },
      { src: smartTaniBlockchainImg, label: "Blockchain", labelEn: "Blockchain" },
      { src: smartTaniMinigameImg, label: "Minigame", labelEn: "Minigame" },
      { src: smartTaniProfilImg, label: "Profil", labelEn: "Profile" },
    ],
    imageFit: "contain",
    Link: "",
    Github: "",
    TechStack: [
      "Flutter",
      "Dart",
      "SQLite",
      "Node.js",
      "Express.js",
      "OpenStreetMap",
      "Google Gemini AI",
    ],
    Features: [
      "Autentikasi akun dengan enkripsi kustom, manajemen sesi lokal, serta login biometrik sidik jari atau Face ID.",
      "Penyimpanan offline-first dengan SQLite (10 tabel relasional) yang siap sinkronisasi ke backend REST API Express.",
      "Pemantauan sensor IoT (suhu, kelembapan udara dan tanah, intensitas cahaya) lengkap dengan peringatan notifikasi lokal.",
      "Peta lokasi greenhouse berbasis OpenStreetMap dan GPS, disertai konversi biaya operasional multi-mata uang serta 4 zona waktu.",
      "Asisten konsultasi agronomi berbasis Google Gemini AI, kuis edukasi budidaya, dan log riwayat perawatan berbasis simulasi hash SHA-256.",
    ],
    FeaturesEn: [
      "Account authentication using custom local encryption, session storage, and fingerprint or Face ID biometric login.",
      "Offline-first SQLite storage (10 relational tables) designed to sync with an Express REST API.",
      "IoT sensor monitoring for temperature, air/soil humidity, and light intensity with local threshold alerts.",
      "OpenStreetMap and GPS greenhouse mapping alongside multi-currency cost conversion and 4-timezone logging.",
      "Google Gemini AI agronomy assistant, interactive cultivation quizzes, and SHA-256 maintenance audit logs.",
    ],
  },
  {
    id: 5,
    Title: "Si-Karet",
    TitleEn: "Si-Karet",
    Description:
      "Aplikasi web pembukuan untuk pengelola gudang dan mitra pengepul karet rakyat di Sumatera Selatan. Si-Karet mencatat penyaluran modal panjar (deposit), menghitung timbangan getah karet secara bertahap per angkatan dalam satuan kuintal ke ton, memotong saldo pengepul secara otomatis, dan menyiapkan surat jalan pengiriman truk ke pabrik beserta laporan siap cetak.",
    DescriptionEn:
      "A web ledger application built for rubber warehouse managers and smallholder collectors in South Sumatra. Si-Karet tracks advance cash deposits, totals multi-batch rubber weigh-ins from quintals to tons, deducts collector balances automatically, and generates factory delivery manifests and print-ready reports.",
    Img: siKaretImg,
    Gallery: [siKaretImg],
    imageFit: "cover",
    Link: "https://sikaret-app.web.app/",
    Github: "https://github.com/sseptian/Project-Karet",
    TechStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Firebase",
      "Firestore",
      "Chart.js",
      "SolidJS",
    ],
    Features: [
      "Ringkasan pembukuan kas dan tonase lengkap dengan peringatan saldo menipis atau defisit (kurang bayar).",
      "Manajemen data induk mitra pengepul dan buku kas mutasi deposit dengan mekanisme reversal saldo otomatis saat transaksi diubah atau dibatalkan.",
      "Kalkulator timbangan bertahap per angkatan (kuintal ke ton) dengan pratinjau sisa saldo sebelum transaksi disimpan.",
      "Pencatatan pengiriman pabrik, surat jalan, grafik rekapitulasi Chart.js, serta cetak laporan dengan filter multi-kriteria.",
      "Autentikasi operator berbasis Firebase Auth, sinkronisasi cloud dengan Firestore, dan dukungan penyimpanan lokal.",
    ],
    FeaturesEn: [
      "Cash and tonnage ledger summary with real-time alerts for low or deficit collector balances.",
      "Collector directory and deposit ledger with automatic balance reversal when transactions are edited or deleted.",
      "Multi-batch weigh-in calculator (quintals to tons) showing live remaining balance previews before saving.",
      "Factory shipment tracking, printable delivery manifests, Chart.js summaries, and multi-filter reporting.",
      "Operator authentication via Firebase Auth, cloud sync with Firestore, and local persistence.",
    ],
  },
];

export const getLocalizedProject = (project, language = "id") => {
  const isEn = language === "en";
  return {
    ...project,
    displayTitle: isEn && project.TitleEn ? project.TitleEn : project.Title,
    displayDescription:
      isEn && project.DescriptionEn
        ? project.DescriptionEn
        : project.Description,
    displayFeatures:
      isEn && project.FeaturesEn ? project.FeaturesEn : project.Features || [],
    displayGallery: (
      project.Gallery && project.Gallery.length > 0
        ? project.Gallery
        : [project.Img]
    ).map((item, idx) =>
      typeof item === "string"
        ? { src: item, label: `Screen ${idx + 1}` }
        : {
            src: item.src,
            label:
              isEn && item.labelEn
                ? item.labelEn
                : item.label || `Screen ${idx + 1}`,
          }
    ),
  };
};
