import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { FashionItem } from '../data/catalog';
import { useWebHaptics } from '../hooks/useWebHaptics';
import {
  DURATION_ENTER,
  DURATION_EXIT,
  EASE_EXIT,
  EASE_OUT,
  SPRING_HOVER,
  SPRING_PILL,
} from '../lib/motion';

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
  const { triggerHaptic } = useWebHaptics();

  useEffect(() => {
    setAngle('front');
    setColorwayIdx(0);
  }, [item.id]);

  const currentIdx = items.findIndex((x) => x.id === item.id);
  const goPrev = () => {
    if (items.length <= 1) return;
    triggerHaptic('light');
    const prev = items[(currentIdx - 1 + items.length) % items.length];
    onSelectItem(prev);
  };
  const goNext = () => {
    if (items.length <= 1) return;
    triggerHaptic('light');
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
    <motion.div
      className="preview-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.name} preview`}
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: DURATION_ENTER, ease: EASE_OUT },
      }}
      exit={{
        opacity: 0,
        transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
      }}
    >
      <button
        type="button"
        className="preview-backdrop-hit"
        onClick={onClose}
        aria-label="Close preview overlay"
      />

      {/* Left / Right Circular Navigation Arrows */}
      {items.length > 1 && (
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={SPRING_HOVER}
          className="circle-arrow-btn preview-nav preview-nav--prev"
          onClick={goPrev}
          aria-label="Previous item"
        >
          ‹
        </motion.button>
      )}

      <motion.div
        className="preview-stage"
        initial={{ opacity: 0, scale: 0.94, y: 8 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
          transition: { duration: DURATION_ENTER, ease: EASE_OUT },
        }}
        exit={{
          opacity: 0,
          scale: 0.96,
          y: 6,
          transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
        }}
      >
        <div className="preview-visual-row">
          <div
            className={`preview-garment-frame ${
              angle === 'back' && !hasRealBack ? 'is-detail-zoom' : ''
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`${item.id}-${colorway.id}-${angle}`}
                src={displaySrc}
                alt={`${item.name} ${colorway.name} ${angle} view`}
                width={821}
                height={1100}
                initial={{ opacity: 0, scale: 0.96, rotateY: angle === 'back' ? -14 : 14 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  rotateY: 0,
                  transition: { duration: 0.22, ease: EASE_OUT },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.97,
                  transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
                }}
                className="preview-garment-img"
                style={
                  colorway.filterCss ? { filter: colorway.filterCss } : undefined
                }
              />
            </AnimatePresence>
          </div>

          {/* Hangtag Colorway Swatches */}
          {item.colorways.length > 1 && (
            <div className="preview-hangtags" aria-label="Colorway hangtags">
              {item.colorways.map((cw, idx) => {
                const isSelected = idx === colorwayIdx;
                return (
                  <motion.button
                    key={cw.id}
                    type="button"
                    whileHover={{ y: 4, rotate: -2 }}
                    whileTap={{ scale: 0.93 }}
                    transition={SPRING_HOVER}
                    className={`hangtag-btn ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => {
                      triggerHaptic('light');
                      setColorwayIdx(idx);
                    }}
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
                  </motion.button>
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
              onClick={() => {
                triggerHaptic('light');
                setAngle('front');
              }}
            >
              {angle === 'front' && (
                <motion.span
                  layoutId="preview-angle-pill"
                  className="angle-toggle__pill"
                  transition={SPRING_PILL}
                />
              )}
              <span className="angle-toggle__label">FRONT</span>
            </button>
            <button
              type="button"
              className={`angle-toggle__btn ${angle === 'back' ? 'is-active' : ''}`}
              aria-pressed={angle === 'back'}
              onClick={() => {
                triggerHaptic('light');
                setAngle('back');
              }}
            >
              {angle === 'back' && (
                <motion.span
                  layoutId="preview-angle-pill"
                  className="angle-toggle__pill"
                  transition={SPRING_PILL}
                />
              )}
              <span className="angle-toggle__label">{secondToggleLabel}</span>
            </button>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_HOVER}
            className="pill-cta pill-cta--primary"
            onClick={() => {
              triggerHaptic('medium');
              onOpenDetail(item, colorway.id);
            }}
          >
            SEE AVAILABILITY
          </motion.button>
        </div>
      </motion.div>

      {items.length > 1 && (
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          transition={SPRING_HOVER}
          className="circle-arrow-btn preview-nav preview-nav--next"
          onClick={goNext}
          aria-label="Next item"
        >
          ›
        </motion.button>
      )}
    </motion.div>
  );
}
