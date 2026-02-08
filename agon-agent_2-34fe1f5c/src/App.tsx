import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import { Github, Linkedin, Twitter, ArrowRight, Star } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  category: string;
}

function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const aboutRef = useRef<HTMLElement | null>(null);
  const skillsRef = useRef<HTMLElement | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);
  const experienceRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);

  const scrollToSection = (id: string) => {
    const refs: { [key: string]: React.RefObject<HTMLElement | null> } = {
      about: aboutRef,
      skills: skillsRef,
      projects: projectsRef,
      experience: experienceRef,
      contact: contactRef,
    };

    const targetRef = refs[id];
    if (targetRef?.current) {
      const offset = 80;
      const elementPosition = targetRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    } else if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const projects: Project[] = [
    {
      id: 1,
      title: "NEXCART",
      description: "High-performance e-commerce platform",
      longDescription: "A lightning-fast, fully-featured online marketplace built with Next.js 14 featuring real-time inventory, advanced search with AI recommendations, secure checkout with Stripe, and a beautiful admin dashboard. Handles thousands of products with excellent SEO and performance.",
      image: "/images/project1.jpg",
      tech: ["Next.js", "TypeScript", "Stripe", "Prisma", "Tailwind", "PostgreSQL"],
      liveUrl: "https://nexcart.dev",
      githubUrl: "https://github.com/subhasish/nexcart",
      category: "E-COMMERCE"
    },
    {
      id: 2,
      title: "CHATSPHERE",
      description: "Real-time messaging experience",
      longDescription: "Beautiful real-time messaging app with presence indicators, typing indicators, threaded conversations, media sharing, and end-to-end encryption. Built with Socket.io and a sleek UI that feels native. Supports channels and DMs.",
      image: "/images/project2.jpg",
      tech: ["React", "Node.js", "Socket.io", "MongoDB", "Express", "Tailwind"],
      liveUrl: "https://chatsphere.live",
      githubUrl: "https://github.com/subhasish/chatsphere",
      category: "REAL-TIME"
    },
    {
      id: 3,
      title: "INSIGHTAI",
      description: "Intelligent analytics dashboard",
      longDescription: "Beautiful analytics dashboard for enterprise users with interactive data visualizations, predictive insights powered by machine learning models, custom report builder, and automated insight notifications. Built with real-time data streaming.",
      image: "/images/project3.jpg",
      tech: ["React", "TypeScript", "Recharts", "TensorFlow.js", "Supabase", "Framer Motion"],
      liveUrl: "https://insightai.app",
      githubUrl: "https://github.com/subhasish/insightai",
      category: "DATA & AI"
    },
    {
      id: 4,
      title: "FITTRACK PRO",
      description: "Fitness tracking & coaching",
      longDescription: "Modern fitness companion with beautiful workout planner, progress analytics, social challenges, and AI-powered form correction using device camera. Syncs to Apple Health & Google Fit. Includes a very polished mobile-first interface.",
      image: "/images/project4.jpg",
      tech: ["React Native", "Firebase", "Redux", "TensorFlow", "Expo", "Tailwind"],
      liveUrl: "https://fittrack.pro",
      githubUrl: "https://github.com/subhasish/fittrack",
      category: "HEALTH & FITNESS"
    },
    {
      id: 5,
      title: "CONNECTHUB",
      description: "Social experience platform",
      longDescription: "Minimalist yet powerful social network that focuses on meaningful connections. Features advanced algorithmic feed, stories, live streaming, encrypted private messaging and beautiful community spaces. All built in modern tech.",
      image: "/images/project5.jpg",
      tech: ["Next.js", "Supabase", "TypeScript", "Framer Motion", "PostgreSQL", "Vercel"],
      liveUrl: "https://connecthub.social",
      githubUrl: "https://github.com/subhasish/connecthub",
      category: "SOCIAL"
    }
  ];

  const experiences = [
    {
      role: "Senior Full Stack Developer",
      company: "Vanguard Labs",
      period: "2022 — PRESENT",
      location: "San Francisco, CA",
      description: "Lead a team of 8 engineers building the core platform. Architected microservices system, implemented CI/CD pipelines reducing deployment time by 60%. Introduced TypeScript and Framer Motion to the frontend stack.",
      skills: ["Next.js", "System Design", "Mentorship", "AWS"]
    },
    {
      role: "Full Stack Engineer",
      company: "PixelForge",
      period: "2020 — 2022",
      location: "Remote",
      description: "Developed 6 major product features including real-time collaboration tools and complex data dashboards. Optimized performance of the main product bringing load times down from 4.3s to 680ms.",
      skills: ["React", "Node.js", "PostgreSQL", "Redis"]
    },
    {
      role: "Software Engineer",
      company: "CodeNova",
      period: "2018 — 2020",
      location: "Bangalore, India",
      description: "Started my journey building scalable SaaS products. Contributed to 4 client projects, designed and built their internal developer tools and wrote extensive technical documentation.",
      skills: ["JavaScript", "MongoDB", "Express", "AWS"]
    }
  ];

  const skills = [
    { name: "TypeScript", level: 95, category: "Language", color: "#3178C6" },
    { name: "React / Next.js", level: 94, category: "Framework", color: "#61DAFB" },
    { name: "Node.js", level: 91, category: "Backend", color: "#339933" },
    { name: "PostgreSQL", level: 88, category: "Database", color: "#336791" },
    { name: "Framer Motion", level: 93, category: "Animation", color: "#FF0088" },
    { name: "Tailwind CSS", level: 96, category: "Styling", color: "#38BDF8" },
    { name: "MongoDB", level: 85, category: "Database", color: "#4DB33D" },
    { name: "AWS / Vercel", level: 82, category: "Cloud", color: "#FF9900" },
    { name: "GraphQL", level: 79, category: "API", color: "#E10098" },
    { name: "Docker", level: 77, category: "DevOps", color: "#2496ED" },
  ];

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setSelectedProject(null);
      document.body.style.overflow = 'visible';
    }, 300);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1250));

    setIsSubmitting(false);
    setSubmitSuccess(true);
    
    // Fire confetti
    confetti({
      particleCount: 180,
      spread: 70,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0.1 }
      });
    }, 260);

    // Reset form
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitSuccess(false);
    }, 2250);
  };

  // Active section detection for navbar
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const sectionId = entry.target.id;
            setActiveSection(sectionId);
          }
        });
      },
      { threshold: 0.4, rootMargin: "-80px 0px -40% 0px" }
    );

    const sections = [aboutRef, skillsRef, projectsRef, experienceRef, contactRef];
    
    sections.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-[#0a0a0a] text-white overflow-hidden">
      <Navbar scrollToSection={scrollToSection} activeSection={activeSection} />

      {/* HERO */}
      <section id="hero" className="min-h-screen relative flex items-center justify-center pt-20">
        <div className="absolute inset-0 bg-[radial-gradient(#222_0.8px,transparent_1px)] bg-[length:5px_5px]" />
        
        {/* Dynamic floating elements */}
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-[#00f9ff] rounded-full"
            style={{
              left: `${18 + (i % 4) * 17}%`,
              top: `${22 + Math.floor(i / 3) * 23}%`,
            }}
            animate={{
              y: [0, -28, 0],
              x: [0, (i % 2 === 0 ? 12 : -12), 0],
              opacity: [0.4, 0.9, 0.4],
            }}
            transition={{
              duration: 3.6 + i * 0.1,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

        <div className="relative z-10 max-w-5xl px-6 text-center">
          <div className="inline-flex items-center gap-3 px-5 py-1 rounded-full border border-white/10 mb-6 text-xs tracking-[3px] text-white/60">
            BASED IN THE BAY AREA • AVAILABLE FOR FREELANCE
          </div>

          <h1 className="text-[13vw] md:text-[96px] leading-[0.92] font-semibold tracking-[-6.2px] mb-8">
            SUBHASISH<br />RATH
          </h1>

          <div className="max-w-2xl mx-auto mb-14">
            <p className="text-2xl md:text-[27px] font-light text-white/90 tracking-tight">
              Full Stack Engineer crafting beautiful digital experiences.
            </p>
            <p className="mt-4 text-white/60 text-lg">
              Obsessed with delightful animations and pixel perfect interfaces.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button 
              onClick={() => scrollToSection('projects')}
              className="group flex items-center justify-center gap-3 px-9 py-4 rounded-full border border-white/30 hover:border-white text-sm tracking-[1px] transition-all active:scale-[0.985]"
              whileHover={{ scale: 1.02 }}
            >
              EXPLORE WORK 
              <ArrowRight className="group-hover:translate-x-0.5 transition" />
            </motion.button>
            
            <motion.button 
              onClick={() => scrollToSection('contact')}
              className="group flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-white text-black text-sm tracking-[1px] hover:bg-[#00f9ff]"
              whileHover={{ scale: 1.02 }}
            >
              LET&apos;S TALK
            </motion.button>
          </div>
        </div>

        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs tracking-[3px] text-white/40"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2.1, repeat: Infinity }}
        >
          SCROLL TO BEGIN
          <div className="h-px w-8 bg-white/30" />
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" ref={aboutRef} className="max-w-5xl mx-auto px-6 py-24 md:py-32 border-t border-white/10">
        <div className="grid md:grid-cols-12 gap-x-6 items-center">
          <div className="md:col-span-7">
            <div className="uppercase tracking-[3px] text-xs mb-4 text-[#00f9ff]">CHAPTER I</div>
            <h2 className="text-7xl md:text-[88px] font-semibold tracking-[-4px] leading-none mb-9">
              THE STORY<br />SO FAR
            </h2>
            
            <div className="max-w-[38ch] text-2xl font-light leading-tight text-white/90">
              I build digital products that don&apos;t just function — they inspire awe.
            </div>

            <div className="mt-10 max-w-[46ch] text-[15px] text-white/70 leading-relaxed space-y-6">
              <p>
                My fascination with technology started when I was 14, building my first static website using HTML on my dad&apos;s old Dell laptop. That moment I understood how code could translate an idea into reality — and it has stayed with me ever since.
              </p>
              <p>
                Fast forward a decade, I&apos;ve designed and built delightful experiences for both startups and Fortune 500 brands. I approach every project with a mix of precision engineering and pure creative joy.
              </p>
            </div>
          </div>

          <div className="md:col-span-5 mt-16 md:mt-0">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/3.1] border border-white/10">
              <img 
                src="/images/profile.jpg" 
                alt="Subhasish Rath" 
                className="absolute inset-0 w-full h-full object-cover grayscale-[0.2]" 
              />
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex items-center gap-4">
                  <div className="px-4 py-px text-xs border border-white/40 rounded">INDIA → BAY AREA</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { number: "7", label: "YEARS EXPERIENCE", suffix: "+" },
            { number: "84", label: "PROJECTS SHIPPED", suffix: "" },
            { number: "41", label: "HAPPY CLIENTS", suffix: "" }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 40 }}
              transition={{ delay: index * 0.05 }}
              className="glass border border-white/10 rounded-3xl p-9 flex flex-col justify-between h-56"
            >
              <div className="text-[90px] font-semibold tracking-[-4px] text-white leading-none">{stat.number}<span className="text-4xl align-super text-white/50">{stat.suffix}</span></div>
              <div className="text-sm tracking-[1.5px] text-white/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" ref={skillsRef} className="bg-black py-24 border-t border-white/10 relative">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex justify-between items-end mb-16">
            <div>
              <div className="text-[#00f9ff] tracking-[4px] text-xs mb-3">EXPERTISE</div>
              <h3 className="text-7xl font-semibold tracking-tight">What I Bring</h3>
            </div>
            <div className="hidden md:block text-right max-w-[260px] text-sm text-white/60">Hover over each skill to see how I use it in the real world</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {skills.map((skill, index) => {
              const [progress, setProgress] = useState(0);
              
              return (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.007 }}
                  onHoverStart={() => setProgress(skill.level)}
                  onHoverEnd={() => setProgress(0)}
                  className="group glass rounded-3xl p-9 border border-white/10 flex flex-col hover:border-white/30 transition-all cursor-pointer"
                >
                  <div className="flex justify-between mb-8">
                    <div>
                      <div className="text-xl font-medium tracking-tight">{skill.name}</div>
                      <div className="text-xs text-white/50 mt-px tracking-widest">{skill.category}</div>
                    </div>
                    <div className="font-mono text-xl text-white/70 tabular-nums">{skill.level}</div>
                  </div>

                  <div className="mt-auto relative h-1.5 bg-white/10 rounded overflow-hidden">
                    <motion.div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-[#00f9ff] to-[#00b4b7]" 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" ref={projectsRef} className="max-w-7xl mx-auto px-6 py-24 md:py-32 border-t border-white/10">
        <div className="text-center mb-16">
          <div className="inline text-xs uppercase tracking-[4px] px-4 py-1 border border-white/20 rounded">SELECTED WORK</div>
          <h3 className="mt-6 text-[72px] md:text-[88px] font-semibold tracking-tighter leading-none">Featured Projects</h3>
          <p className="mt-5 text-lg text-white/60 max-w-md mx-auto">Each one was an opportunity to push the boundaries of what interfaces can be.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              onClick={() => openProject(project)}
              whileHover={{ scale: 1.006 }}
              className="group relative rounded-3xl overflow-hidden border border-white/10 aspect-[16/9.4] cursor-pointer bg-zinc-950"
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="absolute inset-0 w-full h-full object-cover transition-all group-hover:scale-[1.085] duration-700" 
              />
              
              <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/90 to-black" />
              
              <div className="absolute bottom-0 p-9 md:p-12 w-full">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="uppercase text-xs tracking-[3px] mb-1 text-white/60">{project.category}</div>
                    <h4 className="text-white text-5xl font-semibold tracking-[-1px]">{project.title}</h4>
                  </div>
                  
                  <div className="opacity-60 group-hover:opacity-100 transition-all">
                    <Star className="w-6 h-6" />
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-sm text-white/70">
                  {project.tech.slice(0, 3).map((t,i) => <span key={i}>• {t}</span>)}
                </div>
              </div>

              <div className="absolute top-8 right-8 px-5 py-1 text-xs border border-white/40 rounded-full opacity-70 group-hover:opacity-100 transition-all">VIEW CASE STUDY →</div>
            </motion.div>
          ))}
        </div>
        
        <div className="text-center mt-16 text-sm text-white/50">CLICK ANY PROJECT TO SEE THE FULL STORY</div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" ref={experienceRef} className="py-24 border-t border-white/10 bg-zinc-950">
        <div className="max-w-4xl mx-auto px-6">
          <div className="uppercase tracking-[4px] text-xs mb-4">JOURNEY</div>
          <h3 className="text-7xl font-semibold tracking-[-3.4px]">Experience</h3>

          <div className="mt-16 relative pl-14">
            <div className="timeline-line" />
            
            {experiences.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative mb-20 last:mb-0"
              >
                <div className="absolute -left-3 top-2 w-6 h-6 rounded-full border-[6px] border-[#00f9ff] bg-black" />
                
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <div className="text-4xl font-medium tracking-tight">{exp.role}</div>
                    <div className="text-xl text-white/70 mt-0.5">{exp.company}</div>
                  </div>
                  
                  <div className="text-sm text-white/50 tracking-[1px] mt-3 md:mt-0 tabular-nums">{exp.period}</div>
                </div>
                
                <div className="max-w-[58ch] text-[15px] text-white/80 leading-relaxed">
                  {exp.description}
                </div>
                
                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs tracking-widest text-white/60">
                  {exp.skills.map((s, i) => (
                    <span key={i} className="px-4 py-px border border-white/20">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" ref={contactRef} className="max-w-4xl mx-auto px-6 py-28 border-t border-white/10">
        <div className="grid md:grid-cols-12 gap-20">
          <div className="md:col-span-5">
            <div className="sticky top-24">
              <div className="uppercase text-xs tracking-[3.5px]">NEXT CHAPTER</div>
              <h3 className="mt-8 text-[72px] leading-none tracking-tight font-semibold">Let&apos;s create<br />something<br />great.</h3>
              
              <div className="mt-8 text-xl leading-snug text-white/90 max-w-xs">
                I&apos;m always interested in new opportunities, interesting projects, and great conversations.
              </div>

              <div className="mt-16 flex flex-col gap-y-3 text-sm">
                {[
                  ["EMAIL", "hello@subhasish.dev"],
                  ["STUDIO", "San Francisco, CA"],
                  ["PHONE", "+1 (415) 900-1123"]
                ].map(([label, value]) => (
                  <a key={label} href={label === 'EMAIL' ? `mailto:${value}` : '#'} className="group flex items-center justify-between border-b border-white/10 pb-3 hover:border-white/40 transition">
                    <span className="text-white/50">{label}</span>
                    <span className="font-mono group-hover:underline">{value}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-9">
              <div>
                <label className="block text-xs tracking-[2px] mb-3">YOUR NAME</label>
                <input 
                  type="text" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleInputChange}
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-4xl placeholder:text-white/30 focus:outline-none" 
                  placeholder="Alex Rivera" 
                />
              </div>
              
              <div>
                <label className="block text-xs tracking-[2px] mb-3">EMAIL ADDRESS</label>
                <input 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange}
                  required
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-4xl placeholder:text-white/30 focus:outline-none" 
                  placeholder="you@awesome.co" 
                />
              </div>
              
              <div>
                <label className="block text-xs tracking-[2px] mb-3">PROJECT BRIEF</label>
                <textarea 
                  name="message" 
                  value={formData.message} 
                  onChange={handleInputChange}
                  required
                  rows={6}
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-4xl placeholder:text-white/30 resize-y focus:outline-none" 
                  placeholder="Looking for someone to help build..." 
                />
              </div>

              <motion.button 
                type="submit"
                disabled={isSubmitting || submitSuccess}
                className="mt-8 w-full py-6 rounded-2xl bg-white text-black font-medium flex items-center justify-center gap-3 hover:bg-[#00f9ff] disabled:bg-white/80 disabled:text-black/70 transition-all"
                whileHover={{ scale: isSubmitting || submitSuccess ? 1 : 1.005 }}
              >
                {submitSuccess ? "MESSAGE SENT ✓" : isSubmitting ? "SENDING..." : "SEND MESSAGE"}
              </motion.button>
            </form>
            
            <div className="flex justify-center gap-8 mt-14 text-white/60">
              <motion.a href="https://twitter.com" target="_blank" whileHover={{ y: -3 }}><Twitter /></motion.a>
              <motion.a href="https://linkedin.com" target="_blank" whileHover={{ y: -3 }}><Linkedin /></motion.a>
              <motion.a href="https://github.com" target="_blank" whileHover={{ y: -3 }}><Github /></motion.a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-white/40 tracking-[1px]">
        © SUBHASISH RATH {new Date().getFullYear()}. ALL RIGHTS PRESERVED.
      </footer>

      <ProjectModal 
        project={selectedProject} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </div>
  );
}

export default App;

