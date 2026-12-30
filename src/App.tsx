import { useState } from "react";
import {
  Menu, X, ArrowUpRight, Download, Github, Linkedin, Mail, MapPin,
  GraduationCap, BookOpen, Microscope, Database, Brain, ExternalLink,
  FileText, Users, Code2, Presentation, ChevronRight
} from "lucide-react";

const projects = [
  {
    title: "Early Sepsis Prediction from ICU Lab Values",
    category: "Machine Learning",
    description: "Developed a LightGBM classifier to predict sepsis onset using the first six hours of ICU laboratory data from MIMIC-III. Applied MICE imputation and a time-based split to reduce data leakage.",
    tools: ["LightGBM", "MIMIC-III", "Scikit-learn", "Pandas"],
    link: ""
  },
  {
    title: "Wildfire Severity Prediction",
    category: "Predictive Modelling",
    description: "Built an XGBoost classifier using 55,000 wildfire records. Applied mutual information, VIF, and SHAP to support feature selection and model interpretation.",
    tools: ["XGBoost", "SHAP", "Scikit-learn", "Pandas"],
    link: ""
  },
  {
    title: "NeuraView: Alzheimer's Risk Assessment",
    category: "Medical Imaging",
    description: "Developed an AI-based platform for Alzheimer's risk assessment using MRI brain scans, with CNN-based image classification and a web interface for model predictions.",
    tools: ["TensorFlow", "PyTorch", "OpenCV", "FastAPI", "React"],
    link: "https://devpost.com/"
  },
  {
    title: "MaweshiAI: AI-Powered Livestock Assistant",
    category: "Generative AI",
    description: "Developed a livestock assistant with symptom-based disease detection, preliminary treatment guidance, Vision AI integration, and outbreak reporting features.",
    tools: ["Generative AI", "Vision AI", "Multilingual NLP"],
    link: ""
  }
];

const leadership = [
  {
    role: "Section Leader",
    place: "Stanford University | Code in Place",
    date: "Apr 2026 – Jun 2026",
    detail: "Taught CS106A Python classes to an international cohort of 15+ students, led weekly virtual sessions, and supported hands-on programming exercises."
  },
  {
    role: "Teaching Assistant",
    place: "Department of Information Technology, GCUF",
    date: "Feb 2024 – Jun 2024",
    detail: "Supported Programming Fundamentals lectures for 40+ students and assisted with assignments, quizzes, and laboratory tasks."
  },
  {
    role: "Ambassador",
    place: "ETL Online",
    date: "Oct 2025 – Present",
    detail: "Representing ETL Online, supporting learners, and promoting educational and technical initiatives."
  },
  {
    role: "Management Lead",
    place: "IEEE Computer Society, GCUF Chapter",
    date: "2023 – 2024",
    detail: "Managed and organized university events, seminars, job fairs, and technical workshops."
  },
  {
    role: "Member",
    place: "TechINnovate Society, GCUF",
    date: "2023 – 2025",
    detail: "Assisted in organizing university technology events, workshops, and competitions."
  },
  {
    role: "DSA Moderator & Volunteer",
    place: "iCode Guru",
    date: "2024 – 2026",
    detail: "Moderated Data Structures and Algorithms sessions, helping learners debug and optimize solutions."
  }
];

