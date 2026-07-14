import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Loader } from "@/components/Loader";
import { useState } from "react";
import { Database, Network } from "lucide-react";
import heroSignpost from "@/assets/hero-signpost.jpg";
import portrait from "@/assets/tarun-portrait.png";
import work1 from "@/assets/work-1.png";
import work2 from "@/assets/work-2.png";
import work3 from "@/assets/work-3.png";
import work4 from "@/assets/work-4.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const works = [
  { 
    img: work1, 
    title: "edge to cloud RAG", 
    desc: "Designed and developed an Edge-to-Cloud RAG system that intelligently routes user queries between edge devices and the cloud for efficient AI inference. Built a scalable backend using FastAPI, LangChain, ChromaDB, and Qwen (Ollama) to perform semantic search and context-aware response generation from embedded documents. The architecture improves response quality, reduces unnecessary cloud computation, and demonstrates practical implementation of modern Generative AI and vector search technologies.", 
    tag: "RAG / 2026", 
    rotate: "-rotate-2", 
    link: "https://github.com/tarundb2005-create/edge-cloud-rag",
    techStack: [
      { type: 'icon', name: 'python', label: 'Python' },
      { type: 'icon', name: 'fastapi', label: 'FastAPI' },
      { type: 'icon', name: 'langchain', label: 'LangChain' },
      { type: 'icon', name: 'ollama', label: 'Qwen (Ollama)' },
      { type: 'lucide', Icon: Database, label: 'ChromaDB' },
      { type: 'lucide', Icon: Network, label: 'REST API' },
      { type: 'icon', name: 'git', label: 'Git' },
      { type: 'icon', name: 'github', label: 'GitHub' }
    ]
  },
  { 
    img: work2, 
    title: "Trading AI Bot", 
    desc: "Developed an AI-powered automated cryptocurrency trading bot that analyzes real-time market data, technical indicators, and market sentiment to identify trading opportunities. The system uses machine learning models to generate buy, sell, and hold signals while incorporating risk management strategies, portfolio monitoring, and automated trade execution. Built with a scalable backend architecture, the bot is designed for real-time decision-making and continuous market analysis.", 
    tag: "AI BOT / 2026", 
    rotate: "rotate-1", 
    techStack: [
      { type: 'icon', name: 'python', label: 'Python' },
      { type: 'icon', name: 'fastapi', label: 'FastAPI' },
      { type: 'icon', name: 'scikitlearn', label: 'Scikit-learn' },
      { type: 'icon', name: 'tensorflow', label: 'TensorFlow' },
      { type: 'icon', name: 'keras', label: 'Keras' },
      { type: 'icon', name: 'pandas', label: 'Pandas' },
      { type: 'icon', name: 'numpy', label: 'NumPy' },
      { type: 'icon', name: 'redis', label: 'Redis' },
      { type: 'icon', name: 'postgresql', label: 'PostgreSQL' },
      { type: 'icon', name: 'docker', label: 'Docker' },
      { type: 'icon', name: 'github', label: 'GitHub' }
    ]
  },
  { 
    img: work3, 
    title: "ML Stocks Predictor", 
    desc: "Developed a Machine Learning-based Stock Price Prediction System that analyzes historical stock market data and technical indicators to forecast future price movements. The application performs data preprocessing, feature engineering, model training, and predictive analysis to generate actionable insights through an interactive dashboard. Designed with a scalable architecture, it enables real-time market analysis and supports data-driven investment decisions.", 
    tag: "STOCK PREDICTOR / 2025", 
    rotate: "-rotate-1", 
    link: "https://github.com/tarundb2005-create/ML-Stock-Predictor", 
    techStack: [
      { type: 'icon', name: 'python', label: 'Python' },
      { type: 'icon', name: 'fastapi', label: 'FastAPI' },
      { type: 'icon', name: 'scikitlearn', label: 'Scikit-learn' },
      { type: 'icon', name: 'pandas', label: 'Pandas' },
      { type: 'icon', name: 'numpy', label: 'NumPy' },
      { type: 'icon', name: 'plotly', label: 'Plotly' },
      { type: 'icon', name: 'git', label: 'Git' },
      { type: 'icon', name: 'github', label: 'GitHub' }
    ]
  },
  { 
    img: work4, 
    title: "Open Source \nContribution", 
    desc: "Made my first open-source contribution by collaborating on a public GitHub project, following industry-standard workflows such as issue tracking, branch management, code implementation, testing, and pull request submission. This experience strengthened my understanding of collaborative software development, version control, and community-driven development practices.", 
    tag: "OPEN SOURCE / 2023", 
    rotate: "rotate-2", 
    link: "https://github.com/tarundb2005-create/first-contributions", 
    techStack: [
      { type: 'icon', name: 'git', label: 'Git' },
      { type: 'icon', name: 'github', label: 'GitHub' },
      { type: 'icon', name: 'python', label: 'Python' },
      { type: 'icon', name: 'visualstudiocode', label: 'VS Code' }
    ]
  },
];

