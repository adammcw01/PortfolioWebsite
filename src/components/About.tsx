export function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div className="about-text">
          <h2 id="about-heading">About Me</h2>
          <p>
            Hi, I'm Adam, a software engineer from Portrush, Northern Ireland.
            I've been working as an engineer for over 5 years across the automotive, financial and manufacturing industries.
          </p>
          <p>
            My areas of expertise are in:
            <li>backend Systems</li>
            <li>Machine Learning</li>
            <li>Pipeline Automation</li>
            <li>Cloud Orchestration</li>
          </p>
          <p>
            Outside of work, I'm a keen traveller and photographer—several of the photos featured across this site are my own.
            During the warmer months, I ride my motorcycle, and to stay fit I regularly go rock climbing,
            occasionally travelling abroad to climb outdoors in Spain.
          </p>
          <p>
            This site was built using:
            <li>React</li>
            <li>TypeScript</li>
            <li>Vite</li>
            Deployed using <b>GitHub Pages</b>. 
            You can view the code <a href="https://github.com/adammcw01/PortfolioWebsite">here</a>.
          </p>
        </div>

        <div className="about-media">
          <img
            src="/about-photo.jpg"
            alt="Portrait or workspace photo"
            className="about-image"
          />
        </div>
      </div>
    </section>
  );
}