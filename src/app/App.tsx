import { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Sun,
  Moon,
  Award,
  Trophy,
  BookOpen,
  Code2,
  Database,
  Wrench,
  Globe,
} from 'lucide-react';

// ─── constants ────────────────────────────────────────────────────────────────

const LINKS = {
  linkedin: 'https://www.linkedin.com/in/tejaswinimarupaka/',
  github: 'https://github.com/Tejaswini479',
  email: 'marupakatejaswini99@gmail.com',
};

const NAV_ITEMS = ['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Achievements', 'Contact'];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

// ─── shared components ────────────────────────────────────────────────────────

function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 mb-2">{title}</h2>
      {subtitle && (
        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">{subtitle}</p>
      )}
      <div className="mt-4 w-10 h-0.5 bg-blue-600 dark:bg-blue-500" />
    </div>
  );
}

// ─── navbar ───────────────────────────────────────────────────────────────────

function Navbar({ darkMode, toggleDarkMode }: { darkMode: boolean; toggleDarkMode: () => void }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 shadow-sm'
          : 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollTo('home')}
          className="text-sm font-extrabold tracking-wider text-slate-900 dark:text-slate-50 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
        >
          MT
        </button>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="md:hidden p-2 rounded text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 py-2 flex flex-col">
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              onClick={() => { scrollTo(item.toLowerCase()); setMobileOpen(false); }}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 py-3 text-left border-b border-slate-50 dark:border-slate-800 last:border-0 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