const skills = [
  ["Programming", "Python", "C++", "C", "JavaScript", "PHP", "SQL"],
  ["AI & Machine Learning", "Machine Learning", "Deep Learning", "Natural Language Processing"],
  ["Python Libraries", "NumPy", "Pandas", "Matplotlib", "Seaborn", "Plotly", "Scikit-learn", "TensorFlow", "Keras", "PyTorch"],
  ["Frameworks", "React.js", "FastAPI", "Streamlit", "Gradio"],
  ["Databases", "MongoDB", "MySQL", "Oracle"],
  ["Tools", "Jupyter Notebook", "Anaconda", "PyCharm", "RStudio", "VS Code", "Git", "GitHub", "Postman", "Power BI"]
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = [
    ["About", "#about"], ["Research", "#research"], ["Projects", "#projects"],
    ["Education", "#education"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]
  ];

  return (
    <>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#home">Muhammad Hamza<span>.</span></a>
          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {nav.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </nav>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">RESEARCH & TECHNOLOGY</p>
              <h1>Muhammad Hamza</h1>
              <h2>Information Technology Graduate<br /><span>Machine Learning & AI</span></h2>
              <p className="hero-text">
                I am an Information Technology graduate from Government College University, Faisalabad.
                My research experience includes machine learning for disease progression prediction
                at the University of Alberta.
              </p>
              <div className="hero-meta">
                <span><MapPin size={16} /> Faisalabad, Pakistan</span>
                <span><GraduationCap size={16} /> CGPA 3.75 / 4.00</span>
                <span>Class rank 3 / 54</span>
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#research">View Research <ArrowUpRight size={16} /></a>
                <a className="button button-outline" href="/Muhammad_Hamza_CV.pdf" download><Download size={16} /> Download CV</a>
              </div>
              <div className="social-links">
                <a href="https://github.com/muhammadhamza76" target="_blank" rel="noreferrer"><Github size={19} /> GitHub</a>
                <a href="https://www.linkedin.com/in/muhammad-hamza76/" target="_blank" rel="noreferrer"><Linkedin size={19} /> LinkedIn</a>
                <a href="mailto:mhamzahamza6969@gmail.com"><Mail size={19} /> Email</a>
              </div>
            </div>
            <div className="profile-column">
              <div className="profile-placeholder" aria-label="Profile photo placeholder">
                <span>MH</span>
              </div>
              <div className="profile-caption">
                <strong>Mitacs Globalink Research Intern</strong>
                <span>University of Alberta · 2026</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-muted" id="about">
          <div className="container narrow">
            <SectionHeading kicker="PROFILE" title="About" />
            <p className="lead">
              I work at the intersection of machine learning, data analysis, and applied research.
              I am interested in developing computational methods for challenging problems in
              healthcare and other scientific domains.
            </p>
            <div className="info-grid">
              <InfoCard icon={<GraduationCap />} title="Academic Background" text="BS in Information Technology, Government College University Faisalabad. CGPA 3.75/4.00, ranked 3rd out of 54 students." />
              <InfoCard icon={<Microscope />} title="Research Experience" text="Mitacs Globalink Research Intern at the University of Alberta, working on MASH progression and clinical outcome prediction." />
              <InfoCard icon={<BookOpen />} title="Teaching" text="Stanford Code in Place Section Leader and Teaching Assistant at Government College University Faisalabad." />
            </div>
          </div>
        </section>

        <section className="section" id="research">
          <div className="container">
            <SectionHeading kicker="RESEARCH" title="Research Experience" />
            <article className="feature-card">
              <div className="feature-icon"><Microscope size={25} /></div>
              <div className="feature-content">
                <div className="item-topline"><span className="tag">Mitacs Globalink Research Internship</span><span className="date">Jul 2026 – Sep 2026</span></div>
                <h3>University of Alberta, Canada</h3>
                <p className="muted">Supervisor: Dr. Ellina Lytvyak</p>
                <ul className="clean-list">
                  <li>Applied machine learning to predict MASH disease progression and clinical outcomes.</li>
                  <li>Analysed longitudinal clinical data and explored time-to-event prediction models.</li>
                  <li>Evaluated predictive modelling approaches through data analysis and literature review.</li>
                </ul>
              </div>
            </article>
            <article className="feature-card presentation-card">
              <div className="feature-icon green"><Presentation size={25} /></div>
              <div className="feature-content">
                <div className="item-topline"><span className="tag tag-green">Research Presentation</span><span className="date">Aug 2026</span></div>
                <h3>Three Minute Thesis (3MT) Presentation</h3>
                <p className="muted">University of Alberta</p>
                <p>Presented “Predicting MASH Progression Using Imaging, Biomarkers & Risk Scores,” discussing machine learning for disease progression prediction.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="section section-muted" id="projects">
          <div className="container">
            <SectionHeading kicker="SELECTED WORK" title="Projects" />
            <div className="project-grid">
              {projects.map((project, i) => (
                <article className="project-card" key={project.title}>
                  <div className="project-number">0{i + 1}</div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tool-list">{project.tools.map(tool => <span key={tool}>{tool}</span>)}</div>
                  {project.link && <a className="text-link" href={project.link} target="_blank" rel="noreferrer">Project platform <ExternalLink size={14} /></a>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="education">
          <div className="container narrow">
            <SectionHeading kicker="ACADEMIC BACKGROUND" title="Education" />
            <article className="education-card">
              <div className="education-icon"><GraduationCap size={25} /></div>
              <div>
                <h3>BS in Information Technology</h3>
                <p className="school">Government College University, Faisalabad</p>
                <p className="muted">December 2022 – July 2026</p>
                <div className="education-stats">
                  <span><strong>3.75 / 4.00</strong> CGPA</span>
                  <span><strong>3 / 54</strong> Class rank</span>
                </div>
              </div>
            </article>
            <article className="thesis-card">
              <p className="eyebrow">UNDERGRADUATE THESIS</p>
              <h3>Text-to-SQL Generation via LLMs using Agentic Retrieval</h3>
              <p className="muted">Advisor: Dr. M. Younas · Co-advisor: Dr. Afzaal Hussain</p>
              <ul className="clean-list">
                <li>Developed an LLM-based system to translate natural language questions into SQL across multiple databases.</li>
                <li>Designed schema-aware retrieval to identify relevant data for query generation.</li>
                <li>Integrated SQL validation and ambiguity detection.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="section section-muted" id="experience">
          <div className="container">
            <SectionHeading kicker="TEACHING & SERVICE" title="Leadership and Teaching" />
            <div className="timeline">
              {leadership.map(item => (
                <article className="timeline-item" key={item.place}>
                  <div className="timeline-dot" />
                  <div className="timeline-main">
                    <div className="timeline-heading">
                      <div><h3>{item.role}</h3><p className="school">{item.place}</p></div>
                      <span className="date">{item.date}</span>
                    </div>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <SectionHeading kicker="TECHNICAL PROFILE" title="Skills" />
            <div className="skills-grid">
              {skills.map(([heading, ...items]) => (
                <article className="skill-card" key={heading}>
                  <h3>{heading}</h3>
                  <div className="tool-list">{items.map(item => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section section-muted" id="contact">
          <div className="container contact-inner">
            <SectionHeading kicker="GET IN TOUCH" title="Contact" />
            <p className="lead">I welcome conversations about research opportunities, doctoral study, and academic collaboration.</p>
            <a className="button button-primary" href="mailto:mhamzahamza6969@gmail.com"><Mail size={17} /> mhamzahamza6969@gmail.com</a>
            <div className="contact-links">
              <a href="https://github.com/muhammadhamza76" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href="https://www.linkedin.com/in/muhammad-hamza76/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href="/Muhammad_Hamza_CV.pdf" target="_blank" rel="noreferrer"><FileText size={17} /> CV (PDF)</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <span>© {new Date().getFullYear()} Muhammad Hamza</span>
          <span>Research · Machine Learning · Technology</span>
          <a href="#home">Back to top <ChevronRight size={14} className="up-icon" /></a>
        </div>
      </footer>
    </>
  );
}

function SectionHeading({ kicker, title }: { kicker: string; title: string }) {
  return <div className="section-heading"><p className="eyebrow">{kicker}</p><h2>{title}</h2></div>;
}

function InfoCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return <article className="info-card"><div className="small-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>;
}

export default App;