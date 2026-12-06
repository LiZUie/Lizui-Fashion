import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CATEGORIES, type CategoryId, type FashionItem } from '../data/catalog';
import { useWebHaptics } from '../hooks/useWebHaptics';
import {
  DURATION_ENTER,
  DURATION_EXIT,
  EASE_EXIT,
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
  const { triggerHaptic } = useWebHaptics();
  const safeIndex = items.length > 0 ? Math.min(activeIndex, items.length - 1) : 0;
  const activeItem = items[safeIndex] ?? null;

  useEffect(() => {
    const track = railTrackRef.current;
    if (!track) return;
    const activeEl = track.querySelector<HTMLElement>(`[data-rack-idx="${safeIndex}"]`);
    if (activeEl && (window.innerWidth < 768 || items.length > 8)) {
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [safeIndex, items.length]);

  const stepIndex = (delta: number) => {
    if (items.length === 0) return;
    triggerHaptic('light');
    const next = (safeIndex + delta + items.length) % items.length;
    onHoverIndex(next);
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

            {/* Hanging Garments Row */}
            <div
              ref={railTrackRef}
              className={`rack-items-track ${items.length > 9 ? 'is-scrollable' : ''}`}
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
                const primaryColor = item.colorways[0];
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    data-rack-idx={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileTap={{ scale: 0.96 }}
                    transition={{
                      opacity: { duration: DURATION_ENTER, ease: EASE_OUT, delay: staggerDelay(idx) },
                      y: { duration: DURATION_ENTER, ease: EASE_OUT, delay: staggerDelay(idx) },
                      scale: SPRING_HOVER,
                    }}
                    className={`rack-item-btn ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => onHoverIndex(idx)}
                    onFocus={() => onHoverIndex(idx)}
                    onClick={() => {
                      triggerHaptic('medium');
                      onOpenPreview(item);
                    }}
                    aria-label={`Inspect ${item.name} (${item.categoryLabel})`}
                    style={{
                      ['--item-scale' as string]: item.rackScale,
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
            <div className="rack-caption">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.18, ease: EASE_OUT },
                  }}
                  exit={{
                    opacity: 0,
                    y: -4,
                    transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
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
