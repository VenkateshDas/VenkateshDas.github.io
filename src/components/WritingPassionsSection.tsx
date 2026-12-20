import { ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export function WritingPassionsSection() {
  return (
    <div className="band-inner">
      <section id="writing" className="section-band">
        <div className="section-rail">
          <h2 className="section-rail__title">Writing</h2>
          <p className="section-rail__note">
            Notes on AI agents and problem framing.
          </p>
        </div>

        <div className="section-content">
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

        </div>
      </section>
    </div>
  );
}
