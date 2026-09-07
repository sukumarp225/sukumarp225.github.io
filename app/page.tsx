import Motion from './motion';
import Image from 'next/image';
const Arrow = () => <span aria-hidden="true">↗</span>;
const jobs = [
  { years: '2021 – Present', company: 'Tech Mahindra', role: 'Business Analyst', description: 'Led digital transformation across enterprise workflows. Built automated reporting pipelines reducing manual effort by 40%, delivering real-time insights for C-suite decision-making.', tags: ['Python', 'Power BI', 'Automation'] },
  { years: '2019 – 2021', company: 'Petpal+ — Start-up', role: 'Business Analyst', description: 'Key player in a fast-paced e-commerce environment. Analysed customer behaviour to optimise inventory management and marketing spend, driving measurable revenue growth.', tags: ['SQL', 'Growth Strategy', 'Analytics'] },
  { years: '2024 – Present', company: 'ZeroHuman', role: 'Founder & Product Lead', description: 'Building ZeroHuman — an AI-powered ROI platform for healthcare. Bootstrap model using RAG (Retrieval of Information) to surface actionable insights from medical records and health data.', tags: ['RAG', 'AI/ML', 'Healthcare'] },
];
const ventures = [
  { category: 'Hospitality', name: 'Petpal+', description: 'A pet-specific social platform for sharing the love and excitement pet owners experience with their companions.', status: 'Inactive', field: 'Bengaluru', code: 'P+', className: 'petpal', tags: ['COMMUNITY', 'CONNECTION', 'COMPANIONSHIP'] },
  { category: 'HealthTech', name: 'ZeroHuman', description: 'AI-powered ROI platform for healthcare. Bootstrap model using RAG to extract insights from medical records, diagnostics, and health data.', status: 'Building', field: 'Healthcare AI', code: 'ZH', className: 'zero', tags: ['MEDICAL RECORDS', 'RAG', 'ACTIONABLE INSIGHTS'] },
  { category: 'Agri AI', name: 'Crofters India', description: 'Agri-tech ecosystem with YOLO-based disease detection, IoT sensor dashboards, and integrated supply chain for farm managers.', status: 'Active', field: 'Agri-tech', code: 'CI', className: 'crofters', tags: ['DISEASE DETECTION', 'IoT', 'SUPPLY CHAIN'] },
  { category: 'AI Neobank', name: 'FOLO', description: 'AI-first neobank for India’s gig economy with KYC flow, FOLO Score, Auto-Skim savings, and Mitra — a Hinglish AI assistant.', status: 'Building', field: 'Fintech', code: 'FO', className: 'folo', tags: ['FOLO SCORE', 'AUTO-SKIM', 'MITRA AI'] },
];
const skills = [
  { category: 'Analytical', title: 'Data & Intelligence', items: ['Python (Pandas / NumPy)', 'Advanced SQL', 'Statistical Modeling', 'A/B Testing'] },
  { category: 'Visualization', title: 'BI & Dashboards', items: ['Power BI', 'Tableau', 'Looker Studio', 'Executive Dashboards'] },
  { category: 'Development', title: 'Build & Automate', items: ['React / Next.js', 'AI Product Dev', 'Pine Script', 'Process Automation'] },
];
export default function Home() {
  return <main id="top">
    <Motion/>
    <div className="scroll-progress" aria-hidden="true"/>
    <a className="skip-link" href="#work">Skip to content</a>
    <header className="navigation">
      <a href="#top" className="wordmark" aria-label="Sukumar Patra home"><span className="brand-mark">sp</span><span>SUKUMAR<br/>PATRA</span></a>
      <nav aria-label="Main navigation"><a href="#work">Work</a><a href="#ventures">Ventures</a><a href="#skills">Skills</a><a href="#contact">Contact</a></nav>
      <a className="nav-contact" href="#contact">GET IN TOUCH <Arrow/></a>
    </header>
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-topline"><span className="mono"><i className="status-dot"/> BUSINESS ANALYST & ENTREPRENEUR</span><span className="mono">BENGALURU, INDIA ↗</span></div>
      <h1 id="hero-title"><span className="title-line"><span>SUKUMAR</span></span><span className="title-line muted"><span>PATRA</span></span><span className="hero-star" aria-hidden="true"><span>✳</span></span></h1>
      <div className="hero-bottom">
        <div className="hero-copy"><span className="mono eyebrow">[ HELLO, I’M SUKUMAR PATRA ]</span><p>Deconstructing complexity into automated, profitable systems.</p><div className="hero-actions"><a className="button" href="#work"><span>Explore my work</span><Arrow/></a><a className="text-link" href="#contact">Get in touch <Arrow/></a></div><div className="hero-note mono"><span className="tiny-cross">+</span> <span className="role-labels">{['Business Analyst', 'Entrepreneur', 'Data Architect', 'Product Builder', 'Automation Designer'].map((role, index) => <span className="role-label" key={role} style={{ animationDelay: `${index * 2}s` }}>{role}{index < 4 && <b aria-hidden="true"> · </b>}</span>)}</span></div></div>
        <div className="portrait-panel"><div className="portrait-grid"/><Image unoptimized src="/portrait.png" alt="Sukumar Patra" width="1792" height="2108" fetchPriority="high"/><span className="portrait-corner top-left"/><span className="portrait-corner bottom-right"/><div className="portrait-label mono">SP—001<br/>BUSINESS ANALYST / BUILDER</div><span className="scan-coordinates mono" aria-hidden="true">X: 000 / Y: 000</span><div className="scan-label mono">FOCUS: HUMAN → SYSTEM</div></div>
      </div>
      <div className="hero-footer mono"><span>INDEPENDENT THINKING. MEASURABLE OUTCOMES.</span><a href="#work">SCROLL TO EXPLORE ↓</a></div>
    </section>
    <section className="intro section" aria-label="About Sukumar">
      <div className="intro-label mono"><span className="tiny-cross">+</span> THE WAY I THINK</div>
      <p className="statement reveal">6.5+ YEARS TRANSFORMING ENTERPRISE WORKFLOWS THROUGH <span>DATA, AUTOMATION, AND STRATEGIC INSIGHT.</span></p><p className="section-description intro-current reveal">Building <strong>ZeroHuman</strong> — AI-powered healthcare intelligence.</p>
      <div className="metrics"><div className="metric reveal"><strong><span data-count="6.5">6.5</span>+</strong><span className="mono">YEARS BUILDING</span></div><div className="metric reveal"><strong><span data-count="40">40</span><em>%</em></strong><span className="mono">EFFICIENCY GAIN</span><p>Efficiency gain delivered through automated reporting pipelines</p></div><div className="metric reveal"><strong><span data-count="5">5</span>+</strong><span className="mono">VENTURES</span></div></div>
    </section>
    <section className="section work-section" id="work"><div className="section-heading reveal"><span className="mono">[01 / EXPERIENCE]</span><div><h2>WHERE I’VE<br/><span className="muted">WORKED</span></h2><p className="section-description">Enterprise to startup — driving measurable outcomes through data, automation, and strategic insight.</p></div></div>
      <div className="work-list">{jobs.map((job, index) => <article className="work-row reveal" key={job.company}><div className="work-date mono"><span>[0{index + 1}]</span><span>{job.years}</span></div><div className="work-title"><span className="mono">{job.company}</span><h3>{job.role}</h3></div><div className="work-description"><p>{job.description}</p><div className="tags">{job.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
    </section>
    <section id="ventures" className="section ventures-section"><div className="section-heading reveal"><span className="mono">[02 / VENTURES]</span><div><h2>WHAT I’M<br/><span className="muted">BUILDING</span></h2><p className="section-description">Across AI, hospitality, fintech, and agriculture — always at the intersection of technology and real-world impact.</p></div></div>
      <div className="venture-grid">{ventures.map((venture, index) => <article className={`venture reveal ${venture.className}`} key={venture.name}>
        <div className="venture-visual" aria-hidden="true"><div className="venture-top mono"><span>{venture.category.toUpperCase()}</span><span>PROJECT—0{index + 1}</span></div><span className="venture-code">{venture.code}</span><div className="venture-cross">+</div><div className="venture-process mono">{venture.tags.map((tag, i) => <span key={tag}>{i > 0 && <b>→</b>}{tag}</span>)}</div></div>
        <div className="venture-meta"><h3>{venture.name}</h3><span className="mono"><i className={`status-dot ${venture.status === 'Inactive' ? 'inactive' : ''}`}/>{venture.status}</span></div><p>{venture.description}</p><span className="venture-field mono">{venture.category} / {venture.field}</span>
      </article>)}</div>
      <figure className="testimonial reveal"><span className="quote-mark" aria-hidden="true">“</span><blockquote>Sukumar has a rare ability to translate complex business problems into automated, data-driven solutions. His work on our reporting infrastructure fundamentally changed how the leadership team makes decisions.</blockquote><figcaption className="mono">SENIOR DIRECTOR, TECH MAHINDRA</figcaption></figure>
    </section>
    <section id="skills" className="section skills-section"><div className="section-heading reveal"><span className="mono">[03 / CAPABILITIES]</span><h2>CORE<br/><span className="muted">CAPABILITIES</span></h2></div><div className="skills-grid">{skills.map((skill, index) => <article className="skill reveal" key={skill.title}><div className="skill-top mono"><span>{skill.category.toUpperCase()}</span><span>[0{index + 1}]</span></div><h3>{skill.title}</h3><ul>{skill.items.map(item => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}</ul></article>)}</div></section>
    <aside className="currently"><span className="mono"><i className="status-dot"/> CURRENTLY</span><p>Building <strong>ZeroHuman</strong> — AI-powered healthcare ROI platform</p><span className="mono">RAG · AI/ML · 2024 ↗</span></aside>
    <section id="contact" className="section contact"><div className="contact-top reveal"><span className="mono">[04 / WHAT’S NEXT]</span><span className="mono">A GOOD CONVERSATION IS A GOOD START.</span></div><div className="contact-heading reveal"><h2>LET’S BUILD<br/>SOMETHING<span className="accent">.</span></h2><a className="contact-arrow" href="mailto:sukumarp225@gmail.com" aria-label="Email Sukumar Patra"><Arrow/></a></div><div className="contact-bottom"><div><p className="contact-description">Have a project, idea, or opportunity?<br/>I’d love to hear from you.</p><div className="hero-actions contact-actions"><a className="button" href="https://www.linkedin.com/in/sukumar-patra-683a62166/" target="_blank" rel="noopener noreferrer">LinkedIn <Arrow/></a><a className="text-link" href="/Sukumar_Patra_Resume.pdf" download>Download CV ↓</a></div></div><div className="contact-links reveal"><a href="mailto:sukumarp225@gmail.com"><span><small className="mono">EMAIL</small>sukumarp225@gmail.com</span><Arrow/></a><a href="https://www.linkedin.com/in/sukumar-patra-683a62166/" target="_blank" rel="noopener noreferrer"><span><small className="mono">LINKEDIN</small>sukumar-patra</span><Arrow/></a><a href="/Sukumar_Patra_Resume.pdf" download><span><small className="mono">RESUME</small>Download CV (PDF)</span><span aria-hidden="true">↓</span></a></div></div><footer className="footer mono"><span>© 2026 SUKUMAR PATRA</span><span>BENGALURU, INDIA</span><a href="#top">BACK TO TOP ↑</a></footer></section>
  </main>;
}

