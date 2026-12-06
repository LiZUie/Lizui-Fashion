import { useEffect, useState } from 'react';
import type { FashionItem } from '../data/catalog';

interface GarmentPreviewModalProps {
  items: FashionItem[];
  item: FashionItem;
  onClose: () => void;
  onSelectItem: (item: FashionItem) => void;
  onOpenDetail: (item: FashionItem, colorwayId: string) => void;
}

function getContrastInk(hex: string): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? '#0D0D0D' : '#FFFFFF';
}

export function GarmentPreviewModal({
  items,
  item,
  onClose,
  onSelectItem,
  onOpenDetail,
}: GarmentPreviewModalProps) {
  const [angle, setAngle] = useState<'front' | 'back'>('front');
  const [colorwayIdx, setColorwayIdx] = useState(0);

  useEffect(() => {
    setAngle('front');
    setColorwayIdx(0);
  }, [item.id]);

  const currentIdx = items.findIndex((x) => x.id === item.id);
  const goPrev = () => {
    if (items.length <= 1) return;
    const prev = items[(currentIdx - 1 + items.length) % items.length];
    onSelectItem(prev);
  };
  const goNext = () => {
    if (items.length <= 1) return;
    const next = items[(currentIdx + 1) % items.length];
    onSelectItem(next);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const colorway = item.colorways[colorwayIdx] ?? item.colorways[0];
  const hasRealBack = Boolean(colorway.backImage);
  const displaySrc =
    angle === 'back' && colorway.backImage
      ? colorway.backImage
      : colorway.frontImage;

  const secondToggleLabel = hasRealBack ? 'BACK' : 'DETAIL';

  return (
    <div
      className="preview-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} preview`}
    >
      <button
        type="button"
        className="preview-backdrop-hit"
        onClick={onClose}
        aria-label="Close preview overlay"
      />

      {/* Left / Right Circular Navigation Arrows */}
      {items.length > 1 && (
        <button
          type="button"
          className="circle-arrow-btn preview-nav preview-nav--prev"
          onClick={goPrev}
          aria-label="Previous item"
        >
          ‹
        </button>
      )}

      <div className="preview-stage">
        <div className="preview-visual-row">
          <div
            className={`preview-garment-frame ${
              angle === 'back' && !hasRealBack ? 'is-detail-zoom' : ''
            }`}
          >
            <img
              key={`${item.id}-${colorway.id}-${angle}`}
              src={displaySrc}
              alt={`${item.name} ${colorway.name} ${angle} view`}
              width={821}
              height={1100}
              className="preview-garment-img"
              style={
                colorway.filterCss ? { filter: colorway.filterCss } : undefined
              }
            />
          </div>

          {/* Hangtag Colorway Swatches */}
          {item.colorways.length > 1 && (
            <div className="preview-hangtags" aria-label="Colorway hangtags">
              {item.colorways.map((cw, idx) => {
                const isSelected = idx === colorwayIdx;
                return (
                  <button
                    key={cw.id}
                    type="button"
                    className={`hangtag-btn ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setColorwayIdx(idx)}
                    aria-pressed={isSelected}
                    aria-label={`Select colorway ${cw.name}`}
                    style={{ ['--tag-color' as string]: cw.swatchHex }}
                  >
                    <span className="hangtag-string" aria-hidden="true" />
                    <span className="hangtag-card">
                      <span className="hangtag-hole" aria-hidden="true" />
                      <span
                        className="hangtag-name"
                        style={{ color: getContrastInk(cw.swatchHex) }}
                      >
                        {cw.name}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="preview-controls">
          <h2 className="preview-title">{item.name}</h2>
          <p className="preview-subtitle">
            {item.categoryLabel} • {colorway.name} • ${item.price}
          </p>

          <div className="angle-toggle" role="group" aria-label="Garment angle">
            <button
              type="button"
              className={`angle-toggle__btn ${angle === 'front' ? 'is-active' : ''}`}
              aria-pressed={angle === 'front'}
              onClick={() => setAngle('front')}
            >
              FRONT
            </button>
            <button
              type="button"
              className={`angle-toggle__btn ${angle === 'back' ? 'is-active' : ''}`}
              aria-pressed={angle === 'back'}
              onClick={() => setAngle('back')}
            >
              {secondToggleLabel}
            </button>
          </div>

          <button
            type="button"
            className="pill-cta pill-cta--primary"
            onClick={() => onOpenDetail(item, colorway.id)}
          >
            SEE AVAILABILITY
          </button>
        </div>
      </div>

      {items.length > 1 && (
        <button
          type="button"
          className="circle-arrow-btn preview-nav preview-nav--next"
          onClick={goNext}
          aria-label="Next item"
        >
          ›
        </button>
      )}
    </div>
  );
}
