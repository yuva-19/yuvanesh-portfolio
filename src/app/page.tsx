
const projects = [
  {
    number: "01",
    title: "Face Recognition & Anti-Spoofing",
    category: "COMPUTER VISION / DEEP LEARNING",
    description:
      "A deep learning facial authentication system combining RetinaFace detection, MobileFaceNet embeddings and anti-spoofing verification. Uses 128-dimensional facial embeddings and cosine similarity for identity verification.",
    technologies: ["Python", "PyTorch", "OpenCV", "RetinaFace", "MobileFaceNet", "DeepFace", "Streamlit"],
    metrics: [
      { value: "0.9701", label: "ROC-AUC" },
      { value: "7.84%", label: "Equal Error Rate" },
    ],
    github:
      "https://github.com/yuva-19/08_NLP/tree/main/45%20%E2%80%94%20APPLE%20FACE%20ID%20%20(FACIAL%20RECOGNITION%20PROJECTS)",
    featured: true,
    status: "COMPLETED",
  },
  {
    number: "02",
    title: "SupplyChainIQ",
    category: "DATA ENGINEERING / BUSINESS INTELLIGENCE",
    description:
      "An end-to-end supply chain analytics platform. Built modular Python ETL pipelines, designed a normalized MySQL database and developed SQL analytics with an interactive Power BI dashboard for business performance insights.",
    technologies: ["Python", "Pandas", "MySQL", "SQL", "SQLAlchemy", "ETL", "Power BI"],
    metrics: [
      { value: "180K+", label: "Order-item Records" },
      { value: "65,752", label: "Distinct Orders" },
    ],
    github:
      "https://github.com/yuva-19/PortFolio-Projects/tree/main/SupplyChainIQ",
    featured: true,
    status: "COMPLETED",
  },
  {
    number: "03",
    title: "Tesla Autopilot Clone",
    category: "COMPUTER VISION / OBJECT DETECTION",
    description:
      "An autonomous-driving perception experiment using YOLO11n and the BDD100K dataset. Explores transfer learning, model fine-tuning and road-object detection across multiple object classes.",
    technologies: ["Python", "PyTorch", "YOLO11n", "OpenCV", "BDD100K", "CUDA"],
    metrics: [],
    github:
      "https://github.com/yuva-19/08_NLP/tree/main/50%20%E2%80%94%20TESLA%20AUTOPILOT%20CLONE%20%E2%80%94%20OBJECT%20DETECTION",
    featured: true,
    status: "COMPLETED",
  },
  {
    number: "04",
    title: "Landmark Recognition",
    category: "DEEP LEARNING / IMAGE CLASSIFICATION",
    description:
      "A geographical landmark image classification project using ResNet50 and PyTorch, with a Streamlit interface for image uploads and top-5 prediction results.",
    technologies: ["Python", "PyTorch", "ResNet50", "Torchvision", "Streamlit"],
    metrics: [],
    github:
      "https://github.com/yuva-19/08_NLP/tree/main/46%20%E2%80%94%20LANDMARK%20RECOGNITION",
    featured: false,
    status: "COMPLETED",
  },
  {
    number: "05",
    title: "CarDekho Car Price Prediction",
    category: "MACHINE LEARNING / REGRESSION",
    description:
      "An end-to-end used-car price prediction system involving exploratory data analysis, feature engineering, regression model comparison and Flask deployment.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Flask"],
    metrics: [],
    github:
      "https://github.com/yuva-19/06_CLASSICAL_MACHINE_LEARNING/tree/main/Projects/01_Cardeko_Car_Price_Prediction",
    featured: false,
    status: "COMPLETED",
  },
  {
    number: "06",
    title: "Tesla Stock Price Forecasting",
    category: "DEEP LEARNING / TIME SERIES",
    description:
      "A PyTorch LSTM forecasting experiment that predicts the next trading day's Tesla closing price using historical time-series data, chronological validation and controlled model experiments.",
    technologies: ["Python", "PyTorch", "LSTM", "Pandas", "Time Series", "CUDA"],
    metrics: [],
    github:
      "https://github.com/yuva-19/07_DEEP_LEARNING/tree/main/43%20%E2%80%94%20PROJECTS/1%20Tesla%20LSTM",
    featured: false,
    status: "COMPLETED",
  },
  {
    number: "07",
    title: "Speech Emotion Recognition",
    category: "AUDIO AI / DEEP LEARNING",
    description:
      "An audio-based emotion classification project using the RAVDESS dataset. Extracting MFCC and Mel spectrogram features with Librosa while experimenting with SVM and CNN models.",
    technologies: ["Python", "Librosa", "MFCC", "NumPy", "Scikit-learn", "PyTorch"],
    metrics: [],
    github:
      "https://github.com/yuva-19/08_NLP/tree/main/49%20%E2%80%94%20SPEECH%20EMOTION%20RECOGNITION",
    featured: false,
    status: "IN PROGRESS",
  },
  {
    number: "08",
    title: "Google Pay Expense Sharing",
    category: "PYTHON / APPLICATION DEVELOPMENT",
    description:
      "A Python expense-sharing application supporting equal and custom expense splitting, balance calculation, suggested payments and persistent transaction history using JSON.",
    technologies: ["Python", "NumPy", "JSON", "PrettyTable"],
    metrics: [],
    github:
      "https://github.com/yuva-19/01_ADVANCED_PYTHON/tree/main/practice%20Mini%20Projects/24.google_pay_expense",
    featured: false,
    status: "COMPLETED",
  },
];


