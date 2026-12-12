import { useEffect, useState } from 'react';
import { HERO_FIGURE, type DrawingAsset } from '../data/portfolio';

interface HeroSectionProps {
  dict: Record<string, string>;
  isSlideMode: boolean;
  slideAnimClass: string;
  onOpenLightbox: (asset: DrawingAsset) => void;
  onNavigateSection: (sectionId: string) => void;
  onHoverChange?: (figCode: string | null) => void;
}

export function HeroSection({
  dict,
  isSlideMode,
  slideAnimClass,
  onOpenLightbox,
  onNavigateSection,
  onHoverChange,
}: HeroSectionProps) {
  const [heroScroll, setHeroScroll] = useState(0);
  const [hullOffset, setHullOffset] = useState({ x: 0, y: 0 });
  const [imgMissing, setImgMissing] = useState(false);

  useEffect(() => {
    if (isSlideMode) {
      setHeroScroll(0);
      setHullOffset({ x: 0, y: 0 });
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const vh = window.innerHeight || 800;
        const progress = Math.min(1, Math.max(0, window.scrollY / (vh * 0.85)));
        setHeroScroll(progress);
        const y = Math.min(window.scrollY, 640);
        setHullOffset({ x: y * 0.04, y: y * 0.14 });
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [isSlideMode]);

  return (
    <section id="top" className={`hero slide-section ${slideAnimClass}`} data-slide="HERO">
      <div
        className="hero-lines-plan"
        aria-hidden="true"
        style={{
          transform: `translate3d(${hullOffset.x.toFixed(1)}px, ${hullOffset.y.toFixed(1)}px, 0)`,
        }}
      >
        <svg viewBox="0 0 1200 380" preserveAspectRatio="xMidYMax meet">
          <line x1="60" y1="265" x2="1140" y2="265" className="hull-centerline" />
          <path d="M 85 110 Q 340 150 640 142 T 1125 78" className="hull-line hull-draw" />
          <path d="M 100 160 Q 420 184 740 176 T 1095 132" className="hull-line hull-draw" />
          <path d="M 110 205 Q 460 220 790 214 T 1075 182" className="hull-dwl hull-draw hull-draw--delay" />
          <path d="M 135 245 Q 500 256 830 252 T 1045 232" className="hull-line hull-draw" />
          <path d="M 155 298 Q 520 315 860 305 L 1015 268" className="hull-line hull-draw" />
          <path d="M 210 126 Q 198 215 220 301" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 315 136 Q 295 225 322 306" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 425 142 Q 402 230 430 309" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 535 144 Q 512 232 540 310" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 645 142 Q 624 230 650 309" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 755 135 Q 736 222 760 306" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 865 123 Q 848 208 870 298" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 965 106 Q 950 186 968 278" className="hull-line hull-draw hull-draw--delay" />
          <path d="M 1055 90 Q 1042 158 1055 236" className="hull-line hull-draw hull-draw--delay" />
        </svg>
      </div>

      <div className="sheet-container hero-stack">
        <div className="hero-visual-stage">
          <div className="hero-copy">
            <h1 className="hero-title">
              <span className="hero-title-line hero-title-line--top">MUHAMMAD</span>
              <span className="hero-title-line hero-title-line--bottom">FARHAN</span>
            </h1>
          </div>

          <div
            className="hero-stage-media"
            tabIndex={0}
            role="button"
            aria-label={`Enlarge ${HERO_FIGURE.figCode}`}
            style={{ ['--hero-scroll' as string]: heroScroll.toFixed(3) }}
            onClick={() => {
              if (!imgMissing) onOpenLightbox(HERO_FIGURE);
            }}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !imgMissing) {
                e.preventDefault();
                onOpenLightbox(HERO_FIGURE);
              }
            }}
            onPointerEnter={() => onHoverChange?.(HERO_FIGURE.figCode)}
            onPointerLeave={() => onHoverChange?.(null)}
          >
            {!imgMissing ? (
              <img
                className="hero-stage-img"
                src={HERO_FIGURE.src}
                width={HERO_FIGURE.width}
                height={HERO_FIGURE.height}
                loading="eager"
                referrerPolicy="no-referrer"
                alt={HERO_FIGURE.alt}
                onError={() => setImgMissing(true)}
              />
            ) : (
              <div className="drawing-placeholder hero-fallback-box">
                <span className="drawing-placeholder-label">{HERO_FIGURE.fallbackLabel}</span>
              </div>
            )}
          </div>
        </div>

        <figure className="hero-stage">
          <div className="hero-actions">
            <a
              href="#proyek"
              className="tech-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('proyek');
              }}
            >
              <span>{dict.hero_cta_projects}</span>
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#kontak"
              className="tech-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('kontak');
              }}
            >
              <span>{dict.hero_cta_contact}</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="assets/CV-Muhammad-Farhan.pdf"
              className="tech-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>{dict.hero_cta_cv}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>

          <figcaption className="drawing-caption hero-stage-caption">
            <span className="fig-code">{HERO_FIGURE.figCode}</span>
            <span>{dict[HERO_FIGURE.captionKey]}</span>
            <a
              href="#tentang"
              className="hero-scroll-cue mono"
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection('tentang');
              }}
            >
              <span>{dict.hero_scroll_cue}</span>
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
