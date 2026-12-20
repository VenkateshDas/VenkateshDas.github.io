import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const subject = encodeURIComponent('Project enquiry');

export function EngagementsSection() {
  return (
    <div className="band-inner">
      <section id="engage" className="section-band">
        <div className="section-rail">
          <h2 className="section-rail__title">Work with me</h2>
          <p className="section-rail__note">
            For government departments, public agencies, companies and consultancies.
          </p>
        </div>

        <div className="section-content">
          <div className="engage-grid">
            {profile.engagements.map((e) => (
              <article key={e.title} className="engage-card">
                <h3 className="engage-card__title">{e.title}</h3>
                <p className="engage-card__desc">{e.description}</p>
                <p className="engage-card__outcome">
                  <span>You receive</span> {e.outcome}
                </p>
              </article>
            ))}
          </div>

          <h3 className="sub-heading">How an engagement starts</h3>
          <ol className="format-list">
            {profile.engagementFormats.map((f) => (
              <li key={f.name} className="format-item">
                <div className="format-item__head">
                  <span className="format-item__name">{f.name}</span>
                  <span className="mono-meta">{f.duration}</span>
                </div>
                <p>{f.description}</p>
              </li>
            ))}
          </ol>

          <p className="engage-note">
            Tamil-speaking, educated in Chennai, working in Germany. I can engage with teams in
            India and Europe, remotely or on site.
          </p>

          <div className="collab-box">
            <div>
              <h3 className="collab-box__title">Have a project or a role in mind?</h3>
              <p className="collab-box__desc">
                Send two lines on the problem. I reply with an honest view and a next step.
              </p>
            </div>
            <div className="collab-box__actions">
              <a href={`mailto:${profile.email}?subject=${subject}`} className="btn btn--primary">
                <Mail size={15} aria-hidden="true" />
                Email me
              </a>
              <a
                href={profile.links.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
              >
                Book a 30-min call
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
