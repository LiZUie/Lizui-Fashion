import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CATEGORIES, type CategoryId, type FashionItem } from '../data/catalog';
import { useWebHaptics } from '../hooks/useWebHaptics';
import {
  EASE_OUT,
  SPRING_HOVER,
  SPRING_PILL,
  staggerDelay,
} from '../lib/motion';

interface ClothingRackProps {
  items: FashionItem[];
  activeCategory: 'all' | CategoryId;
  activeIndex: number;
  isBlurred: boolean;
  onSelectCategory: (cat: 'all' | CategoryId) => void;
  onHoverIndex: (index: number) => void;
  onOpenPreview: (item: FashionItem) => void;
  onOpenDetail: (item: FashionItem) => void;
}

const RACK_SPRING = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 28,
  mass: 0.85,
};

export function ClothingRack({
  items,
  activeCategory,
  activeIndex,
  isBlurred,
  onSelectCategory,
  onHoverIndex,
  onOpenPreview,
  onOpenDetail,
}: ClothingRackProps) {
  const railTrackRef = useRef<HTMLDivElement>(null);
  const [pointerTilt, setPointerTilt] = useState(0);
  const { triggerHaptic } = useWebHaptics();
  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0;
  const activeItem = items[safeIndex] ?? null;

  const scrollToItem = (idx: number) => {
    const track = railTrackRef.current;
    if (!track) return;
    const targetEl = track.querySelector<HTMLElement>(`[data-rack-idx="${idx}"]`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  const stepIndex = (delta: number) => {
    if (items.length === 0) return;
    triggerHaptic('light');
    const next = (safeIndex + delta + items.length) % items.length;
    onHoverIndex(next);
    scrollToItem(next);
  };

  return (
    <section
      className={`rack-stage ${isBlurred ? 'is-blurred' : ''}`}
      aria-label="Interactive clothing rack"
    >
      <h1 className="sr-only">
        Lizui-Fashion Interactive Streetwear Rack Collection
      </h1>

      {/* Category Filter Strip with spring-animated active pill */}
      <div className="rack-filters" role="tablist" aria-label="Filter collection by category">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              whileTap={{ scale: 0.96 }}
              transition={SPRING_HOVER}
              className={`rack-filter-pill ${isSelected ? 'is-active' : ''}`}
              onClick={() => {
                triggerHaptic('light');
                setPointerTilt(0);
                onSelectCategory(cat.id);
              }}
            >
              {isSelected && (
                <motion.span
                  layoutId="rack-category-pill"
                  className="rack-filter-pill__bg"
                  transition={SPRING_PILL}
                />
              )}
              <span className="rack-filter-pill__label">{cat.label}</span>
            </motion.button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="rack-empty-state" role="status">
          <p className="rack-empty-state__title">No pieces found in this category.</p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_HOVER}
            className="pill-cta"
            onClick={() => {
              triggerHaptic('medium');
              onSelectCategory('all');
            }}
          >
            RESET FILTER
          </motion.button>
        </div>
      ) : (
        <>
          <div className="rack-assembly">
            {/* Horizontal Brushed Chrome Rail */}
            <div className="rack-rail" aria-hidden="true">
              <span className="rack-rail__bracket rack-rail__bracket--left" />
              <span className="rack-rail__bar" />
              <span className="rack-rail__bracket rack-rail__bracket--right" />
            </div>

            {/* Hanging Garments Row (true 3D perspective driven via Motion) */}
            <div
              ref={railTrackRef}
              className={`rack-items-track ${items.length > 9 ? 'is-scrollable' : ''}`}
              onMouseLeave={() => setPointerTilt(0)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  stepIndex(1);
                } else if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  stepIndex(-1);
                }
              }}
            >
              {items.map((item, idx) => {
                const isActive = idx === safeIndex;
                const diff = idx - safeIndex;
                const primaryColor = item.colorways[0];

                // Fan neighbors open in 3D around the hovered garment
                const restRotateY = diff < 0 ? 62 : diff > 0 ? -62 : pointerTilt * 0.9;
                const restRotateZ = isActive ? pointerTilt * 0.25 : 0;
                const pushX = diff < 0 ? -24 : diff > 0 ? 24 : 0;
                const targetScale = isActive
                  ? item.rackScale * 1.14
                  : item.rackScale * 0.88;
                const zOrder = isActive ? 30 : Math.max(2, 20 - Math.abs(diff));

                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    data-rack-idx={idx}
                    initial={{ opacity: 0, y: 8, rotateY: restRotateY, scale: targetScale }}
                    animate={{
                      opacity: 1,
                      y: isActive ? -2 : 0,
                      x: pushX,
                      rotateY: restRotateY,
                      rotateZ: restRotateZ,
                      scale: targetScale,
                    }}
                    whileTap={{ scale: item.rackScale * 1.05 }}
                    transition={{
                      ...RACK_SPRING,
                      opacity: { duration: 0.2, ease: EASE_OUT, delay: staggerDelay(idx) },
                    }}
                    className={`rack-item-btn ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => {
                      if (idx !== safeIndex) {
                        setPointerTilt(0);
                        onHoverIndex(idx);
                      }
                    }}
                    onMouseMove={(e) => {
                      if (!isActive) return;
                      const rect = e.currentTarget.getBoundingClientRect();
                      const relX = (e.clientX - rect.left) / rect.width - 0.5;
                      setPointerTilt(Math.max(-8, Math.min(8, relX * 16)));
                    }}
                    onFocus={() => {
                      setPointerTilt(0);
                      onHoverIndex(idx);
                    }}
                    onClick={() => {
                      triggerHaptic('medium');
                      onOpenPreview(item);
                    }}
                    aria-label={`Inspect ${item.name} (${item.categoryLabel})`}
                    style={{
                      zIndex: zOrder,
                      transformPerspective: 1000,
                      ['--item-top' as string]: `${item.rackTopOffset}px`,
                    }}
                  >
                    <span className="rack-item-img-wrap">
                      {item.needsRailHook && (
                        <svg
                          className="rack-clip-hook"
                          viewBox="0 0 60 64"
                          width="36"
                          height="38"
                          aria-hidden="true"
                        >
                          <path
                            d="M30 4 C35 4 38 8 36 12 C34 16 30 17 30 22 L30 34"
                            fill="none"
                            stroke="#6F747A"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                          />
                          <rect
                            x="14"
                            y="33"
                            width="32"
                            height="12"
                            rx="3"
                            fill="#4A3222"
                          />
                          <rect
                            x="25"
                            y="43"
                            width="10"
                            height="12"
                            rx="2"
                            fill="#8C9197"
                          />
                        </svg>
                      )}
                      <img
                        src={primaryColor.frontImage}
                        alt={item.name}
                        width={821}
                        height={1100}
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        className="rack-item-img"
                        style={
                          primaryColor.filterCss
                            ? { filter: primaryColor.filterCss }
                            : undefined
                        }
                      />
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Step Controls */}
            <div className={`rack-mobile-nav ${items.length > 9 ? 'is-desktop-visible' : ''}`}>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_HOVER}
                className="circle-arrow-btn"
                onClick={() => stepIndex(-1)}
                aria-label="Previous piece on rack"
              >
                ‹
              </motion.button>
              <span className="rack-mobile-counter" aria-live="polite">
                {safeIndex + 1} / {items.length}
              </span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                transition={SPRING_HOVER}
                className="circle-arrow-btn"
                onClick={() => stepIndex(1)}
                aria-label="Next piece on rack"
              >
                ›
              </motion.button>
            </div>
          </div>

          {/* Active Garment Caption & Availability CTA */}
          {activeItem && (
            <div className={`rack-caption ${isBlurred ? 'is-hidden' : ''}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0.35, y: 4 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.14, ease: EASE_OUT },
                  }}
                  exit={{
                    opacity: 0,
                    transition: { duration: 0.06 },
                  }}
                  className="rack-caption__swap"
                >
                  <div className="rack-caption__meta">
                    <span className="rack-caption__cat">{activeItem.categoryLabel}</span>
                    <span className="rack-caption__sep" aria-hidden="true">
                      /
                    </span>
                    <span className="rack-caption__price">${activeItem.price}</span>
                  </div>
                  <p className="rack-caption__title">{activeItem.name}</p>
                </motion.div>
              </AnimatePresence>
              <div className="rack-caption__actions">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_HOVER}
                  className="pill-cta"
                  onClick={() => {
                    triggerHaptic('medium');
                    onOpenDetail(activeItem);
                  }}
                >
                  SEE AVAILABILITY
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_HOVER}
                  className="rack-inspect-link"
                  onClick={() => {
                    triggerHaptic('light');
                    onOpenPreview(activeItem);
                  }}
                >
                  QUICK INSPECT
                </motion.button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