const skillGroups = [
  {
    title: "Programming & Data",
    skills: [
      "Python", "SQL", "NumPy", "Pandas", "PostgreSQL",
      "SQLAlchemy", "ETL","DBMS", "Power BI"
    ],
  },
  {
    title: "Machine Learning",
    skills: [
      "Scikit-learn", "Supervised Learning", "Unsupervised Learning",
      "XGBoost", "Ensemble Methods", "PCA",
      "Feature Engineering", "Cross-Validation",
      "Hyperparameter Tuning"
    ],
  },
  {
    title: "Deep Learning",
    skills: [
      "PyTorch", "CNN", "RNN", "LSTM", "GRU",
      "Transfer Learning", "Attention", "Transformers", "ViT"
    ],
  },
  {
    title: "Natural Language Processing",
    skills: [
      "NLTK", "spaCy", "Hugging Face", "BERT",
      "Text Processing", "Word Embeddings",
      "Tokenization", "NER"
    ],
  },
  {
    title: "Generative AI & LLMs",
    skills: [
      "RAG", "Hybrid Search", "Prompt Engineering",
      "Sentence Transformers", "Semantic Search",
      "FAISS", "ChromaDB", "LangChain", "LlamaIndex"
    ],
  },
  {
    title: "Computer Vision & Audio AI",
    skills: [
      "OpenCV", "TorchVision", "Object Detection",
      "Image Segmentation", "Face Recognition",
      "Librosa", "MFCC", "Log-Mel Spectrograms",
      "Audio Processing"
    ],
  },
  {
    title: "Tools & Deployment",
    skills: [
      "Git", "GitHub", "FastAPI", "Streamlit", "Docker"
    ],
  },
];


const certifications = [
  {
    title: "Artificial Intelligence and Machine Learning",
    issuer: "HCL GUVI",
    url: "https://www.guvi.in/verify-certificate?id=4hKV4e9ux7z75r6140",
  },
  {
    title: "SQL Database Management for Beginners",
    issuer: "HCL GUVI",
    url: "https://www.guvi.in/verify-certificate?id=4U9425R8c75p581CM1",
  },
  {
    title: "Data Analytics Using Python",
    issuer: "NPTEL",
    url: "https://archive.nptel.ac.in/content/noc/NOC24/SEM1/Ecertificates/106/noc24-cs20/Course/NPTEL24CS20S95380363530811174.pdf",
  },
];

const softSkills = [
  "Analytical problem-solving",
  "Technical communication",
  "Adaptability",
  "Team collaboration",
  "Continuous learning",
  "Critical thinking",
];

const languages = [
  { name: "Tamil", level: "Native" },
  { name: "English", level: "Professional working proficiency" },
];

