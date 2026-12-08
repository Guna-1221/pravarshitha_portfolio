import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Send,
  Terminal,
  X,
} from 'lucide-react';

type Project = {
  number: string;
  title: string;
  description: string;
  stack: string[];
  tone: string;
  icon: typeof Code2;
};

const projects: Project[] = [
  {
    number: '01',
    title: 'Personal Portfolio',
    description: 'A responsive digital space designed to bring a developer’s work, story, and ambitions together with clarity.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    tone: 'project-sage',
    icon: Layers3,
  },
  {
    number: '02',
    title: 'Student Management',
    description: 'A practical web application for organizing student records with clean CRUD workflows and reliable data handling.',
    stack: ['Python', 'MySQL', 'CRUD'],
    tone: 'project-sand',
    icon: Database,
  },
  {
    number: '03',
    title: 'To-do List',
    description: 'A focused productivity tool with local storage, intuitive interactions, and a simple interface that stays out of the way.',
    stack: ['JavaScript', 'HTML', 'CSS'],
    tone: 'project-blue',
    icon: Check,
  },
];

const skills = ['C', 'Python', 'Java', 'SQL', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Git', 'GitHub', 'VS Code'];

const timeline = [
  { year: '2023—2027', title: 'B.Tech in Computer Science & Engineering', place: 'KLM College for Women', type: 'Education' },
  { year: '2021—2023', title: 'Intermediate · MPC', place: 'Focused on mathematics, physics, and chemistry', type: 'Education' },
  { year: '2020—2021', title: 'Secondary School Certificate', place: 'Sri Gowtham High School', type: 'Education' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="Pravarshitha home">
          <span className="brand-mark">NP</span>
          <span>Pravarshitha</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#journey" onClick={closeMenu}>Journey</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>Let’s talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero section-pad">
          <div className="hero-copy reveal">
            <div className="eyebrow"><span className="eyebrow-dot" /> Available for new opportunities</div>
            <p className="hero-kicker">Software developer · Curious mind · Careful builder</p>
            <h1>Naga<br /><em>Pravarshitha</em></h1>
            <p className="hero-description">Make ideas useful with intention. I’m a software developer turning thoughtful questions into clear, useful digital experiences.</p>
            <div className="hero-actions">
              <a href="#work" className="button button-primary">View my work <ArrowDown size={16} /></a>
              <a href="#contact" className="button button-quiet">Get in touch <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="hero-art reveal reveal-delay-2" aria-label="Developer profile summary">
            <div className="hero-panel">
              <div className="panel-topbar">
                <span><i /> <i /> <i /></span>
                <p>pravarshitha / profile</p>
              </div>
              <div className="panel-heading">
                <span className="panel-index">01</span>
                <div>
                  <p>Currently</p>
                  <h3>Building useful<br />digital things.</h3>
                </div>
              </div>
              <div className="panel-focus">
                <span>Primary focus</span>
                <strong>Full-stack fundamentals</strong>
              </div>
              <div className="panel-tags">
                <span>C</span>
                <span>Python</span>
                <span>Java</span>
                <span>SQL</span>
                <span>Web</span>
              </div>
              <div className="panel-status">
                <span className="status-dot" />
                <div>
                  <p>Status</p>
                  <strong>Open to opportunities</strong>
                </div>
                <ArrowUpRight size={18} />
              </div>
            </div>
          </div>
          <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span>Scroll to explore</span><ArrowDown size={16} /></a>
        </section>

        <section id="about" className="about section-pad section-rule">
          <div className="section-heading reveal"><span className="section-index">01 /</span><h2>A thoughtful approach<br /><em>to making things<br />useful.</em></h2></div>
          <div className="about-content reveal reveal-delay-1">
            <p className="large-copy">“Good work starts with curiosity, then earns its polish through care.”</p>
            <div className="about-details"><p>My approach is simple: understand the real problem, learn what I need, and make something that feels clear and considered. I’m currently pursuing my B.Tech in Computer Science and Engineering at KLM College for Women.</p><p>Outside of writing code, I enjoy coding challenges, exploring new technologies, and finding the small details that make an experience feel effortless.</p></div>
            <a href="#contact" className="text-link">Let’s create something useful <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section id="skills" className="skills section-pad section-rule">
          <div className="section-heading reveal"><span className="section-index">02 /</span><h2>A quiet toolkit<br /><em>for good<br />ideas.</em></h2></div>
          <div className="skills-content reveal reveal-delay-1">
            <div className="skill-intro"><Terminal size={20} /><p>A growing toolkit, grounded in strong fundamentals and a genuine curiosity for how things work.</p></div>
            <div className="skill-list">{skills.map((skill, index) => <span key={skill} className="skill-pill" style={{ animationDelay: `${index * 45}ms` }}>{skill}</span>)}</div>
            <div className="skill-categories"><div><span>Languages</span><strong>C · Python · Java · SQL</strong></div><div><span>Web</span><strong>HTML · CSS · JavaScript</strong></div><div><span>Tools & data</span><strong>MySQL · Git · GitHub · VS Code</strong></div></div>
          </div>
        </section>

        <section id="work" className="work section-pad section-rule">
          <div className="work-top reveal"><div className="section-heading"><span className="section-index">03 /</span><h2>Selected<br /><em>work.</em></h2></div><p className="work-intro">A small collection of work shaped by curiosity, clarity, and care.</p></div>
          <div className="project-grid">{projects.map((project, index) => { const Icon = project.icon; return <article className={`project-card reveal reveal-delay-${index + 1}`} key={project.title}><div className={`project-visual ${project.tone}`}><span className="project-number">{project.number}</span><Icon className="project-icon" size={74} strokeWidth={1} /><span className="project-view">View project <ArrowUpRight size={16} /></span></div><div className="project-info"><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links"><a href={`mailto:pravarshitha081@gmail.com?subject=${encodeURIComponent(`${project.title} project`)}`}>Ask about it <ArrowUpRight size={15} /></a><a href="https://github.com" target="_blank" rel="noreferrer" aria-label={`GitHub for ${project.title}`}><Github size={16} /></a></div></div></article>; })}</div>
        </section>

        <section id="journey" className="journey section-pad section-rule">
          <div className="section-heading reveal"><span className="section-index">04 /</span><h2>Still learning.<br /><em>Always building.</em></h2></div>
          <div className="journey-content reveal reveal-delay-1"><div className="timeline">{timeline.map((item) => <div className="timeline-item" key={item.year}><span className="timeline-dot" /><div className="timeline-year">{item.year}</div><div><span className="timeline-type">{item.type}</span><h3>{item.title}</h3><p>{item.place}</p></div></div>)}</div><div className="recognition"><div className="recognition-header"><GraduationCap size={19} /><span>Recognition & learning</span></div><ul><li>English Language for Competitive Exams · NPTEL</li><li>Quantum Fundamentals Program · Protronics</li><li>Active participant in coding challenges and hackathons</li><li>Consistently growing through hands-on projects</li></ul></div></div>
        </section>

        <section id="contact" className="contact section-pad section-rule">
          <div className="contact-lead reveal"><span className="section-index">05 /</span><h2>Let’s make<br /><em>something meaningful.</em></h2><p>“The best work happens when a good question meets an open mind.” I’m always open to learning, collaborating, and hearing about interesting opportunities.</p><div className="contact-links"><a href="mailto:pravarshitha081@gmail.com"><Mail size={17} /> pravarshitha081@gmail.com</a><a href="https://linkedin.com/in/naga-pravarshitha-peddarosigalla" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn profile</a><span><MapPin size={17} /> Yerraguntla, India</span></div></div>
          <form className="contact-form reveal reveal-delay-1" onSubmit={handleSubmit}><div className="form-row"><label><span>Your name</span><input name="name" required placeholder="Jane Smith" /></label><label><span>Email address</span><input name="email" type="email" required placeholder="jane@example.com" /></label></div><label><span>How can I help?</span><textarea name="message" required placeholder="Tell me a little about your idea..." rows={4} /></label><button className="button button-primary" type="submit">{sent ? 'Message ready to send' : 'Send a message'} {sent ? <Check size={16} /> : <Send size={16} />}</button>{sent && <p className="form-success">Thanks for reaching out. Your message is ready to be sent.</p>}</form>
        </section>
      </main>

      <footer className="site-footer"><div className="footer-brand"><span className="brand-mark">NP</span><span>Made with care, always learning.</span></div><p>© 2026 Naga Pravarshitha</p><div className="footer-socials"><a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://linkedin.com/in/naga-pravarshitha-peddarosigalla" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="mailto:pravarshitha081@gmail.com" aria-label="Email"><Mail size={18} /></a></div></footer>
    </div>
  );
}

export default App;
