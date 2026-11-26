import { contactUrl, cvUrl, profile } from '../data/portfolio';

export function Hero() {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="home-title" className="hero">
      <div className="hero-orbit" aria-hidden="true">
        <span className="hero-orbit-ring hero-orbit-ring-outer" />
        <span className="hero-orbit-ring hero-orbit-ring-middle" />
        <span className="hero-orbit-ring hero-orbit-ring-inner" />
        <span className="hero-orbit-ring hero-orbit-ring-core" />
        <span className="hero-orbit-center" />
      </div>
      <div className="page-width">
        <div className="hero-intro page-entrance page-entrance--hero-intro">
          <p className="text-lg sm:text-xl">{profile.profession}</p>
          <p className="text-sm text-muted">{profile.location}</p>
        </div>
        <h1 id="home-title" className="hero-name page-entrance page-entrance--hero-name">{profile.name}</h1>
        <div className="hero-bottom page-entrance page-entrance--hero-bottom">
          <div className="max-w-xl">
            <a className="text-link break-all" href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">{profile.email}</a>
            <p className="mt-6 text-lg leading-relaxed text-muted">{profile.introduction}</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a className="button button-primary" href={contactUrl} target="_blank" rel="noopener noreferrer">Contact Me</a>
            <a className="button button-secondary" href={cvUrl} download="Diego-Quinones-CV.pdf" target="_blank" rel="noopener noreferrer">Download My CV</a>
          </div>
        </div>
      </div>
    </section>
  );
}
