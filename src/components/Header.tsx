import { useState } from 'react';
import type { Lang, ThemeMode } from '../data/portfolio';

interface HeaderProps {
  lang: Lang;
  theme: ThemeMode;
  isSlideMode: boolean;
  progress: number;
  dict: Record<string, string>;
  onToggleLang: () => void;
  onToggleTheme: () => void;
  onToggleSlideMode: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'tentang', key: 'nav_about', index: '01' },
  { id: 'proyek', key: 'nav_projects', index: '02' },
  { id: 'keahlian', key: 'nav_skills', index: '03' },
  { id: 'pengalaman', key: 'nav_experience', index: '04' },
  { id: 'kontak', key: 'nav_contact', index: '05' },
];

export function Header({
  lang,
  theme,
  isSlideMode,
  progress,
  dict,
  onToggleLang,
  onToggleTheme,
  onToggleSlideMode,
  onNavigateSection,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="site-header">
      <div className="sheet-container header-inner">
        <a
          href="#top"
          className="brand-mark"
          aria-label="Muhammad Farhan"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
        >
          <span className="brand-box" aria-hidden="true">
            MF
          </span>
          <span className="brand-label mono">MUHAMMAD FARHAN</span>
        </a>

        <nav className="main-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
            >
              {dict[item.key]}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          <button
            type="button"
            className="ctrl-btn"
            aria-pressed={isSlideMode}
            onClick={onToggleSlideMode}
          >
            {isSlideMode ? dict.mode_scroll : dict.mode_slide}
          </button>
          <button
            type="button"
            className="ctrl-btn"
            aria-pressed={theme === 'blueprint'}
            onClick={onToggleTheme}
          >
            {theme === 'blueprint' ? dict.theme_paper : dict.theme_blueprint}
          </button>
          <button
            type="button"
            className="ctrl-btn"
            aria-pressed={lang === 'en'}
            aria-label={lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'}
            onClick={onToggleLang}
          >
            {lang === 'id' ? 'ID / EN' : 'EN / ID'}
          </button>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {dict.menu_btn}
          </button>
        </div>
      </div>

      <div className="header-progress" aria-hidden="true">
        <span
          className="header-progress-fill"
          style={{ transform: `scaleX(${Math.max(0, Math.min(1, progress)).toFixed(4)})` }}
        />
      </div>

      <nav id="mobile-nav" className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Mobile navigation">
        <div className="mobile-nav-list">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.id);
              }}
            >
              <span>{dict[item.key]}</span>
              <span className="mono-muted">{item.index}</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
