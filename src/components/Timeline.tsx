import { TIMELINE_ROWS, type TimelineRow } from '../data/timeline';

function renderRoleMeta(row: TimelineRow) {
  return (
    <div className="timeline-card timeline-meta">
      <h3 className="timeline-role">{row.role}</h3>
      <p className="timeline-org">{row.organization}</p>
      <p className="timeline-period">{row.period}</p>
    </div>
  );
}

function renderBullets(row: TimelineRow) {
  return (
    <div className="timeline-card timeline-bullets-box">
      <ul className="timeline-bullets">
        {row.bullets.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </div>
  );
}

export function TimelineSection() {
  return (
    <section id="timeline" className="timeline-section" aria-labelledby="timeline-heading">
      <div className="container">
        <h2 id="timeline-heading" className="section-title">
          Experience &amp; Education
        </h2>

        <div className="timeline-list">
          {TIMELINE_ROWS.map((row) => (
            <div key={row.id} className="timeline-row">
              <div className="timeline-col timeline-col-left">
                {row.detailsOnLeft ? renderRoleMeta(row) : renderBullets(row)}
              </div>

              <div className="timeline-axis" aria-hidden="true">
                <span className="timeline-year">{row.year}</span>
              </div>

              <div className="timeline-col timeline-col-right">
                {row.detailsOnLeft ? renderBullets(row) : renderRoleMeta(row)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}