const interests = [
  "Exploring emerging technologies",
  "Calisthenics and fitness",
  "Music and singing",
  "Cooking",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#171717] selection:bg-blue-100 selection:text-blue-900">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-[#fafafa]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#home" className="text-lg font-bold tracking-tight">
            YJ<span className="text-blue-600">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-gray-500 md:flex">
            <a href="#about" className="transition hover:text-blue-600">About</a>
            <a href="#skills" className="transition hover:text-blue-600">Skills</a>
            <a href="#projects" className="transition hover:text-blue-600">Projects</a>
            <a href="#education" className="transition hover:text-blue-600">Education</a>
            <a href="#contact" className="transition hover:text-blue-600">Contact</a>
          </div>

          <a
            href="/Resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-gray-300 px-5 py-2.5 text-xs font-semibold transition hover:border-blue-600 hover:bg-blue-600 hover:text-white"
          >
            Resume ↗
          </a>
        </nav>
      </header>

      {/* HERO */}
      <section id="home" className="mx-auto max-w-7xl px-6 pb-28 pt-24 lg:px-10 lg:pb-36 lg:pt-36">
        <div className="max-w-4xl">
          <div className="mb-9 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gray-500">
              AI / ML Engineer · India
            </p>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-8xl">
            Building intelligent
            <br />
            systems for the
            <br />
            <span className="text-blue-600">real world.</span>
          </h1>

          <p className="mt-9 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
            I&apos;m Yuvanesh J, an Electrical and Electronics Engineering
            graduate focused on AI and Machine Learning, with hands-on project
            experience in Computer Vision, Audio AI, LLM applications and Data Analytics.
          </p>

          <div className="mt-11 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#171717] px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-600"
            >
              Explore Projects <span className="ml-2">↗</span>
            </a>
            <a
              href="/Resume.pdf"
              download="Yuvanesh_Resume.pdf"
              className="rounded-full border border-gray-300 px-7 py-4 text-sm font-semibold transition hover:border-blue-600 hover:text-blue-600"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="mt-20 grid max-w-xl grid-cols-2 gap-8 border-t border-gray-200 pt-8">
            <div>
              <p className="text-2xl font-semibold tracking-tight">08</p>
              <p className="mt-1 text-xs text-gray-500">Featured projects</p>
            </div>
            <div>
              <p className="text-2xl font-semibold tracking-tight">GATE</p>
              <p className="mt-1 text-xs text-gray-500">2026 qualified</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="border-y border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-32">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              01 / About
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Engineering mindset.
              <br />
              AI-driven curiosity.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-8 text-gray-500">
            <p>
              I am an Electrical and Electronics Engineering graduate from
              Kumaraguru College of Technology, focused on applying programming,
              machine learning and analytical problem-solving to practical challenges.
            </p>
            <p>
              My hands-on work spans facial recognition and anti-spoofing,
              speech emotion recognition and an end-to-end supply chain analytics
              platform. I am also developing my knowledge of LLM applications,
              including retrieval-augmented generation and semantic search.
            </p>
            <p>
              I bring an engineering mindset, analytical problem-solving and
              a continuous-learning approach. I am seeking entry-level AI/ML
              opportunities where I can contribute to practical, real-world work.
            </p>

            <div className="grid grid-cols-2 gap-6 border-t border-gray-200 pt-7 sm:grid-cols-3">
              <div>
                <p className="text-sm font-semibold text-gray-900">Education</p>
                <p className="mt-1 text-sm text-gray-500">B.E. Electrical & Electronics</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">College</p>
                <p className="mt-1 text-sm text-gray-500">KCT, Coimbatore</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">CGPA</p>
                <p className="mt-1 text-sm text-gray-500">8.10 / 10</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
            02 / Technical Skills
          </p>
          <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tools of my trade.
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-gray-500">
            Technologies and tools I use to develop machine learning
            applications, process data and build practical engineering solutions.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="rounded-2xl border border-gray-200 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5"
            >
              <p className="text-xs font-semibold text-blue-600">
                0{index + 1}
              </p>
              <h3 className="mt-5 text-lg font-semibold">{group.title}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-medium text-gray-600"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-y border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="mb-16 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
                03 / Selected Work
              </p>
              <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
                Projects & experiments.
              </h2>
              <p className="mt-5 max-w-xl leading-7 text-gray-500">
                A collection of projects exploring machine learning,
                computer vision, audio intelligence and data engineering.
              </p>
            </div>

            <a
              href="https://github.com/yuva-19"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-blue-600 transition hover:text-blue-800"
            >
              Explore all repositories ↗
            </a>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className={`group flex flex-col rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-gray-900/5 sm:p-9 ${
                  project.featured
                    ? "border-gray-300 bg-[#fafafa]"
                    : "border-gray-200 bg-white"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold tracking-widest text-gray-400">
                    PROJECT / {project.number}
                  </span>
                  <span className="rounded-full bg-gray-100 px-3 py-1.5 text-[10px] font-semibold tracking-wider text-gray-500">
                    {project.status}
                  </span>
                </div>

                <p className="mt-8 text-[10px] font-semibold tracking-[0.16em] text-blue-600">
                  {project.category}
                </p>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-5 flex-1 text-sm leading-7 text-gray-500">
                  {project.description}
                </p>

                {project.metrics.length > 0 && (
                  <div className="mt-8 grid grid-cols-2 gap-4 border-y border-gray-200 py-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="text-2xl font-semibold tracking-tight">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md border border-gray-200 px-2.5 py-1.5 text-[10px] font-medium text-gray-500"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-8 border-t border-gray-200 pt-5">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition group-hover:text-blue-600"
                  >
                    View Source Code <span>↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION & ACHIEVEMENTS */}
      <section id="education" className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-16 lg:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              04 / Education
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Academic foundation.
            </h2>

            <div className="mt-10 border-l-2 border-blue-600 pl-7">
              <p className="text-xs font-semibold tracking-wider text-gray-400">
                2022 — 2026
              </p>
              <h3 className="mt-3 text-xl font-semibold">
                Kumaraguru College of Technology
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                Bachelor of Engineering
                <br />
                Electrical and Electronics Engineering
              </p>
              <p className="mt-4 text-sm font-semibold text-blue-600">
                CGPA: 8.10 / 10
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              05 / Achievements
            </p>
            <h2 className="mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Milestones.
            </h2>

            <div className="mt-10 space-y-5">
              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold tracking-wider text-blue-600">
                  GATE 2026
                </p>
                <h3 className="mt-3 text-lg font-semibold">
                  Qualified GATE 2026
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Qualified the Graduate Aptitude Test in Engineering.
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-6">
                <p className="text-xs font-semibold tracking-wider text-blue-600">
                  2025 — 2026
                </p>
                <h3 className="mt-3 text-lg font-semibold">
                  2nd Place — Innovation & Design
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Capstone Project, Kumaraguru College of Technology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="border-y border-gray-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              06 / Certifications
            </p>
            <h2 className="mt-5 text-3xl font-semibold tracking-tight">
              Continuous learning.
            </h2>
          </div>

          <div className="space-y-0">
            {certifications.map((certification, index) => (
              <div
                key={certification.title}
                className="flex items-center gap-5 border-b border-gray-200 py-5 first:pt-0 last:border-0"
              >
                <span className="text-xs font-semibold text-blue-600">
                  0{index + 1}
                </span>
                <div className="flex flex-1 items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {certification.title}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      {certification.issuer}
                    </p>
                  </div>
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noreferrer"
                    className="shrink-0 text-xs font-semibold text-blue-600 transition hover:text-blue-800"
                  >
                    Verify ↗
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOFT SKILLS & LANGUAGES */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Professional strengths
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              How I work.
            </h2>
            <div className="mt-7 flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-medium text-gray-600"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Languages
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">
              Communication.
            </h2>
            <div className="mt-7 space-y-4">
              {languages.map((language) => (
                <div
                  key={language.name}
                  className="flex items-center justify-between border-b border-gray-200 pb-4"
                >
                  <span className="text-sm font-semibold">{language.name}</span>
                  <span className="text-sm text-gray-500">{language.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL INTERESTS */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">
              Beyond the screen
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight">
              A few things I enjoy.
            </h2>
          </div>
          <div className="flex max-w-2xl flex-wrap gap-2">
            {interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full border border-gray-200 bg-white px-4 py-2.5 text-xs font-medium text-gray-500"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-[#171717] text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
            07 / Get in touch
          </p>

          <h2 className="mt-7 max-w-3xl text-5xl font-semibold leading-tight tracking-[-0.045em] sm:text-7xl">
            Let&apos;s build
            <br />
            something meaningful.
          </h2>

          <p className="mt-8 max-w-xl text-base leading-8 text-gray-400">
            I&apos;m open to entry-level opportunities in AI, Machine Learning
            and related engineering roles. If you&apos;re working on something
            interesting, let&apos;s connect.
          </p>

          <p className="mt-8 text-sm text-gray-300">
            Email: yuvanesh.1914@gmail.com
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://www.linkedin.com/in/yuvaneshj/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gray-700 px-7 py-4 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-400"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/yuva-19"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-gray-700 px-7 py-4 text-sm font-semibold transition hover:border-blue-400 hover:text-blue-400"
            >
              GitHub ↗
            </a>
          </div>

          <div className="mt-24 flex flex-col justify-between gap-4 border-t border-gray-800 pt-7 text-xs text-gray-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Yuvanesh J. All rights reserved.</p>
            <p>Designed & built with Next.js and Tailwind CSS.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
