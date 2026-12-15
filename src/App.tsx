import { motion } from "framer-motion";
import { ArrowUpRight, ChevronRight, Mail } from "lucide-react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import "./App.css";
import { Header } from "./components/navbar";
import { About } from "./pages/About";
import { Services } from "./pages/Services";

const projects = [
  {
    title: "RentEase",
    subtitle: "Web Platform",
    className: "rentease",
    index: "01",
  },
  {
    title: "Space & Form",
    subtitle: "Interior Design",
    className: "space",
    index: "02",
  },
  {
    title: "Axis Smart Home",
    subtitle: "IoT Dashboard",
    className: "axis",
    index: "03",
  },
  {
    title: "MediAssign",
    subtitle: "Dashboard UI",
    className: "medi",
    index: "04",
  },
];

function Label({ text }: { text: string }) {
  return (
    <motion.div
      className="label"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.15 }}
    >
      {text}
      <span />
    </motion.div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  const parts =
    typeof children === "string" ? children.split("<br />") : [children];
  return (
    <motion.h2
      initial={{ y: 18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55 }}
    >
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 && <br />}
          {part}
        </span>
      ))}
    </motion.h2>
  );
}

function App() {
  return (
    <BrowserRouter>
      <main className="">
        <Header />
        <Routes>
          <Route path="/" element={<Navigate to="/about" replace />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route
            path="/work"
            element={
              <Section
                id="work"
                label="WORK"
                title="PROJECT<br />SHOWCASE."
                content={
                  <div className="project-grid">
                    {projects.map((project, i) => (
                      <motion.article
                        className="project-card"
                        key={project.title}
                        initial={{ opacity: 0, y: 22 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 + i * 0.1 }}
                        whileHover={{ y: -5 }}
                      >
                        <h3>{project.title}</h3>
                        <span>{project.subtitle}</span>
                        <div className={`mockup ${project.className}`}>
                          {project.className === "rentease" && (
                            <>
                              <div className="browser-top">
                                <i />
                                <i />
                                <i />
                              </div>
                              <div className="map-lines">
                                <b />
                                <b />
                                <b />
                              </div>
                              <div className="property">
                                <b />
                                <i />
                                <i />
                              </div>
                            </>
                          )}
                          {project.className === "space" && (
                            <>
                              <div className="brand">
                                <b>
                                  Space &<br />
                                  Form
                                </b>
                                <i />
                              </div>
                              <div className="arch">
                                <i />
                                <b />
                                <em />
                              </div>
                            </>
                          )}
                          {project.className === "axis" && (
                            <>
                              <div className="axis-sidebar" />
                              <div className="axis-head" />
                              <div className="axis-chart">
                                <i />
                                <i />
                                <i />
                                <i />
                                <i />
                              </div>
                              <div className="axis-card">
                                <b />
                                <b />
                                <b />
                              </div>
                            </>
                          )}
                          {project.className === "medi" && (
                            <>
                              <div className="medi-nav" />
                              <div className="medi-main">
                                <b />
                                <i />
                                <i />
                                <i />
                                <i />
                              </div>
                              <div className="medi-side" />
                            </>
                          )}
                        </div>
                        <p>{project.index} — Selected project</p>
                      </motion.article>
                    ))}
                  </div>
                }
              />
            }
          />
          <Route
            path="/contact"
            element={
              <Section
                id="contact"
                label="CONTACT"
                title="START A<br />PROJECT."
                content={
                  <>
                    <p className="intro">
                      Have a project in mind or just want to talk? Send a note
                      and I'll be in touch.
                    </p>
                    <motion.button
                      className="outline-button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Get in touch <ChevronRight size={12} />
                    </motion.button>
                    <div className="contact-box">
                      <form onSubmit={(e) => e.preventDefault()}>
                        <label>
                          <span>NAME</span>
                          <input placeholder="Your name" />
                        </label>
                        <label>
                          <span>EMAIL</span>
                          <input type="email" placeholder="you@example.com" />
                        </label>
                        <label>
                          <span>MESSAGE</span>
                          <textarea placeholder="Tell me about your project" />
                        </label>
                        <motion.button type="submit" whileHover={{ x: 3 }}>
                          Send message <ArrowUpRight size={13} />
                        </motion.button>
                      </form>
                    </div>
                    <div className="socials">
                      <span>Let's connect</span>
                      <div>
                        <a href="#" aria-label="Email">
                          <Mail size={13} />
                        </a>
                        <a href="#" aria-label="LinkedIn">
                          in
                        </a>
                        <a href="#" aria-label="GitHub">
                          gh
                        </a>
                      </div>
                    </div>
                  </>
                }
              />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

function Section({
  id,
  label,
  title,
  content,
}: {
  id: string;
  label: string;
  title: string;
  content: React.ReactNode;
}) {
  return (
    <motion.section
      className="panel"
      id={id}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1 className="panel-name">{label}</h1>
      <div className="panel-content">
        <Label text={label} />
        <SectionTitle>{title}</SectionTitle>
        {content}
      </div>
    </motion.section>
  );
}


export default App;
