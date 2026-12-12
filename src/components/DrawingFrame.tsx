import { useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { DrawingAsset } from '../data/portfolio';

interface DrawingFrameProps {
  asset: DrawingAsset;
  captionText: string;
  onActivate: () => void;
  onHoverChange?: (figCode: string | null) => void;
  showCropMarks?: boolean;
  showCaption?: boolean;
  className?: string;
  isThumb?: boolean;
  isSelected?: boolean;
  isSwapping?: boolean;
  ariaLabel?: string;
}

export function DrawingFrame({
  asset,
  captionText,
  onActivate,
  onHoverChange,
  showCropMarks = true,
  showCaption = true,
  className = '',
  isThumb = false,
  isSelected = false,
  isSwapping = false,
  ariaLabel,
}: DrawingFrameProps) {
  const [missing, setMissing] = useState(false);

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!missing) onActivate();
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (isThumb || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -3.5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 3.5;
    e.currentTarget.style.transform = `perspective(760px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
    onHoverChange?.(null);
  };

  return (
    <figure
      className={`drawing-figure ${isSelected ? 'is-selected' : ''} ${isSwapping ? 'is-swapping' : ''} ${className}`}
    >
      <div
        className={`drawing-frame drawing-frame--interactive ${missing ? 'is-missing' : ''}`}
        tabIndex={0}
        role="button"
        aria-label={ariaLabel || `Inspect ${asset.figCode}`}
        onClick={() => {
          if (!missing) onActivate();
        }}
        onKeyDown={handleKeyDown}
        onPointerEnter={() => onHoverChange?.(asset.figCode)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        {showCropMarks && !isThumb && (
          <>
            <span className="crop-mark crop-mark--tl" aria-hidden="true" />
            <span className="crop-mark crop-mark--tr" aria-hidden="true" />
            <span className="crop-mark crop-mark--bl" aria-hidden="true" />
            <span className="crop-mark crop-mark--br" aria-hidden="true" />
          </>
        )}
        <div
          className={`drawing-media ${asset.fitContain ? 'fit-contain' : ''} ${asset.isWater ? 'drawing-media--water' : ''}`}
        >
          <img
            src={asset.src}
            alt={asset.alt}
            loading="eager"
            referrerPolicy="no-referrer"
            onLoad={() => setMissing(false)}
            onError={() => setMissing(true)}
          />
          {asset.isWater && !missing && (
            <div className="water-surface" aria-hidden="true">
              <div className="water-surface-line" />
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
              </svg>
            </div>
          )}
          <div className="drawing-placeholder" aria-hidden="true">
            <span className="drawing-placeholder-label">{asset.fallbackLabel}</span>
          </div>
        </div>
      </div>
      {showCaption && !isThumb && (
        <figcaption className="drawing-caption">
          <span className="fig-code">{asset.figCode}</span>
          <span>{captionText}</span>
        </figcaption>
      )}
    </figure>
  );
}
