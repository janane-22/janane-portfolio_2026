import { useState, useEffect, useRef } from 'react';
import { Award, Mail, MapPin, Linkedin, Github, Code, Database, Layers, Wrench, BookOpen, Globe, Sparkles, Terminal, X, ChevronRight, CheckCircle } from 'lucide-react';

// Navigation Component
const Navbar = () => {
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Experience', 'Contact'];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-sm z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
          JS
        </div>
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setActiveSection(link.toLowerCase())}
              className={`text-sm font-medium transition-colors hover:text-purple-600 ${
                activeSection === link.toLowerCase() ? 'text-purple-600 border-b-2 border-purple-600' : 'text-gray-600'
              }`}
            >
              {link}
            </a>
          ))}
        </div>
        <a
  href="/janane_resume(28-03-2026).pdf"
  download
  className="bg-gradient-to-r from-purple-600 to-blue-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-opacity inline-block"
>
  Download CV
</a>
      </div>
    </nav>
  );
};

// Section Header Component
const SectionHeader = ({ title, subtitle }: { title: string; subtitle: string }) => (
  <div className="text-center mb-12">
    <h2 className="text-4xl font-bold text-gray-800 mb-3">{title}</h2>
    <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-500 mx-auto mb-4 rounded-full"></div>
    <p className="text-gray-500">{subtitle}</p>
  </div>
);

// Fade-in Animation Hook
const useFadeInUp = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
};

// Hero Section
const HeroSection = () => (
  <section id="home" className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-blue-600 flex items-center relative overflow-hidden">
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
    <div className="absolute top-20 right-20 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
    <div className="max-w-6xl mx-auto px-4 py-32 relative z-10">
      <div className="max-w-2xl">
        <span className="inline-block bg-white/20 text-white px-4 py-2 rounded-full text-sm mb-6 backdrop-blur-sm">
          Welcome to my Portfolio
        </span>
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          Hello, I'm Janane S
        </h1>
        <p className="text-xl text-purple-100 mb-6">
          Java • SQL • Linux • Networking • Cloud Learning
        </p>
        <p className="max-w-4xl mx-auto text-center text-purple-100 mb-8 leading-10 text-xl text-justify">
          I am an MCA graduate passionate about technology, problem-solving, and continuous learning.
          I have knowledge in Java, SQL, Linux, Computer Networks, and Web Technologies, along with
          hands-on experience building academic and personal projects.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#contact" className="bg-white text-purple-800 px-6 py-3 rounded-full font-medium hover:bg-purple-50 transition-colors shadow-lg">
            Get In Touch
          </a>
          <a href="#projects" className="border-2 border-white text-white px-6 py-3 rounded-full font-medium hover:bg-white/10 transition-colors">
            View Projects
          </a>
        </div>
        <div className="flex gap-4 mt-8">
          <a href="https://www.linkedin.com/in/janane-sathiyanarayanan-416019359/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
            <Linkedin className="w-5 h-5 text-white" />
          </a>
          <a href="https://github.com/janane-22" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
            <Github className="w-5 h-5 text-white" />
          </a>
        </div>
      </div>
    </div>
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </div>
  </section>
);

