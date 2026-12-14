export const siteConfig = {
  name: "Sarvadnya Yeole",
  role: "Statistics Student | AI/ML Developer",
  location: "Maharashtra, India",
  intro:
    "I am a Statistics student who continues to develop in Python, Machine Learning, Data Science and Software Engineering expertise.",
  availability: "Currently learning, building, and looking for opportunities to grow.",
  email: "sarvadnyayeole.contact@gmail.com",
  github: "https://github.com/SVyeole08",
  linkedin: "https://www.linkedin.com/in/sarvadnyayeole",
  x: "https://x.com/SV_yeole_022",
  resumePath: "/resume.pdf",
  profileImage: "/profile.jpg",
};

export const about = {
  paragraphs: [
    "I am studying a B.Sc. in Statistics and applying this knowledge in my Data Science and AI/ML development.",
    "I enjoy developing my understanding by coding, and then furthering this by both utilising and refining my code. In doing so I continue to develop my programming and software engineering knowledge.",
  ],
};

export const education = [
  {
    title: "B.Sc. Statistics",
    institution:
      "Nanasaheb Y. N. Chavan Arts, Science and Commerce College, Chalisgaon, Maharashtra",
    affiliation:
      "Undergraduate affiliated to Kavayitri Bahinabai Chaudhari North Maharashtra University, Jalgaon.",
    period: "2026 - 2029",
  },
];

export const skills = [
  { category: "Languages", items: ["Python", "SQL", "JavaScript"] },
  {
    category: "Data Analysis & Statistics",
    items: [
      "NumPy",
      "pandas",
      "Matplotlib",
      "Seaborn",
      "Exploratory Data Analysis (EDA)",
      "Statistical Modelling",
    ],
  },
  {
    category: "Machine Learning",
    items: ["scikit-learn", "Regression Algorithms", "Feature Engineering", "StandardScaler", "Model Evaluation"],
  },
  { category: "Back-End", items: ["Flask", "FastAPI", "REST APIs", "SQLAlchemy", "Pydantic"] },
  { category: "Front-End", items: ["HTML", "CSS", "JavaScript"] },
  { category: "Databases", items: ["PostgreSQL", "MySQL", "SQLite"] },
  { category: "Tools & Deployment", items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Render"] },
];

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  stack: string[];
  github: string;
  demo: string;
  docs?: string;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "firewatch",
    title: "FireWatch",
    eyebrow: "Machine Learning · Flask",
    description:
      "ML Web app that analyses the Algerian Forest Fires data set to make predictions for the Fire Weather Index (FWI).",
    stack: ["Python", "Scikit-learn", "Ridge Regression", "Flask", "Render"],
    github: "https://github.com/SVyeole08/FireWatch",
    demo: "https://firewatch-04wt.onrender.com/",
    featured: true,
  },
  {
    slug: "stockroom",
    title: "Stockroom",
    eyebrow: "Backend · FastAPI",
    description:
      "REST API for stock control which uses FastAPI, PostgreSQL and SQLAlchemy. Includes complete CRUD functionality, support for Cross-Origin Resource Sharing (CORS) and Swagger API documentation.",
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Pydantic", "Render"],
    github: "https://github.com/SVyeole08/FastAPI/tree/main/Stockroom",
    docs: "https://fastapi-0sk4.onrender.com/docs",
    demo: "https://fastapi-1-pgri.onrender.com/",
    featured: true,
  },
  {
    slug: "student-performance",
    title: "Student Performance Indicator",
    eyebrow: "Machine Learning · Docker",
    description:
      "Deployed ML web app developed using Python and Flask. Deployment is via a dockerised process.",
    stack: ["Python", "Scikit-learn", "Flask", "Docker", "Gunicorn", "Render"],
    github: "https://github.com/SVyeole08/Student_Performance_Indicator",
    demo: "https://student-performance-indicator-3a1l.onrender.com/",
    featured: true,
  },
];

export const learningNow = [
  { label: "Statistics", detail: "Probability and statistical analysis" },
  { label: "Machine Learning", detail: "Modeling, evaluation and deployment" },
  { label: "Backend", detail: "FastAPI, REST APIs, production patterns" },
  { label: "Engineering", detail: "Docker, Linux, Git, system fundamentals" },
];
