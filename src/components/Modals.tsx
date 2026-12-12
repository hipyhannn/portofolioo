import { useEffect, useState } from 'react';
import {
  EL_MOANA_LOGO,
  type DrawingAsset,
  type ProjectSheetData,
} from '../data/portfolio';
import { ToolBadges } from './ToolBadges';

interface LightboxModalProps {
  assets: DrawingAsset[];
  activeIndex: number;
  dict: Record<string, string>;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function LightboxModal({
  assets,
  activeIndex,
  dict,
  onClose,
  onSelectIndex,
}: LightboxModalProps) {
  const asset = assets[activeIndex];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + assets.length) % assets.length);
      else if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % assets.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, assets.length, onClose, onSelectIndex]);

  if (!asset) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${asset.figCode} ${dict[asset.captionKey] || asset.alt}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-bar">
        <span className="mono">
          {asset.figCode} — {dict[asset.captionKey] || asset.alt}
        </span>
        <button type="button" className="lightbox-btn" onClick={onClose}>
          {dict.lb_close}
        </button>
      </div>

      <div className="lightbox-stage">
        <img src={asset.src} alt={asset.alt} referrerPolicy="no-referrer" />
      </div>

      <div className="lightbox-thumbs" role="list">
        {assets.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`lightbox-thumb-btn ${idx === activeIndex ? 'is-active' : ''}`}
            aria-label={`Image ${idx + 1}: ${item.figCode}`}
            onClick={() => onSelectIndex(idx)}
          >
            <img src={item.src} alt={item.alt} referrerPolicy="no-referrer" />
          </button>
        ))}
      </div>

      <div className="lightbox-controls">
        <button
          type="button"
          className="lightbox-btn"
          onClick={() => onSelectIndex((activeIndex - 1 + assets.length) % assets.length)}
        >
          {dict.lb_prev}
        </button>
        <span className="mono" style={{ opacity: 0.75 }}>
          {String(activeIndex + 1).padStart(2, '0')} / {String(assets.length).padStart(2, '0')}
        </span>
        <button
          type="button"
          className="lightbox-btn"
          onClick={() => onSelectIndex((activeIndex + 1) % assets.length)}
        >
          {dict.lb_next}
        </button>
      </div>
    </div>
  );
}

interface CaseStudyModalProps {
  projects: ProjectSheetData[];
  projectIndex: number;
  initialFigIndex: number;
  dict: Record<string, string>;
  onClose: () => void;
  onChangeProject: (nextIndex: number) => void;
  onOpenLightbox: (asset: DrawingAsset) => void;
}

export function CaseStudyModal({
  projects,
  projectIndex,
  initialFigIndex,
  dict,
  onClose,
  onChangeProject,
  onOpenLightbox,
}: CaseStudyModalProps) {
  const project = projects[projectIndex];
  const [figIndex, setFigIndex] = useState(initialFigIndex);
  const [swapping, setSwapping] = useState(false);

  useEffect(() => {
    setFigIndex(initialFigIndex < project.figures.length ? initialFigIndex : 0);
  }, [projectIndex, initialFigIndex, project.figures.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onChangeProject((projectIndex - 1 + projects.length) % projects.length);
      else if (e.key === 'ArrowRight') onChangeProject((projectIndex + 1) % projects.length);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [projectIndex, projects.length, onClose, onChangeProject]);

  const activeFig = project.figures[figIndex] || project.figures[0];

  const selectFig = (idx: number) => {
    const wrapped = (idx + project.figures.length) % project.figures.length;
    setFigIndex(wrapped);
    setSwapping(false);
    window.requestAnimationFrame(() => setSwapping(true));
  };

  return (
    <div className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-modal-title">
      <div className="case-modal-backdrop" onClick={onClose} />
      <div className="case-modal-panel">
        <span className="crop-mark crop-mark--tl" aria-hidden="true" />
        <span className="crop-mark crop-mark--tr" aria-hidden="true" />
        <span className="crop-mark crop-mark--bl" aria-hidden="true" />
        <span className="crop-mark crop-mark--br" aria-hidden="true" />

        <div className="case-modal-bar">
          <div className="case-modal-bar-left">
            <span className="sheet-number">{project.sheetNumber}</span>
            <h3 id="case-modal-title" className="case-modal-title">
              {dict[project.titleKey]}
            </h3>
          </div>
          <div className="case-modal-bar-actions">
            <button
              type="button"
              className="cad-chip-btn"
              onClick={() => onChangeProject((projectIndex - 1 + projects.length) % projects.length)}
            >
              {dict.case_prev}
            </button>
            <button
              type="button"
              className="cad-chip-btn"
              onClick={() => onChangeProject((projectIndex + 1) % projects.length)}
            >
              {dict.case_next}
            </button>
            <button type="button" className="cad-chip-btn" onClick={onClose}>
              {dict.lb_close}
            </button>
          </div>
        </div>

        <div className="case-modal-body">
          <div className="case-modal-gallery">
            <div className={`case-stage-frame ${swapping ? 'is-swapping' : ''}`}>
              <img
                src={activeFig.src}
                alt={activeFig.alt}
                referrerPolicy="no-referrer"
                onClick={() => onOpenLightbox(activeFig)}
              />
              {project.figures.length > 1 && (
                <>
                  <button
                    type="button"
                    className="case-stage-nav case-stage-nav--prev"
                    aria-label="Previous image"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectFig(figIndex - 1);
                    }}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="case-stage-nav case-stage-nav--next"
                    aria-label="Next image"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectFig(figIndex + 1);
                    }}
                  >
                    →
                  </button>
                </>
              )}
              <span className="case-stage-counter">
                {String(figIndex + 1).padStart(2, '0')} / {String(project.figures.length).padStart(2, '0')}
              </span>
            </div>

            <div className="case-stage-caption">
              <span className="fig-code">{activeFig.figCode}</span>
              <span>{dict[activeFig.captionKey] || activeFig.alt}</span>
            </div>

            {project.figures.length > 1 && (
              <div className="case-thumbs" role="list">
                {project.figures.map((fig, idx) => (
                  <button
                    key={fig.id}
                    type="button"
                    className={`case-thumb-btn ${idx === figIndex ? 'is-active' : ''}`}
                    aria-label={`Figure ${idx + 1}`}
                    onClick={() => selectFig(idx)}
                  >
                    <img src={fig.src} alt={fig.alt} referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="case-modal-details">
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

            <div className="case-section-label mono">{dict.case_notes_label}</div>
            <ul className="sheet-bullets">
              {project.bulletKeys.map((bKey) => (
                <li key={bKey}>{dict[bKey]}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

interface TeamSplashModalProps {
  label: string;
  hint: string;
  onDismiss: () => void;
}

export function TeamSplashModal({ onDismiss }: TeamSplashModalProps) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 1650);
    return () => {
      window.clearTimeout(timer);
    };
  }, [onDismiss]);

  const depthOffsets = [-6, -4, -2, 0, 2, 4, 6];

  return (
    <div className="team-splash" aria-hidden="true">
      <div className="team-splash-3d">
        {depthOffsets.map((z) => {
          const isFront = z === 6;
          return (
            <img
              key={z}
              className={`team-splash-layer ${isFront ? 'team-splash-layer--front' : 'team-splash-layer--depth'}`}
              style={{ transform: `translateZ(${z}px)` }}
              src={EL_MOANA_LOGO}
              width={220}
              height={330}
              referrerPolicy="no-referrer"
              alt=""
            />
          );
        })}
      </div>
    </div>
  );
}
