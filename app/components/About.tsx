import { about, credentials, experience, languages, site } from '../content';
import MediaReveal from './motion/MediaReveal';
import { Reveal, RevealGroup, RevealItem } from './motion/Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading
          id="about-title"
          index="04"
          label="About"
          title={about.headline}
        />

        <div className="about-grid">
          <figure className="about-figure">
            <MediaReveal className="about-media">
              <picture>
                <source
                  type="image/webp"
                  srcSet="/images/portrait-detail.webp"
                />
                <img
                  src="/images/portrait-detail.jpg"
                  width={720}
                  height={900}
                  alt="Black-and-white close portrait of Sukumar Patra"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </MediaReveal>
            <Reveal
              variant="fade"
              as="figcaption"
              className="about-caption"
              delay={0.5}
            >
              <span className="label">{site.location}</span>
              <span>{site.role}</span>
            </Reveal>
          </figure>

          <div className="about-copy">
            <Reveal as="p" className="about-lead">
              {about.lead}
            </Reveal>
            {about.body.map((b, i) => (
              <Reveal
                key={b}
                variant="fade"
                as="p"
                className="about-body"
                delay={0.1 + i * 0.08}
              >
                {b}
              </Reveal>
            ))}

            <div className="about-block">
              <Reveal
                variant="track"
                as="p"
                className="label about-block-title"
              >
                What I care about
              </Reveal>
              <RevealGroup as="ul" className="about-interests" gap={0.06}>
                {about.interests.map((x, i) => (
                  <RevealItem as="li" key={x}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {x}
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <div className="about-block">
              <Reveal
                variant="track"
                as="p"
                className="label about-block-title"
              >
                Path
              </Reveal>
              <RevealGroup as="ol" className="about-path" gap={0.1}>
                {experience.map((e) => (
                  <RevealItem as="li" key={e.org}>
                    <div>
                      <strong>{e.role}</strong>
                      <span>{e.org}</span>
                    </div>
                    <time>{e.period}</time>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <Reveal className="about-block about-creds" variant="fade">
              <p className="label about-block-title">
                Certifications &amp; education
              </p>
              <ul>
                {credentials.map((c) => (
                  <li key={c.title}>
                    <strong>{c.title}</strong>
                    <span>{c.detail}</span>
                  </li>
                ))}
              </ul>
              <p className="about-langs">
                <span className="label">Languages</span> {languages.join(' · ')}
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
