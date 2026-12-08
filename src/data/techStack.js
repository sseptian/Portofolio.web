export const techStackCategories = [
  {
    category: "Data & GIS",
    items: [
      { key: "python", language: "Python" },
      { key: "postgresql", language: "PostgreSQL" },
      { key: "sqlite", language: "SQLite" },
      { key: "powerbi", language: "Power BI" },
      { key: "streamlit", language: "Streamlit" },
      { key: "qgis", language: "QGIS" },
    ],
  },
  {
    category: "Development",
    items: [
      { key: "flutter", language: "Flutter" },
      { key: "dart", language: "Dart" },
      { key: "javascript", language: "JavaScript", iconPath: "/javascript.svg" },
      { key: "htmlcss", language: "HTML & CSS", iconPath: "/html.svg" },
      { key: "nodejs", language: "Node.js", iconPath: "/nodejs.svg" },
      { key: "firebase", language: "Firebase", iconPath: "/firebase.svg" },
      { key: "chartjs", language: "Chart.js" },
      { key: "git", language: "Git & GitHub" },
    ],
  },
  {
    category: "Systems & Design",
    items: [
      { key: "figma", language: "Figma" },
      { key: "bpmn", language: "BPMN" },
      { key: "cobit", language: "COBIT 2019" },
      { key: "togaf", language: "TOGAF" },
    ],
  },
];

export const allTechStacks = techStackCategories.flatMap((group) => group.items);
