 
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  Download,
  Mail,
  Menu,
  X,
  Code2,
  ExternalLink,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
} from 'lucide-react'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

const skills = [
  {
    title: 'Programming Languages',
    items: ['C', 'C++', 'JavaScript', 'Python'],
  },
  {
    title: 'Frontend Development',
    items: ['HTML', 'CSS', 'React', 'Responsive Design'],
  },
  {
    title: 'Backend & Database',
    items: ['Node.js', 'Express', 'Flask', 'MongoDB', 'REST APIs'],
  },
  {
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Arduino'],
  },
]

const projects = [
  {
    number: '01',
    title: 'LendSwift',
    category: 'AI-Powered Loan Application Platform',
    description:
      'A multi-step loan application platform featuring application management, form validation, draft persistence, document handling and responsive user interfaces.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Cypress'],
    link: 'https://github.com/anujgupta30042007-lgtm',
  },
  {
    number: '02',
    title: 'Campus Placement Analyzer',
    category: 'Data Visualization & Analytics',
    description:
      'An interactive placement analytics dashboard to explore student placement data, package statistics and useful visual insights.',
    technologies: ['React', 'JavaScript', 'Recharts', 'CSV'],
    link: 'https://campus-placement-analyzer.vercel.app/',
  },
]

const certificates = [
  {
    title: 'Mobile Virtual Reality in Artificial Intelligence',
    organization: 'NPTEL',
    date: 'October 2026',
    credentialId: 'NPTEL26CS186S855601702',
    link: 'https://beta.nptel.ac.in/verify/NOC-6VJF-XDBA-WYX48',
    image: '/certificates/nptel-mvr-ai.webp',
  },
    {
    title: 'HackMatrX 2026 - National Hackathon',
    organization: 'IEEE Computer Society, MITS Gwalior',
    date: '2026',
    credentialId: '',
    link: 'https://unstop.com/certificate-preview/c5bdde37-c938-47be-880d-aab37e93b9e4',
    image: '/certificates/hackmatrix-2026.webp',
  },
  
  {
    title: 'Web Development',
    organization: 'IBM SkillsBuild',
    date: 'November 2026',
    credentialId: '',
    link: '',
    image: '/certificates/ibm-web-development.webp',
  },
  {
    title: 'Front End Developer - Multi Step Loan Application Form',
    organization: 'ZeTheta',
    date: 'December 2026',
    credentialId: '',
    link: '',
    image: '/certificates/zetheta-lendswift.webp',
  },
  {
    title: 'Front End Developer - Real Time Stock Screener',
    organization: 'ZeTheta',
    date: 'December 2026',
    credentialId: '',
    link: '',
    image: '/certificates/zetheta-stock-screener.webp',
  },
  {
    title: 'AI Tools & Claude Workshop',
    organization: 'Be10X',
    date: '',
    credentialId: '',
    link: '',
    image: '',
  },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen overflow-hidden bg-white text-neutral-900">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/95 backdrop-blur-xl">
        <nav className="section-container flex h-[76px] items-center justify-between">

          <a href="#home" className="text-xl font-extrabold tracking-tight">
            ANUJ<span className="text-blue-600">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="nav-link text-sm font-medium text-neutral-600"
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
   className="hidden items-center gap-2 rounded-full !bg-neutral-900 px-5 py-2.5 text-sm font-semibold !text-white transition hover:!bg-blue-600 hover:!text-white md:flex"
          >
            Let's Talk <ArrowRight size={16} />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-lg border border-neutral-200 p-2 md:hidden"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </nav>

        {menuOpen && (
          <div className="border-t border-neutral-100 bg-white px-6 py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-neutral-700"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main>

        {/* Hero Section */}
  <section
  id="home"
  className="section-container relative grid gap-12 py-24 md:grid-cols-[1.2fr_0.8fr] md:items-center md:py-36"
>

          <div className="pointer-events-none absolute right-0 top-16 -z-0 h-72 w-72 rounded-full bg-blue-100/70 blur-[100px]" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
        className="relative z-10 max-w-none"
          >
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Welcome to my portfolio
            </div>

            <p className="mb-4 text-lg font-medium text-neutral-500">
              Hello, I'm
            </p>

            <h1 className="text-5xl font-black leading-[1.08] tracking-[-0.055em] sm:text-6xl md:text-8xl">
              Anuj Gupta<span className="text-blue-600">.</span>
            </h1>

            <h2 className="mt-7 text-2xl font-bold tracking-tight text-neutral-700 sm:text-3xl md:text-4xl">
              Building digital experiences
              <br className="hidden sm:block" />
              <span className="gradient-text">
                {' '}with code & creativity.
              </span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-8 text-neutral-600 md:text-lg">
              Computer Science & Design student at MITS Gwalior,
              passionate about software development, frontend engineering
              and creating useful digital products.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Explore My Work <ArrowRight size={17} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-bold text-neutral-800 transition hover:border-blue-500 hover:text-blue-600"
              >
                Contact Me <Mail size={17} />
              </a>

              {/* View Resume Button */}
              <a
                href="/resume/Anuj-Gupta-Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-300 bg-white px-7 py-3.5 text-sm font-bold text-neutral-800 transition hover:border-blue-500 hover:text-blue-600"
              >
                View Resume <ExternalLink size={17} />
              </a>

              {/* Download Resume Button */}
              <a
                href="/resume/Anuj-Gupta-Resume.pdf"
                download="Anuj-Gupta-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700"
              >
                Download Resume <Download size={17} />
              </a>
            </div>

            <div className="mt-12 flex items-center gap-5">
              <a
                href="https://github.com/anujgupta30042007-lgtm"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="text-neutral-500 transition hover:text-neutral-900"
              >
                <Code2 size={23} />
              </a>

              <a
                href="https://linkedin.com/in/anujgupta-164156385"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="text-neutral-500 transition hover:text-blue-600"
              >
                <ExternalLink size={23} />
              </a>

              <span className="h-5 w-px bg-neutral-200" />

              <span className="text-sm text-neutral-500">
                Based in India
              </span>
            </div>
          </motion.div>
          <motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8, delay: 0.2 }}
  className="relative z-10 mx-auto w-full max-w-sm md:max-w-none"
>
 <div className="relative mx-auto aspect-square w-full max-w-[320px] overflow-hidden rounded-full bg-white">
    <img
  src="/images/profile-photo.webp"
  alt="Anuj Gupta - Profile Photo"
  className="h-full w-full rounded-full object-cover object-center"
  loading="eager"
/>
  </div>
</motion.div>

          <a
            href="#about"
            className="mt-20 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 transition hover:text-blue-600"
          >
            Scroll to explore <ArrowDown size={15} />
          </a>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="border-y border-neutral-100 bg-neutral-50/70 py-24"
        >
          <div className="section-container grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-center">

            <div>
              <p className="section-label">About Me</p>

              <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">
                Turning ideas into
                <span className="gradient-text"> digital reality.</span>
              </h2>
            </div>

            <div className="space-y-5 text-base leading-8 text-neutral-600">
              <p>
                I'm Anuj Gupta, a Computer Science & Design undergraduate
                at Madhav Institute of Technology & Science (MITS), Gwalior.
              </p>

              <p>
                I enjoy working with modern web technologies, developing
                responsive interfaces and solving programming problems.
                I believe in continuous learning and building projects
                that demonstrate practical technical skills.
              </p>

              <div className="flex flex-wrap gap-3 pt-3">
                <span className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium">
                  <Code2 className="mr-2 inline" size={15} />
                  Development
                </span>

                <span className="rounded-full border border-neutral-200 bg-white px-4 py-2 text-sm font-medium">
                  <Sparkles className="mr-2 inline" size={15} />
                  Innovation
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section-container py-24">

          <div className="mb-12">
            <p className="section-label">My Expertise</p>

            <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
              Technical <span className="gradient-text">Skills.</span>
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-neutral-500">
              Technologies and tools I use while learning and building
              software projects.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((group, index) => (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="rounded-2xl border border-neutral-200 bg-white p-7"
              >
                <h3 className="mb-5 text-lg font-bold">
                  {group.title}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-neutral-100 px-3 py-2 text-sm font-medium text-neutral-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="border-y border-neutral-100 bg-neutral-50/70 py-24"
        >
          <div className="section-container">

            <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="section-label">Selected Work</p>

                <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
                  Featured <span className="gradient-text">Projects.</span>
                </h2>
              </div>

              <a
                href="https://github.com/anujgupta30042007-lgtm"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-bold text-neutral-700 hover:text-blue-600"
              >
                GitHub Profile <ExternalLink size={16} />
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.number}
                  className="project-card rounded-2xl border border-neutral-200 bg-white p-7 md:p-9"
                >
                  <div className="mb-9 flex items-center justify-between">
                    <span className="text-sm font-bold tracking-widest text-blue-600">
                      PROJECT / {project.number}
                    </span>

                    <BriefcaseBusiness
                      size={22}
                      className="text-neutral-400"
                    />
                  </div>

                  <p className="mb-2 text-xs font-bold uppercase tracking-wider text-neutral-400">
                    {project.category}
                  </p>

                  <h3 className="text-3xl font-extrabold tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-5 min-h-24 leading-7 text-neutral-600">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-neutral-900 transition hover:text-blue-600"
                  >
                    View Project <ExternalLink size={16} />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Certificates Section */}
        <section
          id="certificates"
          className="border-y border-neutral-100 bg-neutral-50/70 py-24"
        >
          <div className="section-container">

            <div className="mb-12">
              <p className="section-label">My Achievements</p>

              <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
                My <span className="gradient-text">Certificates.</span>
              </h2>

              <p className="mt-4 max-w-xl leading-7 text-neutral-500">
                Professional certifications and learning achievements.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {certificates.map((certificate, index) => (
                <motion.div
                  key={certificate.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-2xl border border-neutral-200 bg-white p-7"
                >
                  {certificate.image && (
                    <div className="mb-6 overflow-hidden rounded-xl border border-neutral-100 bg-neutral-50">
                      <img
                        src={certificate.image}
                        alt={`${certificate.title} certificate`}
                        className="h-56 w-full object-contain p-2"
                        loading="lazy"
                      />
                    </div>
                  )}

                  <div className="mb-5 flex items-center justify-between">
                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">
                      {certificate.organization}
                    </span>

                    <GraduationCap size={24} className="text-blue-600" />
                  </div>

                  <h3 className="text-xl font-extrabold leading-7">
                    {certificate.title}
                  </h3>

                  {certificate.date && (
                    <p className="mt-3 text-sm text-neutral-500">
                      Issued: {certificate.date}
                    </p>
                  )}

                  {certificate.credentialId && (
                    <p className="mt-3 break-all text-xs text-neutral-500">
                      Credential ID: {certificate.credentialId}
                    </p>
                  )}

                  {certificate.link && (
                    <a
                      href={certificate.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800"
                    >
                      Verify Certificate <ExternalLink size={16} />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section id="education" className="section-container py-24">

          <p className="section-label">Academic Background</p>

          <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">
            Education<span className="text-blue-600">.</span>
          </h2>

          <div className="mt-10 rounded-2xl border border-neutral-200 p-7 md:p-9">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">

              <div className="rounded-xl bg-blue-50 p-4 text-blue-600">
                <GraduationCap size={30} />
              </div>

              <div className="flex-1">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  Undergraduate Degree
                </p>

                <h3 className="mt-2 text-xl font-extrabold">
                  B.Tech – Computer Science & Design
                </h3>

                <p className="mt-2 text-neutral-600">
                  Madhav Institute of Technology & Science (MITS), Gwalior
                </p>

                <p className="mt-4 text-sm text-neutral-500">
                  Currently pursuing undergraduate studies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          className="bg-neutral-900 py-24 text-white"
        >
          <div className="section-container text-center">

            <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-300">
              Get In Touch
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">
              Have an opportunity or idea?
              <span className="text-blue-400"> Let's connect.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-7 text-neutral-400">
              I'm interested in software development opportunities,
              internships and meaningful projects. Feel free to connect.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="https://linkedin.com/in/anujgupta-164156385"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-blue-500"
              >
                <ExternalLink size={18} />
                Connect on LinkedIn
              </a>

              <a
                href="https://github.com/anujgupta30042007-lgtm"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-600 px-7 py-3.5 text-sm font-bold text-white transition hover:border-white"
              >
                <Code2 size={18} />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-950 py-7 text-center text-sm text-neutral-500">
        © {new Date().getFullYear()} Anuj Gupta. Built with React & TypeScript.
      </footer>
    </div>
  )
}

export default App
