import { useState } from 'react';
import {
  EXPERIENCE_ROWS,
  SKILL_FIGURES,
  SKILL_ROWS,
  type DrawingAsset,
} from '../data/portfolio';
import { DrawingFrame } from './DrawingFrame';

interface CommonSectionProps {
  dict: Record<string, string>;
  slideAnimClass: string;
}

interface SkillsSectionProps extends CommonSectionProps {
  onOpenLightbox: (asset: DrawingAsset) => void;
  onHoverChange?: (figCode: string | null) => void;
}

export function SkillsSection({
  dict,
  slideAnimClass,
  onOpenLightbox,
  onHoverChange,
}: SkillsSectionProps) {
  return (
    <section
      id="keahlian"
      className={`sheet-container reveal is-visible slide-section ${slideAnimClass}`}
      data-slide="SEC. 03"
    >
      <h2 className="section-heading">{dict.skills_heading}</h2>
      <table className="spec-table">
        <tbody>
          {SKILL_ROWS.map((row) => (
            <tr key={row.key}>
              <th>{dict[row.key]}</th>
              <td>{dict[row.val]}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="skills-gallery">
        {SKILL_FIGURES.map((fig) => (
          <DrawingFrame
            key={fig.id}
            asset={fig}
            captionText={dict[fig.captionKey] || fig.alt}
            onActivate={() => onOpenLightbox(fig)}
            onHoverChange={onHoverChange}
          />
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection({ dict, slideAnimClass }: CommonSectionProps) {
  return (
    <section
      id="pengalaman"
      className={`sheet-container reveal is-visible slide-section ${slideAnimClass}`}
      data-slide="SEC. 04"
    >
      <h2 className="section-heading">{dict.exp_heading}</h2>
      <div className="ledger">
        <div className="ledger-head" aria-hidden="true">
          <span>{dict.exp_col_year}</span>
          <span>{dict.exp_col_role}</span>
          <span>{dict.exp_col_org}</span>
          <span>{dict.exp_col_desc}</span>
        </div>

        {EXPERIENCE_ROWS.map((row) => (
          <div className="ledger-row" key={row.r}>
            <span className="ledger-year">{dict[row.y]}</span>
            <span className="ledger-role">{dict[row.r]}</span>
            <span className="ledger-org">{dict[row.o]}</span>
            <p className="ledger-desc">{dict[row.d]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EducationSection({ dict, slideAnimClass }: CommonSectionProps) {
  return (
    <section
      id="pendidikan"
      className={`sheet-container reveal is-visible slide-section ${slideAnimClass}`}
      data-slide="SEC. 05"
    >
      <div className="edu-cert-grid">
        <div>
          <h2 className="section-heading">{dict.edu_heading}</h2>
          <div className="sub-ledger">
            <div className="sub-ledger-item">
              <div className="sub-ledger-top">
                <span className="sub-ledger-title">{dict.edu1_t}</span>
                <span className="sub-ledger-meta">{dict.edu1_m}</span>
              </div>
              <p className="sub-ledger-desc">{dict.edu1_d}</p>
            </div>
            <div className="sub-ledger-item">
              <div className="sub-ledger-top">
                <span className="sub-ledger-title">{dict.edu2_t}</span>
                <span className="sub-ledger-meta">{dict.edu2_m}</span>
              </div>
              <p className="sub-ledger-desc">{dict.edu2_d}</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="section-heading">{dict.cert_heading}</h2>
          <div className="sub-ledger">
            <div className="sub-ledger-item">
              <div className="sub-ledger-top">
                <span className="sub-ledger-title">{dict.cert1_t}</span>
                <span className="sub-ledger-meta">{dict.cert1_m}</span>
              </div>
              <p className="sub-ledger-desc">{dict.cert1_d}</p>
            </div>
            <div className="sub-ledger-item">
              <div className="sub-ledger-top">
                <span className="sub-ledger-title">{dict.cert2_t}</span>
                <span className="sub-ledger-meta">{dict.cert2_m}</span>
              </div>
              <p className="sub-ledger-desc">{dict.cert2_d}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function UmbrellaEmblem({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`umbrella-emblem ${className}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="48" fill="#111111" />
      <path d="M50 50 L50 6 A44 44 0 0 1 81.1 18.9 Z" fill="#C8102E" />
      <path d="M50 50 L81.1 18.9 A44 44 0 0 1 94 50 Z" fill="#FFFFFF" />
      <path d="M50 50 L94 50 A44 44 0 0 1 81.1 81.1 Z" fill="#C8102E" />
      <path d="M50 50 L81.1 81.1 A44 44 0 0 1 50 94 Z" fill="#FFFFFF" />
      <path d="M50 50 L50 94 A44 44 0 0 1 18.9 81.1 Z" fill="#C8102E" />
      <path d="M50 50 L18.9 81.1 A44 44 0 0 1 6 50 Z" fill="#FFFFFF" />
      <path d="M50 50 L6 50 A44 44 0 0 1 18.9 18.9 Z" fill="#C8102E" />
      <path d="M50 50 L18.9 18.9 A44 44 0 0 1 50 6 Z" fill="#FFFFFF" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="#111111" strokeWidth="2.5" />
    </svg>
  );
}

export function FooterSection({ dict, slideAnimClass }: CommonSectionProps) {
  const [copied, setCopied] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 30, active: false });

  const handleCopyEmail = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const email = 'muhammdfarhnn@gmail.com';
    const done = () => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(done, done);
    } else {
      done();
    }
  };

  const handleCardMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setCardTilt({
      rx: (0.5 - py) * 12,
      ry: (px - 0.5) * 14,
      sx: px * 100,
      sy: py * 100,
      active: true,
    });
  };

  const handleCardLeave = () => {
    setCardTilt({ rx: 0, ry: 0, sx: 50, sy: 30, active: false });
  };

  const toggleFlip = () => setIsFlipped((prev) => !prev);

  return (
    <footer
      id="kontak"
      className={`site-footer sheet-container reveal is-visible slide-section ${slideAnimClass}`}
      data-slide="SEC. 06"
    >
      <div className="contact-flip-header">
        <h2 className="section-title">{dict.ft_title_val}</h2>
      </div>

      <div className="id-card-dock" aria-label="Flippable Umbrella Security ID Card">
        <div className={`id-card-hanger ${cardTilt.active || isFlipped ? 'is-active' : ''}`}>
          <div className="id-lanyard-strap id-lanyard-strap--umbrella" aria-hidden="true" />
          <div className="id-lanyard-clip" aria-hidden="true">
            <span className="id-lanyard-ring" />
          </div>

          <div
            className="id-card-scene"
            onPointerMove={handleCardMove}
            onPointerLeave={handleCardLeave}
            onClick={toggleFlip}
            role="button"
            tabIndex={0}
            aria-pressed={isFlipped}
            aria-label={isFlipped ? 'Flip ID card to front' : 'Flip ID card to contact details'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleFlip();
              }
            }}
            style={{
              ['--tilt-x' as string]: `${cardTilt.rx.toFixed(2)}deg`,
              ['--tilt-y' as string]: `${cardTilt.ry.toFixed(2)}deg`,
              ['--sheen-x' as string]: `${cardTilt.sx.toFixed(1)}%`,
              ['--sheen-y' as string]: `${cardTilt.sy.toFixed(1)}%`,
            }}
          >
            <div className={`id-card-flipper ${isFlipped ? 'is-flipped' : ''}`}>
              {/* FRONT FACE — UMBRELLA SECURITY BADGE */}
              <div className="id-card id-card--front id-card--umbrella">
                <div className="id-card-slot" aria-hidden="true" />
                <div className="id-card-sheen" aria-hidden="true" />

                <div className="id-card-band">
                  <div className="id-card-brand">
                    <UmbrellaEmblem className="umbrella-emblem--sm" />
                    <div className="id-card-brand-text">
                      <span className="id-brand-title">UMBRELLA CORP.</span>
                      <span className="id-brand-sub mono">SECURITY CLEARANCE // LVL 05</span>
                    </div>
                  </div>
                  <span className="id-card-dot id-card-dot--red" aria-hidden="true" />
                </div>

                <div className="id-card-front-grid">
                  <div className="id-card-photo id-card-photo--umbrella">
                    <img
                      src="/assets/aistudio/IMG_20260701_024958_45dfbbc0.png"
                      alt="Muhammad Farhan formal portrait"
                    />
                    <span className="id-photo-level mono">LVL 05</span>
                  </div>

                  <div className="id-card-body">
                    <p className="id-card-name">MUHAMMAD FARHAN</p>
                    <p className="id-card-role">Mechanical Engineer</p>

                    <div className="id-card-meta">
                      <div>
                        <span className="id-card-meta-k">BASE</span>
                        <span className="id-card-meta-v">Jakarta Selatan</span>
                      </div>
                      <div>
                        <span className="id-card-meta-k">STATUS</span>
                        <span className="id-card-meta-v is-umbrella-red">Active</span>
                      </div>
                      <div>
                        <span className="id-card-meta-k">UNIVERSITAS</span>
                        <span className="id-card-meta-v">UNS (2022–2026)</span>
                      </div>
                      <div>
                        <span className="id-card-meta-k">ID CODE</span>
                        <span className="id-card-meta-v">UMB-MF-2026</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="id-card-footer-bar id-card-footer-bar--umbrella">
                  <div className="id-card-barcode" aria-hidden="true" />
                  <span className="id-flip-pill id-flip-pill--umbrella mono">↻ Balik</span>
                </div>
              </div>

              {/* BACK FACE — CONTACT DOSSIER */}
              <div className="id-card id-card--back id-card--umbrella">
                <div className="id-card-slot" aria-hidden="true" />
                <div className="id-card-sheen" aria-hidden="true" />
                <UmbrellaEmblem className="umbrella-emblem--watermark" />

                <div className="id-card-band">
                  <div className="id-card-brand">
                    <UmbrellaEmblem className="umbrella-emblem--sm" />
                    <div className="id-card-brand-text">
                      <span className="id-brand-title">AUTHORIZED ACCESS</span>
                      <span className="id-brand-sub mono">CONTACT DOSSIER // JKT-SEL</span>
                    </div>
                  </div>
                  <span className="id-card-dot id-card-dot--red" aria-hidden="true" />
                </div>

                <p className="id-card-back-status">{dict.ft_status_val}</p>

                <div className="id-card-back-grid">
                  <div className="id-back-block">
                    <span className="dtb-label">{dict.ft_direct_label}</span>
                    <div className="dtb-copy-row">
                      <a
                        href="mailto:muhammdfarhnn@gmail.com"
                        className="tech-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>muhammdfarhnn@gmail.com</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                      <button
                        type="button"
                        className={`cad-chip-btn ${copied ? 'is-copied' : ''}`}
                        onClick={handleCopyEmail}
                      >
                        {copied ? dict.copied_email : dict.copy_email}
                      </button>
                    </div>
                    <a
                      href="https://wa.me/6285156603343"
                      className="tech-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>WhatsApp 085156603343</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>

                  <div className="id-back-block">
                    <span className="dtb-label">{dict.ft_social_label}</span>
                    <a
                      href="https://www.linkedin.com/in/muhammad-farhan-2bba13251/"
                      className="tech-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>LinkedIn / Muhammad Farhan</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>

                <div className="id-card-footer-bar id-card-footer-bar--umbrella">
                  <span className="mono id-umbrella-foot-code">PROPERTY OF UMBRELLA · 01–06</span>
                  <span className="id-flip-pill id-flip-pill--umbrella mono">↻ Depan</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-outline id-flip-btn"
          onClick={toggleFlip}
        >
          {isFlipped ? '↻ Tampilkan Depan ID Card' : '↻ Balik Card untuk Kontak Lengkap'}
        </button>
      </div>

      <div className="contact-meta-foot" style={{ justifyContent: 'center' }}>
        <span className="mono accent-marker">JAKARTA SELATAN · ID</span>
      </div>
    </footer>
  );
}
