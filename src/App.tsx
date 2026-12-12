import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ABOUT_FIGURE,
  HERO_FIGURE,
  I18N,
  PROJECT_SHEETS,
  SKILL_FIGURES,
  type DrawingAsset,
  type Lang,
  type ProjectCategory,
  type ThemeMode,
} from './data/portfolio';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ProjectSheet } from './components/ProjectSheet';
import {
  EducationSection,
  ExperienceSection,
  FooterSection,
  SkillsSection,
} from './components/Sections';
import { CaseStudyModal, LightboxModal, TeamSplashModal } from './components/Modals';

const SLIDE_IDS = [
  'top',
  'tentang',
  'sheet-01',
  'sheet-02',
  'sheet-03',
  'sheet-04',
  'sheet-05',
  'sheet-06',
  'keahlian',
  'pengalaman',
  'pendidikan',
  'kontak',
];

function safeGetStorage(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}

function pad4(n: number): string {
  return String(Math.max(0, Math.round(n))).padStart(4, '0');
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const saved = safeGetStorage('mf_lang');
    return saved === 'id' || saved === 'en' ? saved : 'en';
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = safeGetStorage('mf_theme');
    return saved === 'paper' || saved === 'blueprint' ? saved : 'paper';
  });

  const [isSlideMode, setIsSlideMode] = useState<boolean>(() => {
    return safeGetStorage('mf_view') === 'slides';
  });

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const [lightboxAssetId, setLightboxAssetId] = useState<string | null>(null);
  const [caseStudy, setCaseStudy] = useState<{ projectIndex: number; figIndex: number } | null>(null);
  const [splashLabel, setSplashLabel] = useState<string | null>(null);

  const [hudCoords, setHudCoords] = useState({ x: 0, y: 0 });
  const [hoveredFig, setHoveredFig] = useState<string | null>(null);

  const dict = I18N[lang];

  const allLightboxAssets = useMemo<DrawingAsset[]>(() => {
    const list: DrawingAsset[] = [HERO_FIGURE, ABOUT_FIGURE];
    for (const sheet of PROJECT_SHEETS) {
      list.push(...sheet.figures);
    }
    list.push(...SKILL_FIGURES);
    return list;
  }, []);

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECT_SHEETS;
    return PROJECT_SHEETS.filter((p) => p.category === filter);
  }, [filter]);

  useEffect(() => {
    document.documentElement.lang = lang;
    safeSetStorage('mf_lang', lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    safeSetStorage('mf_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (isSlideMode) {
      document.documentElement.setAttribute('data-view', 'slides');
      safeSetStorage('mf_view', 'slides');
    } else {
      document.documentElement.removeAttribute('data-view');
      safeSetStorage('mf_view', 'scroll');
    }
  }, [isSlideMode]);

  // Body scroll lock when any modal is open
  useEffect(() => {
    const locked = Boolean(lightboxAssetId || caseStudy);
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxAssetId, caseStudy]);

  // Track scroll progress & active section in Scroll Mode
  useEffect(() => {
    if (isSlideMode) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0);

      const mid = window.scrollY + window.innerHeight * 0.35;
      let active = 0;
      SLIDE_IDS.forEach((id, idx) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= mid) active = idx;
        }
      });
      setActiveSlideIdx(active);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isSlideMode, filter]);

  // Slide mode keyboard navigation
  useEffect(() => {
    if (!isSlideMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxAssetId || caseStudy) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        setSlideDir('next');
        setActiveSlideIdx((prev) => Math.min(SLIDE_IDS.length - 1, prev + 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setSlideDir('prev');
        setActiveSlideIdx((prev) => Math.max(0, prev - 1));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isSlideMode, lightboxAssetId, caseStudy]);

  // CAD cursor coordinate HUD
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    let ticking = false;
    const onMove = (e: PointerEvent) => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setHudCoords({ x: e.clientX, y: e.clientY + window.scrollY });
        ticking = false;
      });
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  const goToSlide = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(SLIDE_IDS.length - 1, idx));
      setSlideDir(clamped >= activeSlideIdx ? 'next' : 'prev');
      setActiveSlideIdx(clamped);
      if (isSlideMode) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(SLIDE_IDS[clamped]);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [activeSlideIdx, isSlideMode]
  );

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'proyek') {
        goToSlide(SLIDE_IDS.indexOf('sheet-01'));
        return;
      }
      const idx = SLIDE_IDS.indexOf(sectionId);
      if (idx !== -1) goToSlide(idx);
    },
    [goToSlide]
  );

  const handleOpenLightbox = useCallback((asset: DrawingAsset) => {
    setLightboxAssetId(asset.id);
  }, []);

  const handleOpenCaseStudy = useCallback((projectId: string, figIndex: number) => {
    const idx = PROJECT_SHEETS.findIndex((p) => p.id === projectId);
    if (idx !== -1) setCaseStudy({ projectIndex: idx, figIndex });
  }, []);

  const handlePlaySplash = useCallback((label: string) => {
    setSplashLabel(label);
  }, []);

  const activeSlideId = SLIDE_IDS[activeSlideIdx];
  const slideAnimClass = isSlideMode
    ? slideDir === 'prev'
      ? 'slide-enter-prev'
      : 'slide-enter-next'
    : '';

  const showSlide = (id: string) => !isSlideMode || activeSlideId === id;

  const progress = isSlideMode
    ? (activeSlideIdx + 1) / SLIDE_IDS.length
    : scrollProgress;

  const lightboxIndex = lightboxAssetId
    ? Math.max(0, allLightboxAssets.findIndex((a) => a.id === lightboxAssetId))
    : -1;

  const handleFilterClick = (nextFilter: ProjectCategory) => {
    setFilter(nextFilter);
    if (isSlideMode) {
      const first =
        nextFilter === 'all'
          ? PROJECT_SHEETS[0]
          : PROJECT_SHEETS.find((p) => p.category === nextFilter);
      if (first) {
        const idx = SLIDE_IDS.indexOf(first.id);
        if (idx !== -1) goToSlide(idx);
      }
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        {dict.skip_link}
      </a>

      <Header
        lang={lang}
        theme={theme}
        isSlideMode={isSlideMode}
        progress={progress}
        dict={dict}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'id' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'paper' ? 'blueprint' : 'paper'))}
        onToggleSlideMode={() => setIsSlideMode((prev) => !prev)}
        onNavigateSection={handleNavigateSection}
      />

      <main id="main-content">
        {showSlide('top') && (
          <HeroSection
            dict={dict}
            isSlideMode={isSlideMode}
            slideAnimClass={slideAnimClass}
            onOpenLightbox={handleOpenLightbox}
            onNavigateSection={handleNavigateSection}
            onHoverChange={setHoveredFig}
          />
        )}

        {!isSlideMode && (
          <div className="sheet-container dimension-divider reveal is-visible" aria-hidden="true">
            <span className="dimension-line dimension-line--left" />
            <span className="dimension-label">{dict.sec_about}</span>
            <span className="dimension-line dimension-line--right" />
          </div>
        )}

        {showSlide('tentang') && (
          <AboutSection
            dict={dict}
            slideAnimClass={slideAnimClass}
            onOpenLightbox={handleOpenLightbox}
            onHoverChange={setHoveredFig}
          />
        )}

        {!isSlideMode && (
          <div className="sheet-container dimension-divider reveal is-visible" aria-hidden="true">
            <span className="dimension-line dimension-line--left" />
            <span className="dimension-label">{dict.sec_projects}</span>
            <span className="dimension-line dimension-line--right" />
          </div>
        )}

        <section
          id="proyek"
          className="sheet-container"
          style={
            isSlideMode && !activeSlideId.startsWith('sheet-')
              ? { display: 'none' }
              : undefined
          }
        >
          {!isSlideMode && (
            <div className="projects-intro">
              <div className="projects-intro-top">
                <div>
                  <h2 className="section-heading">{dict.projects_heading}</h2>
                </div>
                <div className="project-filter-bar" role="group" aria-label="Filter project categories">
                  {(
                    [
                      ['all', 'filter_all'],
                      ['mechanical', 'filter_mech'],
                      ['marine', 'filter_marine'],
                      ['instrumentation', 'filter_iot'],
                    ] as [ProjectCategory, string][]
                  ).map(([cat, labelKey]) => (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-chip ${filter === cat ? 'is-active' : ''}`}
                      onClick={() => handleFilterClick(cat)}
                    >
                      {dict[labelKey]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {(isSlideMode ? PROJECT_SHEETS : filteredProjects).map((project) =>
            showSlide(project.id) ? (
              <ProjectSheet
                key={project.id}
                project={project}
                dict={dict}
                slideAnimClass={slideAnimClass}
                onOpenLightbox={handleOpenLightbox}
                onOpenCaseStudy={handleOpenCaseStudy}
                onPlayTeamSplash={handlePlaySplash}
                onHoverChange={setHoveredFig}
                autoSplashOnView={project.id === 'sheet-03' && !isSlideMode}
              />
            ) : null
          )}
        </section>

        {!isSlideMode && (
          <div className="sheet-container dimension-divider reveal is-visible" aria-hidden="true">
            <span className="dimension-line dimension-line--left" />
            <span className="dimension-label">{dict.sec_skills}</span>
            <span className="dimension-line dimension-line--right" />
          </div>
        )}

        {showSlide('keahlian') && (
          <SkillsSection
            dict={dict}
            slideAnimClass={slideAnimClass}
            onOpenLightbox={handleOpenLightbox}
            onHoverChange={setHoveredFig}
          />
        )}

        {!isSlideMode && (
          <div className="sheet-container dimension-divider reveal is-visible" aria-hidden="true">
            <span className="dimension-line dimension-line--left" />
            <span className="dimension-label">{dict.sec_exp}</span>
            <span className="dimension-line dimension-line--right" />
          </div>
        )}

        {showSlide('pengalaman') && (
          <ExperienceSection dict={dict} slideAnimClass={slideAnimClass} />
        )}

        {!isSlideMode && (
          <div className="sheet-container dimension-divider reveal is-visible" aria-hidden="true">
            <span className="dimension-line dimension-line--left" />
            <span className="dimension-label">{dict.sec_edu}</span>
            <span className="dimension-line dimension-line--right" />
          </div>
        )}

        {showSlide('pendidikan') && (
          <EducationSection dict={dict} slideAnimClass={slideAnimClass} />
        )}
      </main>

      {!isSlideMode && (
        <div className="sheet-container dimension-divider reveal is-visible" aria-hidden="true">
          <span className="dimension-line dimension-line--left" />
          <span className="dimension-label">{dict.sec_contact}</span>
          <span className="dimension-line dimension-line--right" />
        </div>
      )}

      {showSlide('kontak') && (
        <FooterSection dict={dict} slideAnimClass={slideAnimClass} />
      )}

      {/* Deck Stepper Bar */}
      <div className="deck-bar" role="region" aria-label="Slide deck navigation">
        <button
          type="button"
          className="deck-btn"
          aria-label="Previous slide"
          disabled={activeSlideIdx <= 0}
          onClick={() => goToSlide(activeSlideIdx - 1)}
        >
          ←
        </button>
        <span className="deck-counter mono">
          {pad2(activeSlideIdx + 1)} / {pad2(SLIDE_IDS.length)}
        </span>
        <button
          type="button"
          className="deck-btn"
          aria-label="Next slide"
          disabled={activeSlideIdx >= SLIDE_IDS.length - 1}
          onClick={() => goToSlide(activeSlideIdx + 1)}
        >
          →
        </button>
      </div>

      {/* CAD Cursor Coordinate HUD */}
      <div
        className={`cad-hud ${hoveredFig ? 'is-inspecting' : ''}`}
        aria-hidden="true"
      >
        <span className="cad-hud-dot" />
        <span>
          {hoveredFig
            ? `${hoveredFig} · ${dict.hud_zoom}`
            : `X: ${pad4(hudCoords.x)} · Y: ${pad4(hudCoords.y)}`}
        </span>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex >= 0 && (
        <LightboxModal
          assets={allLightboxAssets}
          activeIndex={lightboxIndex}
          dict={dict}
          onClose={() => setLightboxAssetId(null)}
          onSelectIndex={(idx) => setLightboxAssetId(allLightboxAssets[idx].id)}
        />
      )}

      {/* Case Study Modal */}
      {caseStudy && (
        <CaseStudyModal
          projects={PROJECT_SHEETS}
          projectIndex={caseStudy.projectIndex}
          initialFigIndex={caseStudy.figIndex}
          dict={dict}
          onClose={() => setCaseStudy(null)}
          onChangeProject={(nextIndex) => setCaseStudy({ projectIndex: nextIndex, figIndex: 0 })}
          onOpenLightbox={handleOpenLightbox}
        />
      )}

      {/* El-Moana Team Splash */}
      {splashLabel && (
        <TeamSplashModal
          label={splashLabel}
          hint={dict.splash_hint}
          onDismiss={() => setSplashLabel(null)}
        />
      )}
    </>
  );
}
