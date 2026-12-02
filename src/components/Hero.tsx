interface HeroLink {
  label: string;
  href: string;
  iconClass: string;
  external?: boolean;
}

const HERO_LINKS: HeroLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/adammcw01',
    iconClass: 'fa-brands fa-github',
    external: true,
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/amcwilliams17',
    iconClass: 'fa-brands fa-linkedin',
    external: true,
  },
  {
    label: 'Email',
    href: 'mailto:adammcw01@gmail.com',
    iconClass: 'fa-solid fa-envelope',
  },
];

export function Hero() {
  return (
    <section className="hero" aria-label="Introduction" style={{ backgroundImage: "url('/hero-bg.jpg')" }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">Adam McWilliams</h1>
        <p className="hero-tagline">
          <b>Weekdays:</b> Software Engineer, Data Scientist &amp; Problem Solver.
          <br></br>
          <b>Weekends:</b> Photographer, Climber &amp; Motorcyclist.
        </p>
        <div className="hero-links">
          {HERO_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hero-link"
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
            >
              <i className={item.iconClass} aria-hidden="true" />
              <span>{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}