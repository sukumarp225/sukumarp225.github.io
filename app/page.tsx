import About from './components/About';
import ContactSection from './components/ContactSection';
import Expertise from './components/Expertise';
import Footer from './components/Footer';
import Hero from './components/Hero';
import HighlightCard from './components/HighlightCard';
import MotionProvider from './components/motion/MotionProvider';
import Navigation from './components/Navigation';
import ProjectGallery from './components/ProjectGallery';
import ScrollProgress from './components/ScrollProgress';
import SectionHeading from './components/SectionHeading';
import SectionIndex from './components/SectionIndex';
import WorkflowSection from './components/WorkflowSection';
import { highlights } from './content';

export default function Home() {
  return (
    <MotionProvider>
      <a className="skip-link" href="#work">
        Skip to content
      </a>
      <ScrollProgress />
      <Navigation />
      <SectionIndex />

      <main id="top" className="canvas">
        <Hero />

        <section
          id="work"
          className="section work"
          aria-labelledby="work-title"
        >
          <div className="container">
            <SectionHeading
              id="work-title"
              index="01"
              label="Case studies & ventures"
              title="Selected Work"
              intro="A collection of digital products, intelligent systems and solutions built to solve meaningful problems."
              className="section-heading-split"
            />
            <ProjectGallery />
          </div>
        </section>

        <Expertise />

        <WorkflowSection />

        <About />

        <section
          id="highlights"
          className="section highlights"
          aria-labelledby="highlights-title"
        >
          <div className="container">
            <SectionHeading
              id="highlights-title"
              index="05"
              label="On the record"
              title="Outcomes, not adjectives."
              intro="No borrowed praise — just verified results from enterprise delivery and product work."
              className="section-heading-split"
            />
            <div className="hl-grid">
              {highlights.map((h, i) => (
                <HighlightCard key={h.label} index={i} {...h} />
              ))}
            </div>
          </div>
        </section>

        <ContactSection />
      </main>

      <Footer />
    </MotionProvider>
  );
}
