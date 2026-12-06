import { useEffect, useRef } from 'react';
import { CATEGORIES, type CategoryId, type FashionItem } from '../data/catalog';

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

      {/* Category Filter Strip */}
      <div className="rack-filters" role="tablist" aria-label="Filter collection by category">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`rack-filter-pill ${isSelected ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(cat.id)}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {items.length === 0 ? (
        <div className="rack-empty-state" role="status">
          <p className="rack-empty-state__title">No pieces found in this category.</p>
          <button
            type="button"
            className="pill-cta"
            onClick={() => onSelectCategory('all')}
          >
            RESET FILTER
          </button>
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
                  <button
                    key={item.id}
                    type="button"
                    data-rack-idx={idx}
                    className={`rack-item-btn ${isActive ? 'is-active' : ''}`}
                    onMouseEnter={() => onHoverIndex(idx)}
                    onFocus={() => onHoverIndex(idx)}
                    onClick={() => onOpenPreview(item)}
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
                  </button>
                );
              })}
            </div>

            {/* Step Controls (mobile + scrollable desktop rack) */}
            <div className={`rack-mobile-nav ${items.length > 9 ? 'is-desktop-visible' : ''}`}>
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={() => stepIndex(-1)}
                aria-label="Previous piece on rack"
              >
                ‹
              </button>
              <span className="rack-mobile-counter" aria-live="polite">
                {safeIndex + 1} / {items.length}
              </span>
              <button
                type="button"
                className="circle-arrow-btn"
                onClick={() => stepIndex(1)}
                aria-label="Next piece on rack"
              >
                ›
              </button>
            </div>
          </div>

          {/* Active Garment Caption & Availability CTA */}
          {activeItem && (
            <div className="rack-caption">
              <div className="rack-caption__meta">
                <span className="rack-caption__cat">{activeItem.categoryLabel}</span>
                <span className="rack-caption__sep" aria-hidden="true">
                  /
                </span>
                <span className="rack-caption__price">${activeItem.price}</span>
              </div>
              <p className="rack-caption__title">{activeItem.name}</p>
              <div className="rack-caption__actions">
                <button
                  type="button"
                  className="pill-cta"
                  onClick={() => onOpenDetail(activeItem)}
                >
                  SEE AVAILABILITY
                </button>
                <button
                  type="button"
                  className="rack-inspect-link"
                  onClick={() => onOpenPreview(activeItem)}
                >
                  QUICK INSPECT
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