function Index() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="min-h-screen bg-paper text-ink font-body">
      {loading && <Loader onDone={() => setLoading(false)} />}
      <SmoothScroll />

      {/* NAV */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 md:px-10 py-5 flex items-center justify-between mix-blend-difference text-white">
        <a href="#top" className="font-display font-bold tracking-tight text-sm uppercase">
          TARUN'S PORTFOLIO<span className="text-lime">.</span>
        </a>
        <nav className="hidden md:flex gap-8 text-xs uppercase tracking-widest">
          <a href="#about" className="hover:text-lime transition">About</a>
          <a href="#work" className="hover:text-lime transition">Work</a>
          <a href="#contact" className="hover:text-lime transition">Contact</a>
        </nav>
        <a href="#contact" className="text-xs uppercase tracking-widest hover:text-lime transition">
          Get in touch →
        </a>
      </header>

      {/* HERO */}
      <section id="top" className="relative pt-28 pb-16 px-6 md:px-10">
        <div className="flex justify-between text-primary text-xs uppercase tracking-[0.2em] font-mono mb-8">
          <span>Portfolio</span>
          <span>DESU // WORKS</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-6xl mx-auto"
        >
          <img
            src={heroSignpost}
            alt="Portfolio Graphic Design signpost 3D render"
            width={1600}
            height={1200}
            className="w-full h-auto drop-shadow-2xl"
          />
        </motion.div>

        {/* meta row */}
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 text-primary text-xs uppercase tracking-[0.15em] font-mono">
          <div>
            <div className="opacity-60 mb-1">Created by</div>
            <div className="font-semibold">TARUN DESU BABU</div>
          </div>
          <div>
            <div className="opacity-60 mb-1">GITHUB USERNAME</div>
            <a href="https://github.com/TARUNDB2005-CREATE" className="font-semibold hover:text-lime">TARUNDB2005-CREATE</a>
          </div>
          <div>
            <div className="opacity-60 mb-1">Role</div>
            <div className="font-semibold">AI AND ML SOFTWARE ENGINEER</div>
          </div>
          <div>
            <div className="opacity-60 mb-1">Email</div>
            <a href="mailto:TARUNDB2005@GMAIL.COM" className="font-semibold hover:text-lime break-all">TARUNDB2005@GMAIL.COM</a>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-primary text-primary-foreground py-6 overflow-hidden border-y-2 border-ink">
        <div className="flex whitespace-nowrap marquee-track font-display font-bold text-4xl md:text-6xl uppercase">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-10 pr-10">
              <span>TARUN</span>
              <span className="text-lime">✦</span>
              <span className="text-outline">AI AND ML</span>
              <span className="text-lime">✦</span>
              <span>SOFTWARE</span>
              <span className="text-lime">✦</span>
              <span className="text-outline">STUDENT</span>
              <span className="text-lime">✦</span>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 md:px-10 py-24 md:py-32 max-w-6xl mx-auto">
        <div className="text-primary text-xs uppercase tracking-[0.2em] font-mono mb-10">About Me</div>

        <div className="grid md:grid-cols-12 gap-8 items-start">
          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 relative"
          >
            <div className="relative float-alt bg-white p-3 pb-14 shadow-2xl rotate-3">
              <img
                src={portrait}
                alt="Tarun portrait"
                width={800}
                height={1200}
                loading="lazy"
                className="w-full aspect-[2/3] object-cover object-top grayscale-[15%]"
              />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-ink/70">
                <span>TARUN DESU </span>
                <span className="bg-primary text-primary-foreground px-2 py-1">BIRTHDAY · 2005.01.12</span>
              </div>
            </div>

            {/* sticker */}
            <div className="absolute -top-6 -left-6 w-20 h-20 bg-lime rounded-full grain flex items-center justify-center font-display font-bold text-xs text-ink text-center leading-tight rotate-[-12deg] shadow-lg border-2 border-ink">
              STUDENT<br/>AI AND ML
            </div>
          </motion.div>

          {/* Notebook copy */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-7"
          >
            <div className="relative bg-white p-8 md:p-10 shadow-xl border-l-4 border-primary float-slow">
              <div className="absolute top-0 bottom-0 left-6 w-px bg-red-400/30" />
              <h1 className="font-display text-5xl md:text-7xl font-bold text-primary leading-[0.9] mb-4">
                I'm&nbsp;<br />Tarun&nbsp;
              </h1>
              <div className="inline-block bg-lime px-4 py-2 font-display font-semibold text-ink mb-8 -rotate-1 shadow-md">
                AI AND ML SOFTWARE ENGINEER
              </div>
              <p className="text-base md:text-lg leading-relaxed text-ink/80 mb-4">
                An aspiring <strong className="text-primary">AI & Machine Learning Engineer</strong> and <strong className="text-primary">Software Developer</strong> passionate about building intelligent systems that solve real-world problems. Currently pursuing a Bachelor's degree in <strong className="text-primary">Artificial Intelligence & Data Science</strong>, I continuously expand my expertise in machine learning, deep learning, backend development, and software engineering through hands-on projects and research.
                <br /><br />.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-ink/80">
                I want to contribute in open source — pieces that carry a story and feel
                stubbornly, unmistakably human.
              </p>

              <div className="mt-8 font-hand text-2xl text-primary rotate-[-2deg]">
                — signed with care, D.b Tarun
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="bg-ink text-white px-6 md:px-10 py-24 md:py-32 grain relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-16 flex-wrap gap-4">
            <div>
              <div className="text-lime text-xs uppercase tracking-[0.2em] font-mono mb-4">Selected Work</div>
              <h2 className="font-display text-6xl md:text-8xl font-bold leading-[0.85]">
                Projects<span className="text-lime">.</span>
              </h2>
            </div>
            <div className="text-white/60 max-w-sm text-sm">
              A handful of the things I've made lately — Using the artificial intelligence models integrating in the modern software products
            </div>
          </div>

          <div className="flex flex-col gap-16 md:gap-24">
            {works.map((w, i) => (
              <motion.a
                key={w.title}
                href={w.link || "#"}
                target={w.link ? "_blank" : undefined}
                rel={w.link ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 0.98 }}
                className={`group relative flex flex-col ${i % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"} bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-500 shadow-2xl`}
              >
                <div className={`w-full md:w-1/2 overflow-hidden aspect-video ${i % 2 === 1 ? "md:border-l" : "md:border-r"} border-b md:border-b-0 border-white/10`}>
                  <img
                    src={w.img}
                    alt={w.title}
                    width={1000}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 grayscale-[30%] group-hover:grayscale-0"
                  />
                </div>
                <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-lime mb-6">
                    <span>{w.tag}</span>
                    <span>→ {String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-5xl font-bold mb-6 group-hover:text-lime transition-colors whitespace-pre-line">
                    {w.title}
                  </h3>
                  <p className="text-white/70 text-base md:text-lg leading-relaxed">
                    {w.desc}
                  </p>
                  {w.techStack && w.techStack.length > 0 && (
                    <div className="mt-8 flex flex-wrap gap-5 items-center">
                      {w.techStack.map((tech, idx) => (
                        <div key={idx} title={tech.label} className="opacity-60 group-hover:opacity-100 transition-opacity">
                          {tech.type === 'icon' ? (
                            <img 
                              src={`https://cdn.simpleicons.org/${tech.name}/white`}
                              alt={tech.label}
                              className="h-6 w-auto"
                            />
                          ) : tech.Icon ? (
                            <tech.Icon className="h-6 w-6 text-white" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS strip */}
      <section className="bg-lime text-ink py-16 px-6 md:px-10 border-y-2 border-ink grain">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
          {[
            { n: "01", t: "Edge to cloud RAG", d: "The most demand RAG model that use localhost for retrieval using Langchain , Hugging face , vector database" },
            { n: "02", t: "Trading AI bot", d: "Created for the fintech startup company COINSCANNER to implement the ai auto trading system in thier official website" },
            { n: "03", t: "Open Source", d: "Contributed An Open Source Project called First Contribution " },
          ].map((s) => (
            <div key={s.n}>
              <div className="font-mono text-xs mb-3">// {s.n}</div>
              <div className="font-display text-2xl font-bold mb-2">{s.t}</div>
              <p className="text-ink/70 text-sm leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 md:px-10 py-24 md:py-40 relative overflow-hidden">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-primary text-xs uppercase tracking-[0.2em] font-mono mb-8">Let's Work</div>
          <h2 className="font-display text-6xl md:text-[10rem] font-bold leading-[0.85] text-primary mb-10">
            Say <span className="italic font-hand text-lime-foreground bg-lime px-6 rotate-[-3deg] inline-block">hello</span>
            <br />
            <span className="text-outline">to a story.</span>
          </h2>
          <a
            href="mailto:tarundb2005@gmail.com"
            className="inline-block font-display text-xl md:text-3xl font-semibold underline decoration-lime decoration-8 underline-offset-8 hover:text-primary transition"
          >
            tarundb2005@gmail.com
          </a>

          <div className="mt-16 flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest font-mono text-primary">
            <a href="https://www.linkedin.com/in/tarun-desu-a43226371/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">LINKEDIN ↗</a>
            <span className="opacity-30">/</span>
            <a href="https://www.instagram.com/tarun.desuu/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">INSTAGRAM ↗</a>
            <span className="opacity-30">/</span>
            <a href="https://github.com/tarundb2005-create" target="_blank" rel="noopener noreferrer" className="hover:text-ink">GITHUB ↗</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-ink text-white/70 py-8 px-6 md:px-10 border-t border-white/10">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-between items-center gap-4 font-mono text-[11px] uppercase tracking-widest">
          <span>© 2026 TARUN </span>
          <span>MADE IN HANDS OF TARUN♥</span>
          <a href="#top" className="hover:text-lime">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
