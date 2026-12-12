import { useEffect, useRef, useState } from 'react';
import { EL_MOANA_LOGO, type DrawingAsset, type ProjectSheetData } from '../data/portfolio';
import { DrawingFrame } from './DrawingFrame';
import { ToolBadges } from './ToolBadges';

interface ProjectSheetProps {
  project: ProjectSheetData;
  dict: Record<string, string>;
  slideAnimClass: string;
  onOpenLightbox: (asset: DrawingAsset) => void;
  onOpenCaseStudy: (projectId: string, figIndex: number) => void;
  onPlayTeamSplash: (label: string) => void;
  onHoverChange?: (figCode: string | null) => void;
  autoSplashOnView?: boolean;
}

export function ProjectSheet({
  project,
  dict,
  slideAnimClass,
  onOpenLightbox,
  onOpenCaseStudy,
  onPlayTeamSplash,
  onHoverChange,
  autoSplashOnView = false,
}: ProjectSheetProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [sailProgress, setSailProgress] = useState(0);
  const splashShownRef = useRef(false);
  const sailLaneRef = useRef<HTMLDivElement | null>(null);
  const articleRef = useRef<HTMLElement | null>(null);

  const activeAsset = project.figures[selectedIdx] || project.figures[0];

  const handleSelectThumb = (idx: number) => {
    if (idx === selectedIdx) return;
    setSelectedIdx(idx);
    setSwapping(false);
    window.requestAnimationFrame(() => setSwapping(true));
  };

  useEffect(() => {
    if (!autoSplashOnView || !project.teamSplashLabel || splashShownRef.current) return;
    const node = articleRef.current;
    if (!node || !('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !splashShownRef.current) {
            splashShownRef.current = true;
            onPlayTeamSplash(project.teamSplashLabel!);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [autoSplashOnView, project.teamSplashLabel, onPlayTeamSplash]);

  useEffect(() => {
    if (!project.transitionImage) return;
    const lane = sailLaneRef.current;
    if (!lane) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSailProgress(0.5);
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = lane.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      // 0 when lane enters near bottom of viewport, 1 when it passes upper 15%
      const start = vh * 0.92;
      const end = vh * 0.12;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.min(1, Math.max(0, raw));
      setSailProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [project.transitionImage]);

  return (
    <article
      ref={articleRef}
      id={project.id}
      className={`project-sheet reveal is-visible slide-section ${slideAnimClass}`}
      data-slide="SHEET"
      data-category={project.category}
      aria-labelledby={`${project.id}-title`}
    >
      {project.transitionImage && (
        <div
          ref={sailLaneRef}
          className="boat-lane"
          aria-hidden="true"
          style={{ ['--sail-progress' as string]: sailProgress.toFixed(4) }}
        >
          <div className="boat-lane-waterline" />
          <div className="boat-lane-craft">
            <img
              className="boat-lane-img"
              src={project.transitionImage}
              width={593}
              height={255}
              alt=""
            />
            <div className="boat-sail-wake">
              <svg viewBox="0 0 640 72" preserveAspectRatio="none">
                <path
                  className="wake-foam wake-foam--back"
                  d="M 18 26 Q 90 14 170 24 T 330 22 T 500 28 T 638 20"
                />
                <path
                  className="wake-foam wake-foam--mid"
                  d="M 48 36 Q 130 24 220 35 T 400 32 T 632 38"
                />
                <path
                  className="wake-foam wake-foam--front"
                  d="M 96 47 Q 185 37 290 46 T 490 44 T 636 48"
                />
                <ellipse className="wake-splash wake-splash--bow" cx="46" cy="28" rx="22" ry="5" />
                <ellipse className="wake-splash wake-splash--stern" cx="310" cy="36" rx="34" ry="6" />
              </svg>
            </div>
          </div>
        </div>
      )}
      <div className="sheet-header">
        <div className="sheet-header-main">
          <span className="sheet-number">{project.sheetNumber}</span>
          <h3
            id={`${project.id}-title`}
            className="sheet-title"
            onClick={() => onOpenCaseStudy(project.id, selectedIdx)}
            title={dict.case_open}
          >
            {dict[project.titleKey]}
          </h3>
        </div>

        {project.hasTeamCrest && project.teamSplashLabel && (
          <button
            type="button"
            className="team-crest"
            aria-label="Replay El-Moana BUV UNS team splash"
            onClick={() => onPlayTeamSplash(project.teamSplashLabel!)}
          >
            <div className="team-crest-emblem">
              <img
                src={EL_MOANA_LOGO}
                width={56}
                height={84}
                loading="eager"
                referrerPolicy="no-referrer"
                alt="El-Moana BUV UNS Team Logo"
              />
            </div>
            <div className="team-crest-meta">
              <span className="team-crest-kicker">{dict.crest_kicker}</span>
              <span className="team-crest-name">EL-MOANA · BUV UNS</span>
            </div>
          </button>
        )}
      </div>

      <div className="sheet-main">
        <div className="sheet-media-col">
          <DrawingFrame
            asset={activeAsset}
            captionText={dict[activeAsset.captionKey] || activeAsset.alt}
            onActivate={() => onOpenLightbox(activeAsset)}
            onHoverChange={onHoverChange}
            className="sheet-lead-media"
            isSwapping={swapping}
          />

          {project.figures.length > 1 && (
            <div className="sheet-gallery">
              {project.figures.map((fig, idx) => (
                <DrawingFrame
                  key={fig.id}
                  asset={fig}
                  captionText={dict[fig.captionKey] || fig.alt}
                  onActivate={() => handleSelectThumb(idx)}
                  onHoverChange={onHoverChange}
                  showCropMarks={false}
                  showCaption={false}
                  isThumb
                  isSelected={idx === selectedIdx}
                  ariaLabel={`Show ${fig.figCode}`}
                />
              ))}
            </div>
          )}
        </div>

        <div className="sheet-info">
          <table className="title-block">
            <tbody>
              <tr>
                <th>{dict.tb_project}</th>
                <td>{dict[project.projectKey]}</td>
              </tr>
              <tr>
                <th>{dict.tb_year}</th>
                <td>{dict[project.yearKey]}</td>
              </tr>
              <tr>
                <th>{dict.tb_role}</th>
                <td>{dict[project.roleKey]}</td>
              </tr>
              <tr>
                <th>{dict.tb_tools}</th>
                <td>
                  <ToolBadges toolsText={dict[project.toolsKey]} />
                </td>
              </tr>
              <tr>
                <th>{dict.tb_result}</th>
                <td>{dict[project.resultKey]}</td>
              </tr>
            </tbody>
          </table>

          <ul className="sheet-bullets">
            {project.bulletKeys.map((bKey) => (
              <li key={bKey}>{dict[bKey]}</li>
            ))}
          </ul>

          <div>
            <button
              type="button"
              className="cad-chip-btn"
              onClick={() => onOpenCaseStudy(project.id, selectedIdx)}
            >
              {dict.case_open}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
