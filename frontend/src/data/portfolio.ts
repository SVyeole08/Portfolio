export const siteConfig = {
  name: "Sarvadnya Yeole",
  role: "Statistics Student · AI/ML Builder",
  location: "Maharashtra, India",
  intro:
    "I’m a Statistics student building practical skills across Python, machine learning, data science, and software development.",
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
    "I’m currently pursuing a B.Sc. in Statistics and using that foundation to move deeper into data science and AI/ML.",
    "I like learning by building: taking a concept, turning it into code, deploying it, and then improving it. Along the way I’m also strengthening my programming and software engineering fundamentals.",
  ],
};

export const education = [
  {
    title: "B.Sc. Statistics",
    institution: "North Maharashtra University (KBCNMU)",
    period: "2026 - 2029",
    description: "Building a foundation in statistics, probability, mathematical methods, and data-oriented thinking.",
  },
];

export const skills = [
  { category: "Languages", items: ["Python", "SQL", "JavaScript"] },
  {
    category: "Data Analysis & Statistics",
    items: ["NumPy", "pandas", "Exploratory Data Analysis (EDA)", "Statistical Modelling"],
  },
  {
    category: "Machine Learning",
    items: ["scikit-learn", "Regression Algorithms", "Feature Engineering", "StandardScaler", "Model Evaluation"],
  },
  { category: "Back-End", items: ["Flask", "FastAPI", "REST APIs", "SQLAlchemy", "Pydantic"] },
  { category: "Front-End", items: ["HTML", "CSS", "JavaScript", "React"] },
  { category: "Databases", items: ["PostgreSQL", "SQLite"] },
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
      "A machine learning web application that predicts Fire Weather Index (FWI) using the Algerian Forest Fires dataset.",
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
      "An inventory management REST API built with FastAPI, PostgreSQL, SQLAlchemy, and Pydantic, featuring full CRUD endpoints, CORS support, and Swagger API documentation.",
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
      "A deployed ML prediction application built with Python and Flask, with a containerized deployment workflow.",
    stack: ["Python", "Scikit-learn", "Flask", "Docker", "Gunicorn", "Render"],
    github: "https://github.com/SVyeole08/Student_Performance_Indicator",
    demo: "https://student-performance-indicator-3a1l.onrender.com/",
    featured: true,
  },
];

export const learningNow = [
  { label: "Statistics", detail: "Probability, mathematical statistics, inference" },
  { label: "Machine Learning", detail: "Modeling, evaluation, deployment" },
  { label: "Backend", detail: "FastAPI, REST APIs, production patterns" },
  { label: "Engineering", detail: "Docker, Linux, Git, system fundamentals" },
];
