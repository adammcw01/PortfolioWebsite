export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {year} Adam McWilliams. All rights reserved.</p>
        <div className="footer-links">
          <a href="#top">Home</a>
          <a href="https://github.com/adammcw01" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/amcwilliams17" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}