// About Section
const AboutSection = () => {
  const aboutRef = useFadeInUp();
  const educationRef = useFadeInUp();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="About Me" subtitle="Get to know more about me and my journey" />

        {/* About Me Content - Centered */}
        <div
          ref={aboutRef.ref}
          className={`max-w-3xl mx-auto text-center mb-16 transition-all duration-700 ${
            aboutRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="max-w-4xl mx-auto text-center mb-16 transition-all duration-1000">
  <div className="space-y-6 text-gray-600 leading-8 text-justify">
    
    <p className="text-xl">
      I am an MCA graduate passionate about technology, problem-solving, and continuous learning. I have knowledge in Java, SQL, Linux, Computer Networks, and Web Technologies, with hands-on experience in academic and personal projects.
    </p>

    <p className="text-xl">
      I am interested in Technical Support, Software Implementation, IT Operations, and Cloud-related technologies. I enjoy understanding how systems work, troubleshooting technical issues, and learning practical technologies used in real-world environments.
    </p>

    <p className="text-xl">
      Currently, I am improving my skills in SQL, Linux, Networking, Cloud Computing, and DevOps fundamentals to expand my technical expertise and career growth.
    </p>

  </div>
</div>
        </div>

        {/* Education Section - Below About Me, Centered */}
        <div
          ref={educationRef.ref}
          className={`max-w-3xl mx-auto transition-all duration-700 delay-200 ${
            educationRef.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">Education</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { degree: 'Master of Computer Applications (MCA)', inst: 'SRM Institute of Science and Technology', date: 'Aug 2024 – May 2026', grade: '9.9 CGPA', color: 'purple' },
              { degree: 'Bachelor of Electronics and Communication', inst: 'SASTRA Deemed University', date: 'Jun 2020 – May 2023', grade: '7.5 CGPA', color: 'blue' },
              { degree: 'Higher Secondary Certificate (HSC)', inst: 'Vellalar Matric Hr Sec School', date: '2019 – 2020', grade: '64%', color: 'purple' },
              { degree: 'Secondary School Leaving Certificate (SSLC)', inst: 'Vellalar Matric Hr Sec School', date: '2017 – 2018', grade: '85.8%', color: 'blue' },
            ].map((edu, idx) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-5 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
                <div className="flex items-start gap-4">
                  <div className={`w-1 h-full rounded-full min-h-[80px] ${edu.color === 'purple' ? 'bg-purple-600' : 'bg-blue-500'}`}></div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">{edu.degree}</p>
                    <p className={`text-sm ${edu.color === 'purple' ? 'text-purple-600' : 'text-blue-500'}`}>{edu.inst}</p>
                    <p className="text-xs text-gray-400 mt-1">{edu.date}</p>
                    <span className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-medium ${edu.color === 'purple' ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-500'}`}>
                      {edu.grade}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Skill Detail Modal
const SkillModal = ({ skill, isOpen, onClose }: { skill: any; isOpen: boolean; onClose: () => void }) => {
  if (!isOpen || !skill) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto shadow-2xl animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center`}>
                <skill.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">{skill.title}</h3>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          <div className="space-y-4">
            {skill.details.map((detail: any, idx: number) => (
              <div key={idx} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-purple-600" />
                  <h4 className="font-semibold text-gray-800">{detail.topic}</h4>
                </div>
                <p className="text-sm text-gray-600 ml-6">{detail.description}</p>
              </div>
            ))}
          </div>

          <button
            onClick={onClose}
            className="w-full mt-6 bg-gradient-to-r from-purple-600 to-blue-500 text-white py-3 rounded-xl font-medium hover:opacity-90 transition-opacity"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

// Skills Section
const SkillsSection = () => {
  const [selectedSkill, setSelectedSkill] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const skills = [
    {
      icon: Code,
      title: 'Programming Languages',
      items: ['Java', 'Python', 'JavaScript'],
      color: 'from-purple-600 to-purple-800',
      details: [
        { topic: 'Java', description: 'OOP concepts, arrays, strings, basic DSA, problem solving' },
        { topic: 'Python', description: 'Basic scripting and project usage' },
        { topic: 'JavaScript', description: 'DOM basics and frontend interaction' },
      ]
    },
    {
      icon: Layers,
      title: 'Frontend',
      items: ['HTML', 'CSS', 'Tailwind CSS', 'React'],
      color: 'from-blue-500 to-blue-700',
      details: [
        { topic: 'HTML & CSS', description: 'Semantic markup, responsive design principles' },
        { topic: 'Tailwind CSS', description: 'Utility-first styling, custom configurations' },
        { topic: 'React', description: 'Component architecture, hooks, state management basics' },
      ]
    },
    {
      icon: Database,
      title: 'Databases',
      items: ['MySQL', 'SQL'],
      color: 'from-purple-600 to-blue-500',
      details: [
        { topic: 'MySQL', description: 'Database creation, management, and optimization' },
        { topic: 'SELECT Queries', description: 'Filtering, sorting, and data retrieval' },
        { topic: 'JOINS', description: 'INNER, LEFT, RIGHT, FULL joins for data combination' },
        { topic: 'GROUP BY & Aggregation', description: 'Data aggregation, HAVING clauses' },
        { topic: 'Subqueries', description: 'Nested queries and common table expressions' },
        { topic: 'Window Functions', description: 'ROW_NUMBER, RANK, PARTITION BY' },
        { topic: 'Database Normalization', description: '1NF, 2NF, 3NF database design principles' },
      ]
    },
    {
      icon: Terminal,
      title: 'Version Control',
      items: ['Git', 'GitHub', 'Vercel', 'GitHub Pages'],
      color: 'from-gray-600 to-gray-800',
      details: [
        { topic: 'Git', description: 'Version control, branching strategies, merge workflows' },
        { topic: 'GitHub', description: 'Repository management, pull requests, code reviews' },
        { topic: 'Vercel', description: 'Frontend deployment, CI/CD pipelines for web apps' },
        { topic: 'GitHub Pages', description: 'Static site hosting and deployment' },
      ]
    },
    {
      icon: Wrench,
      title: 'Tools',
      items: ['VS Code', 'Postman', 'Vercel'],
      color: 'from-blue-500 to-purple-600',
      details: [
        { topic: 'VS Code', description: 'IDE configuration, extensions, debugging' },
        { topic: 'Postman', description: 'API testing, request management, collections' },
        { topic: 'Vercel', description: 'Deployment, environment variables, domains' },
      ]
    },
    {
      icon: Sparkles,
      title: 'AI & Prompt Engineering',
      items: ['LLM Integration', 'Generative AI', 'Prompt Design'],
      color: 'from-purple-600 to-blue-500',
      details: [
        { topic: 'Prompt Engineering', description: 'Prompt design patterns, optimization techniques' },
        { topic: 'LLM Understanding', description: 'Model capabilities, limitations, use cases' },
        { topic: 'AI-Assisted Development', description: 'Code generation, debugging, documentation' },
        { topic: 'Generative AI Tools', description: 'ChatGPT, Claude, AI assistants in workflow' },
      ]
    },
    {
      icon: Globe,
      title: 'OS & Networks',
      items: ['Linux', 'Computer Networks'],
      color: 'from-gray-600 to-blue-500',
      details: [
        { topic: 'Linux Commands', description: 'File management, permissions, process control' },
        { topic: 'Process Management', description: 'System monitoring, process handling' },
        { topic: 'Log Monitoring', description: 'Log analysis, troubleshooting techniques' },
        { topic: 'OSI Model', description: '7-layer network architecture understanding' },
        { topic: 'TCP/IP', description: 'Protocol stack, IP addressing, routing basics' },
        { topic: 'DNS & NAT', description: 'Domain resolution, network address translation' },
        { topic: 'TCP vs UDP', description: 'Transport protocols, use cases, differences' },
      ]
    },
    {
      icon: BookOpen,
      title: 'Other Skills',
      items: ['DSA', 'OOP', 'Troubleshooting'],
      color: 'from-purple-600 to-gray-600',
      details: [
        { topic: 'DSA', description: 'Arrays, linked lists, trees, basic algorithms' },
        { topic: 'OOP Concepts', description: 'Encapsulation, inheritance, polymorphism' },
        { topic: 'Troubleshooting', description: 'Problem identification, debugging, solutions' },
        { topic: 'Problem Solving', description: 'Analytical thinking, approach methodology' },
      ]
    },
  ];

  const openModal = (skill: any) => {
    setSelectedSkill(skill);
    setIsModalOpen(true);
  };

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="Skills" subtitle="A comprehensive overview of my technical skills and competencies" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {skills.map((skill, idx) => (
            <div
              key={idx}
              onClick={() => openModal(skill)}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 border-transparent hover:border-purple-200 hover:scale-105"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <skill.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-gray-800 mb-3 text-sm">{skill.title}</h3>
              <div className="flex flex-wrap gap-2 mb-4">
                {skill.items.map((item, i) => (
                  <span key={i} className="px-2 py-1 bg-purple-50 text-purple-600 rounded-full text-xs">
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1 text-purple-600 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn more</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
      <SkillModal skill={selectedSkill} isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

// Projects Section
const ProjectsSection = () => {
  const projects = [
    {
      title: 'BrightMind – Adaptive AI-Powered CBT Chatbot for Mental Health',
      date: 'Aug 2025 – Oct 2025',
      description: 'Designed and built an accessible AI chatbot that delivers Cognitive Behavioral Therapy (CBT) techniques to support mental wellness, integrating an LLM-based NLP pipeline for intent detection and response generation. Implemented multi-language support and emergency notification system.',
      tech: ['Python', 'React', 'Tailwind CSS', 'REST API', 'NLP'],
    },
    {
      title: 'Smart Detection and Alert System for Electrical Leakage in Floodwater Using IoT',
      date: 'Dec 2025 – Apr 2026',
      description: 'Designed an IoT-based smart monitoring system that continuously detects the presence of electrical current in floodwater and automatically sends alerts with precise GPS location details to electricity board and municipal authorities.',
      tech: ['IoT Sensors', 'Embedded Systems', 'Real-time Alerts', 'GPS'],
    },
    {
      title: 'Tunespace – Music Studio Booking System',
      date: 'May 2025 – Jun 2025',
      description: 'Developed a music studio booking system as internship capstone project, featuring room availability tracking and booking management with responsive design.',
      tech: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="Projects" subtitle="Showcasing my technical projects and implementations" />
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <span className="inline-block px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-full text-xs mb-4">
                {project.date}
              </span>
              <h3 className="font-bold text-gray-800 mb-3 text-lg">{project.title}</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-2 py-1 bg-blue-50 text-blue-600 rounded-full text-xs">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Certifications Section
const CertificationsSection = () => {
  const certs = [
    {
      title: 'SQL (Basic) Certificate',
      issuer: 'HackerRank',
      date: '2025',
      description: 'Demonstrated fundamental SQL skills including query writing, basic joins, and data retrieval operations.',
    },
    {
      title: 'SQL (Intermediate) Certificate',
      issuer: 'HackerRank',
      date: '2025',
      description: 'Advanced SQL proficiency covering complex joins, subqueries, aggregation functions, and database operations.',
    },
    {
      title: 'Full Stack MERN Development Bootcamp',
      issuer: 'Error Makes Clever',
      date: 'Feb 2026',
      description: 'Completed an intensive full-stack bootcamp covering MongoDB, Express.js, React, and Node.js (MERN stack), including REST API development, authentication, and deployment.',
    },
    {
      title: 'Certificate of Excellence – Prompt Engineer',
      issuer: 'Error Makes Clever',
      date: 'Nov 2025',
      description: 'Completed a full Prompt Engineering course; recognised with a Certificate of Excellence for outstanding performance.',
    },
    {
      title: 'Database Management System',
      issuer: 'GreatLearning',
      date: 'N/A',
      description: 'Completed course covering database design principles, SQL fundamentals, and database management concepts.',
    },
    {
      title: 'Java – Collection API',
      issuer: 'MercyTechnologies',
      date: 'N/A',
      description: 'Completed certification in Java Collection API covering lists, sets, maps, queues, and the collections framework.',
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="Certifications" subtitle="Professional certifications and achievements that validate my skills" />
        <div className="grid md:grid-cols-3 gap-6">
          {certs.map((cert, idx) => (
            <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <span className="text-xs text-gray-400">{cert.date}</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">{cert.title}</h3>
              <p className="text-purple-600 text-sm mb-3">{cert.issuer}</p>
              <p className="text-gray-600 text-sm leading-relaxed">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Experience Section
const ExperienceSection = () => (
  <section id="experience" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <SectionHeader title="Experience" subtitle="Professional experience and paper presentations" />

      <div className="mb-12">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Work Experience</h3>
        <div className="bg-gray-50 rounded-xl p-6 shadow-md max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center justify-between mb-2">
            <h4 className="font-bold text-gray-800">Web Development Intern</h4>
            <span className="px-3 py-1 bg-purple-100 text-purple-600 rounded-full text-sm">May - Jun 2025</span>
          </div>
          <div className="flex flex-wrap items-center justify-between mb-4">
            <p className="text-purple-600">Vebbox Software Solution</p>
            <p className="text-gray-400 text-sm">Kumbakonam</p>
          </div>
          <ul className="text-gray-600 text-sm space-y-2 mb-4">
            <li>• Built responsive web pages using HTML, CSS, and JavaScript, gaining practical knowledge of how websites are architected and deployed.</li>
            <li>• Collaborated with the development team following agile workflows; used GitHub for version control and code sharing.</li>
            <li>• Developed Tunespace – a music studio booking system – as the internship capstone project.</li>
          </ul>
          <div className="flex flex-wrap gap-2">
            {['HTML', 'CSS', 'JavaScript', 'GitHub'].map((tech) => (
              <span key={tech} className="px-2 py-1 bg-purple-50 text-purple-600 rounded-full text-xs">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-gray-800 mb-6">Paper Presentations</h3>
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {[
            {
              title: 'BrightMind – Adaptive AI-Powered CBT Chatbot for Mental Health',
              conf: 'ICCSS 2025',
              date: 'October 2025',
              desc: 'Presented project featuring personalised mood tracking, sentiment analysis, and intelligent conversational support using AI-driven techniques.',
            },
            {
              title: 'Intelligent Flood Safety System: Real-Time Current Detection and Alert',
              conf: 'SRM KTR Campus',
              date: 'February 2025',
              desc: 'Presented a research paper on an IoT-based intelligent flood safety system featuring real-time water current detection and automated alert mechanisms.',
            },
          ].map((paper, idx) => (
            <div key={idx} className="bg-gray-50 rounded-xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-500 text-white rounded-full text-xs">
                  {paper.conf}
                </span>
                <span className="text-gray-400 text-sm">{paper.date}</span>
              </div>
              <h4 className="font-bold text-gray-800 mb-2">{paper.title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{paper.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// Contact Section
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

 const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  const subject = `Portfolio Contact from ${formData.name}`;

  const body = `Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}`;

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=sjanane7@gmail.com&su=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  window.open(gmailUrl, "_blank");
};
<button
  type="submit"
  className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
>
  Send Message
</button>
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeader title="Contact" subtitle="Let's connect and discuss opportunities" />
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="space-y-6">
            {[
              { icon: Mail, label: 'Email', value: 'sjanane7@gmail.com' },
              { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/janane-sathiyanarayanan-416019359', link: 'https://www.linkedin.com/in/janane-sathiyanarayanan-416019359/' },
              { icon: Github, label: 'GitHub', value: 'github.com/janane-22', link: 'https://github.com/janane-22' },
              { icon: MapPin, label: 'Location', value: 'Kumbakonam, Tamil Nadu, India' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-md flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{item.label}</p>
                  {item.link ? (
  <a
    href={item.link}
    target="_blank"
    rel="noopener noreferrer"
    className="font-medium text-gray-800 hover:text-purple-600 transition-colors"
  >
    {item.value}
  </a>
) : (
  <p className="font-medium text-gray-800">{item.value}</p>
)}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={handleSubmit} className="bg-white rounded-xl p-8 shadow-md">
            <h3 className="font-bold text-gray-800 mb-6">Send a Message</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-2">Name</label>
                <input
  name="name"
  type="text"
  value={formData.name}
  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-purple-600 transition-colors"
  placeholder="Your name"
  required
/>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Email</label>
                <input
  name="email"
  type="email"
  value={formData.email}
  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-purple-600 transition-colors"
  placeholder="your@email.com"
  required
/>
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-2">Message</label>
                <textarea
  name="message"
  value={formData.message}
  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
  rows={4}
  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-purple-600 transition-colors resize-none"
  placeholder="Your message..."
  required
/>
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-500 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
              >
                Send Message
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => (
  <footer className="bg-gray-800 py-8">
    <div className="max-w-6xl mx-auto px-4 text-center">
      <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent mb-4">
        JS
      </div>
      <p className="text-gray-400 text-sm">© 2026 Janane S. All rights reserved.</p>
      
    </div>
  </footer>
);

// Main App Component
function App() {
  return (
    <div className="font-sans antialiased">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CertificationsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  );
}

export default App;