import { useState } from 'react';
import { ABOUT_FIGURE, type DrawingAsset } from '../data/portfolio';

interface AboutSectionProps {
  dict: Record<string, string>;
  slideAnimClass: string;
  onOpenLightbox: (asset: DrawingAsset) => void;
  onHoverChange?: (figCode: string | null) => void;
}

export function AboutSection({
  dict,
  slideAnimClass,
  onOpenLightbox,
  onHoverChange,
}: AboutSectionProps) {
  const [imgMissing, setImgMissing] = useState(false);

  return (
    <section
      id="tentang"
      className={`sheet-container reveal is-visible slide-section ${slideAnimClass}`}
      data-slide="SEC. 01"
    >
      <h2 className="section-heading">{dict.about_heading}</h2>
      <div className="about-grid">
        <div className="about-main">
          <div className="about-bio">
            <p className="about-copy">{dict.about_p}</p>
            <p className="about-copy">{dict.about_p2}</p>
            <p className="about-copy">{dict.about_p3}</p>
          </div>
        </div>

        <figure className="drawing-figure about-portrait">
          <div
            className={`drawing-frame drawing-frame--interactive ${imgMissing ? 'is-missing' : ''}`}
            tabIndex={0}
            role="button"
            aria-label={`Enlarge ${ABOUT_FIGURE.figCode}`}
            onClick={() => {
              if (!imgMissing) onOpenLightbox(ABOUT_FIGURE);
            }}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !imgMissing) {
                e.preventDefault();
                onOpenLightbox(ABOUT_FIGURE);
              }
            }}
            onPointerEnter={() => onHoverChange?.(ABOUT_FIGURE.figCode)}
            onPointerLeave={() => onHoverChange?.(null)}
          >
            <div className="drawing-media">
              <img
                src={ABOUT_FIGURE.src}
                width={ABOUT_FIGURE.width}
                height={ABOUT_FIGURE.height}
                loading="eager"
                referrerPolicy="no-referrer"
                alt={ABOUT_FIGURE.alt}
                style={{ objectPosition: 'center 40%' }}
                onError={() => setImgMissing(true)}
              />
              <div className="drawing-placeholder" aria-hidden="true">
                <span className="drawing-placeholder-label">{ABOUT_FIGURE.fallbackLabel}</span>
              </div>
            </div>
          </div>
          <figcaption className="drawing-caption">
            <span className="fig-code">{ABOUT_FIGURE.figCode}</span>
            <span>{dict[ABOUT_FIGURE.captionKey]}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
