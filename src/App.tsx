import { useEffect, useLayoutEffect, useState } from 'react';
import { Portfolio } from './components/Portfolio';
import { ResumeView } from './components/ResumeView';

const isResume = () => window.location.hash === '#resume';

export default function App() {
  const [resume, setResume] = useState(isResume);

  useEffect(() => {
    const onHashChange = () => setResume(isResume());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // The page is drawn after the browser has handled the link, so go to the section here.
  useLayoutEffect(() => {
    const target = resume ? null : document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [resume]);

  return resume ? (
    <main>
      <ResumeView />
    </main>
  ) : (
    <Portfolio />
  );
}
