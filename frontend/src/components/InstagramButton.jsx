import { useEffect, useState } from 'react';
import { FiInstagram } from 'react-icons/fi';

export default function InstagramButton() {
  const url = 'https://www.instagram.com/ceramio_/?igsh=MWM4dzB4bXQ5aGl5Mg%3D%3D&utm_source=qr#';
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => {
      setHidden(entry.isIntersecting);
    }, { threshold: 0.01 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed z-50 right-5 md:right-6 transition-all duration-200 ${hidden ? 'opacity-0 translate-y-2 pointer-events-none' : 'opacity-100 translate-y-0'}`}
      style={{ bottom: 'calc(6.5rem + env(safe-area-inset-bottom))' }}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        title="Instagram"
        className="group relative bg-white/60 backdrop-blur-md text-primary-700 hover:text-primary-800 rounded-full shadow-xl ring-1 ring-primary-200 hover:ring-primary-300 w-14 h-14 md:w-16 md:h-16 flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
        aria-label="Instagram"
      >
        <FiInstagram size={24} />
        <span className="pointer-events-none absolute right-[4.5rem] hidden md:block whitespace-nowrap px-2 py-1 rounded bg-black/70 text-white text-xs opacity-0 translate-y-1/2 top-1/2 group-hover:opacity-100 transition-opacity">Instagram</span>
      </a>
    </div>
  );
}
