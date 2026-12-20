import { ArrowUpRight, Mail } from 'lucide-react';
import { profile } from '../data/profile';

export function WritingPassionsSection() {
  return (
    <div className="band-inner">
      <section id="writing" className="section-band">
        <div className="section-rail">
          <h2 className="section-rail__title">Writing &amp; Passions</h2>
          <p className="section-rail__note">
            Essays on frontier models, responsible AI systems, and engineering mentorship.
          </p>
        </div>

        <div className="section-content">
          <h3 className="sub-heading">Selected Writing</h3>
          <div className="essay-list">
            {profile.writing.map((essay) => (
              <a
                key={essay.title}
                href={essay.url}
                target="_blank"
                rel="noopener noreferrer"
                className="essay-item"
              >
                <div>
                  <div className="essay-item__title">{essay.title}</div>
                  <p className="essay-item__summary">{essay.summary}</p>
                </div>
                <div className="essay-item__meta">
                  <span>{essay.platform} · {essay.topic}</span>
                  <ArrowUpRight size={14} aria-hidden="true" className="essay-item__arrow" />
                </div>
              </a>
            ))}
          </div>

          <h3 className="sub-heading">Focus &amp; Passions</h3>
          <div className="passions-grid">
            {profile.passions.map((passion) => (
              <div key={passion.title} className="passion-card">
                <h4 className="passion-card__title">{passion.title}</h4>
                <p className="passion-card__desc">{passion.description}</p>
              </div>
            ))}
          </div>

          <div className="collab-box">
            <div>
              <h3 className="collab-box__title">Collaborate or talk through an AI problem</h3>
              <p className="collab-box__desc">
                Available for architecture reviews, applied LLM advisory, research discussions, and
                mentorship chats.
              </p>
            </div>
            <div className="collab-box__actions">
              <a
                href={profile.links.topmate}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Book on Topmate
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`} className="btn btn--secondary">
                <Mail size={15} aria-hidden="true" />
                Email
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