// ─── hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center bg-background pt-16">
      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-widest uppercase text-blue-600 dark:text-blue-400 mb-6">
            Computer Science &amp; Engineering Student
          </p>

          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight leading-[1.06] text-slate-900 dark:text-slate-50 mb-5">MARUPAKA<br /><span className="text-blue-600 dark:text-blue-400">TEJASWINI</span></h1>

          <p className="text-base font-medium text-slate-500 dark:text-slate-400 mb-7">
            Aspiring Software Developer &nbsp;&middot;&nbsp; Web &amp; Database Enthusiast
          </p>

          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-lg">
            Computer Science undergraduate interested in software development, SQL, web development, and database-driven applications. I enjoy building practical software solutions and continuously developing my technical skills.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <button
              onClick={() => scrollTo('projects')}
              className="px-6 py-2.5 text-sm font-semibold bg-blue-600 text-white rounded hover:bg-blue-700 active:bg-blue-800 transition-colors"
            >
              View Projects
            </button>
            <button
              onClick={() => scrollTo('contact')}
              className="px-6 py-2.5 text-sm font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded hover:border-blue-400 hover:text-blue-600 dark:hover:border-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              Contact Me
            </button>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>
            <a
              href={`mailto:${LINKS.email}`}
              className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Mail size={17} />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── about ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section id="about" className="py-20 md:py-24 bg-slate-50 dark:bg-slate-800/30">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading title="About Me" />

        <div className="grid md:grid-cols-5 gap-12">
          <div className="md:col-span-3">
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-5">
              I am a Computer Science Engineering undergraduate at AVN Institute of Engineering &amp; Technology,
              currently pursuing my B.Tech. I am interested in software development, database management, SQL,
              and web technologies.
            </p>
            <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
              I enjoy learning by building practical applications and improving my problem-solving and
              development skills.
            </p>

            <div>
              <p className="text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500 mb-3">
                Soft Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {['Problem-Solving', 'Communication', 'Team Collaboration'].map(s => (
                  <span
                    key={s}
                    className="px-3 py-1 text-xs font-semibold bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-full"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4">
            <p className="text-xs font-bold tracking-widest uppercase text-slate-400 dark:text-slate-500">
              Education
            </p>

            <div className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg p-5 shadow-sm">
              <div className="flex gap-4">
                <div className="mt-0.5 w-9 h-9 flex-shrink-0 rounded bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
                  <BookOpen size={15} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">2023 – 2027</p>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-50 leading-snug mb-1">
                    B.Tech — Computer Science Engineering
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
                    AVN Institute of Engineering &amp; Technology
                  </p>
                  <span className="inline-flex items-center px-2.5 py-0.5 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 text-xs font-bold rounded border border-emerald-100 dark:border-emerald-900">
                    CGPA: 8.42 / 10
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Location', value: 'Hyderabad, India' },
                { label: 'Graduation', value: 'Expected 2027' },
              ].map(item => (
                <div
                  key={item.label}
                  className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg p-4 shadow-sm"
                >
                  <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">{item.label}</p>
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── skills ───────────────────────────────────────────────────────────────────

const SKILL_GROUPS = [
  {
    Icon: Code2,
    label: 'Programming',
    skills: ['Java', 'SQL'],
  },
  {
    Icon: Globe,
    label: 'Web Technologies',
    skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
  },
  {
    Icon: Database,
    label: 'Database',
    skills: ['MySQL', 'Firebase'],
  },
  {
    Icon: BookOpen,
    label: 'Development Concepts',
    skills: ['OOP', 'CRUD Operations', 'Database Management', 'REST APIs'],
  },
  {
    Icon: Wrench,
    label: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-20 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading title="Technical Skills" subtitle="Technologies and concepts I work with." />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_GROUPS.map(g => (
            <div
              key={g.label}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg p-5 shadow-sm hover:border-blue-200 dark:hover:border-blue-800 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-4">
                <g.Icon size={14} className="text-blue-600 dark:text-blue-400 flex-shrink-0" />
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {g.label}
                </h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {g.skills.map(s => (
                  <span
                    key={s}
                    className="px-2.5 py-1 text-sm font-medium bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900 rounded"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── projects ─────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    title: 'Smart Job Portal',
    description:
      'Developed a web-based job portal supporting candidate and recruiter registration, authentication, job posting, and job searching.',
    highlight:
      'Applied object-oriented programming concepts to build maintainable application functionality.',
    tech: ['Java', 'HTML', 'CSS', 'JavaScript', 'MySQL'],
    features: [
      'Candidate and recruiter registration',
      'Authentication & authorization',
      'Job posting and searching',
      'CRUD operations with MySQL',
      'End-to-end application workflow',
    ],
    github: LINKS.github,
  },
  {
    title: 'MediAssist — Smart Medication Reminder System',
    description:
      'Built a mobile application with real-time Firebase synchronization and authentication to help users track medication schedules and reminders.',
    highlight:
      'Implemented reliable background notifications for critical medication event scheduling.',
    tech: ['Flutter', 'Firebase', 'Firestore'],
    features: [
      'Firebase authentication',
      'Real-time Firestore synchronization',
      'Medication schedule tracking',
      'Background notifications',
      'Reminder management',
    ],
    github: LINKS.github,
  },
];

function Projects() {
  return (
    <section id="projects" className="py-20 md:py-24 bg-slate-50 dark:bg-slate-800/30">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Projects"
          subtitle="Practical software projects that demonstrate my development capabilities."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {PROJECTS.map(p => (
            <div
              key={p.title}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg p-6 shadow-sm flex flex-col gap-5 hover:border-blue-200 dark:hover:border-blue-800 transition-colors"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-50 leading-snug mb-2">
                  {p.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{p.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {p.tech.map(t => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-xs font-semibold bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <ul className="space-y-2">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <p className="text-xs text-slate-400 dark:text-slate-500 italic border-l-2 border-blue-200 dark:border-blue-800 pl-3 leading-relaxed">
                {p.highlight}
              </p>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700 mt-auto">
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Github size={14} />
                  View on GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── certifications ───────────────────────────────────────────────────────────

const CERTS = [
  { name: 'Python Essentials 1 & 2', issuer: 'Cisco Networking Academy' },
  { name: 'Get Started with SQL Analytics & BI on Databricks', issuer: 'Databricks | Simplilearn' },
  { name: 'Power BI Fundamentals', issuer: 'SkillUp' },
  { name: 'Generative AI Fundamentals', issuer: 'IBM SkillBuild' },
  { name: 'Software Engineering and Agile Software Development', issuer: '' },
  { name: 'Introduction to NoSQL Databases', issuer: 'Infosys Springboard' },
];

function Certifications() {
  return (
    <section id="certifications" className="py-20 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Certifications & Courses"
          subtitle="Professional development through structured learning programs."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTS.map((cert, i) => (
            <div
              key={i}
              className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-lg p-5 shadow-sm hover:border-blue-200 dark:hover:border-blue-800 transition-colors flex gap-3"
            >
              <div className="mt-0.5 w-8 h-8 flex-shrink-0 rounded bg-blue-50 dark:bg-blue-950 flex items-center justify-center">
                <BookOpen size={13} className="text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug mb-1">
                  {cert.name}
                </p>
                {cert.issuer && (
                  <p className="text-xs text-slate-500 dark:text-slate-400">{cert.issuer}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── achievements ─────────────────────────────────────────────────────────────

const ACHIEVEMENTS = [
  {
    Icon: Award,
    title: "Infosys Springboard Virtual Internship 7.0",
    description:
      "Selected for Infosys Springboard's Virtual Internship 7.0 program — a structured industry mentorship initiative.",
    highlight: false,
    badge: null as string | null,
  },
  {
    Icon: Trophy,
    title: "5th Place — Generative AI Bootcamp & Hackathon",
    description:
      "Secured 5th place and a ₹2,000 consolation prize at the Generative AI Bootcamp & Hackathon organized by IBM, NASSCOM, and SmartBridge.",
    highlight: true,
    badge: "₹2,000 Prize · IBM / NASSCOM / SmartBridge",
  },
  {
    Icon: BookOpen,
    title: "Paper Presentation",
    description:
      "Presented a research paper at Spoorthy Engineering College and Nalla Narasimha Reddy College.",
    highlight: false,
    badge: null as string | null,
  },
];

function Achievements() {
  return (
    <section id="achievements" className="py-20 md:py-24 bg-slate-50 dark:bg-slate-800/30">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Achievements"
          subtitle="Recognition and participation in competitive programs and academic initiatives."
        />

        <div className="flex flex-col gap-4 max-w-3xl">
          {ACHIEVEMENTS.map((item, i) => (
            <div
              key={i}
              className={`flex gap-4 p-6 rounded-lg border shadow-sm transition-colors ${
                item.highlight
                  ? 'bg-blue-600 dark:bg-blue-700 border-blue-700 dark:border-blue-600'
                  : 'bg-white dark:bg-slate-800 border-slate-100 dark:border-slate-700 hover:border-blue-200 dark:hover:border-blue-800'
              }`}
            >
              <div
                className={`mt-0.5 w-10 h-10 flex-shrink-0 rounded flex items-center justify-center ${
                  item.highlight ? 'bg-white/20' : 'bg-blue-50 dark:bg-blue-950'
                }`}
              >
                <item.Icon
                  size={18}
                  className={item.highlight ? 'text-white' : 'text-blue-600 dark:text-blue-400'}
                />
              </div>

              <div>
                <h3
                  className={`text-base font-bold mb-1 ${
                    item.highlight ? 'text-white' : 'text-slate-900 dark:text-slate-50'
                  }`}
                >
                  {item.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    item.highlight ? 'text-blue-100' : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {item.description}
                </p>
                {item.badge && (
                  <span className="inline-flex mt-2.5 px-3 py-1 bg-white/20 text-white text-xs font-bold rounded">
                    {item.badge}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── contact ──────────────────────────────────────────────────────────────────

const CONTACT_ITEMS = [
  {
    Icon: Mail,
    label: 'Email',
    display: LINKS.email,
    href: `mailto:${LINKS.email}`,
    external: false,
  },
  {
    Icon: Linkedin,
    label: 'LinkedIn',
    display: 'linkedin.com/in/tejaswinimarupaka',
    href: LINKS.linkedin,
    external: true,
  },
  {
    Icon: Github,
    label: 'GitHub',
    display: 'github.com/Tejaswini479',
    href: LINKS.github,
    external: true,
  },
];

function Contact() {
  return (
    <section id="contact" className="py-20 md:py-24 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading title="Let's Connect" />

        <div className="max-w-lg">
          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
            I am open to internship opportunities, software development roles, hackathons, and
            opportunities to learn and contribute.
          </p>

          <div className="flex flex-col gap-5 mb-10">
            {CONTACT_ITEMS.map(item => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded bg-blue-50 dark:bg-blue-950 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 dark:group-hover:bg-blue-900 transition-colors">
                  <item.Icon size={16} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">{item.label}</p>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.display}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <a
            href={`mailto:${LINKS.email}`}
            className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded hover:bg-blue-700 transition-colors"
          >
            <Mail size={15} />
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}

// ─── footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-slate-100 dark:border-slate-800 py-10 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6 flex flex-col items-center gap-4 text-center">
        <div>
          <p className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-slate-50">
            MARUPAKA TEJASWINI
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Computer Science Engineering Student
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            <Github size={18} />
          </a>
          <a
            href={LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${LINKS.email}`}
            aria-label="Email"
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors"
          >
            <Mail size={18} />
          </a>
        </div>

        <p className="text-xs text-slate-400 dark:text-slate-500">
          &copy; {new Date().getFullYear()} Marupaka Tejaswini. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

// ─── app ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      setDarkMode(JSON.parse(saved));
    } else {
      setDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
        <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(d => !d)} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Certifications />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}
