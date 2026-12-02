interface ProjectLinks {
  label: string;
  href: string;
}

const PROJECT_LINKS: ProjectLinks[] = [
  { label: 'Project #1', href: '#projects' },
  { label: 'Project #2', href: '#projects' },
];

export function Header() {
  return (
    <header className="site-header">
      <div className="header-left">
        <a href="#top" className="brand-link">
          <span className="brand-mark" aria-hidden="true">AM</span>
          <span>adammcw.com</span>
        </a>
      </div>

      <nav className="header-nav" aria-label="Primary">
        <a href="#top" className="nav-link active">
          Home
        </a>

        <div className="nav-dropdown">
          <button
            type="button"
            className="nav-link nav-dropdown-trigger"
            aria-haspopup="true"
          >
            <span>Projects</span>
            <i className="fa-solid fa-chevron-down dropdown-chevron" aria-hidden="true" />
          </button>

          <div className="nav-dropdown-menu" role="menu">
            {PROJECT_LINKS.map((project) => (
              <a
                key={project.label}
                href={project.href}
                className="nav-dropdown-item"
                role="menuitem"
              >
                {project.label}
              </a>
            ))}
          </div>
        </div>

      </nav>

      <div className="header-right" aria-hidden="true" />
    </header>
  );
}