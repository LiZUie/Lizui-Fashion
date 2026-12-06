import { useState } from 'react';
import { motion } from 'motion/react';
import { CATEGORIES, type CategoryId, type FashionItem } from '../data/catalog';
import { useWebHaptics } from '../hooks/useWebHaptics';
import {
  DURATION_ENTER,
  EASE_OUT,
  SPRING_HOVER,
  SPRING_PILL,
  staggerDelay,
} from '../lib/motion';

interface ArchiveGridViewProps {
  items: FashionItem[];
  onSelectItem: (item: FashionItem) => void;
  onBackToRack: () => void;
}

export function ArchiveGridView({
  items,
  onSelectItem,
  onBackToRack,
}: ArchiveGridViewProps) {
  const [category, setCategory] = useState<'all' | CategoryId>('all');
  const [query, setQuery] = useState('');
  const { triggerHaptic } = useWebHaptics();

  const filtered = items.filter((item) => {
    const matchesCat = category === 'all' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return (
    <motion.section
      className="archive-page"
      aria-label="All archive pieces"
      initial={{ opacity: 0, y: 8 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: DURATION_ENTER, ease: EASE_OUT },
      }}
    >
      <div className="archive-header">
        <div>
          <p className="archive-eyebrow">COMPLETE CATALOG</p>
          <h1 className="archive-title">LIZUI-FASHION ARCHIVE</h1>
        </div>
        <motion.button
          type="button"
          whileTap={{ scale: 0.96 }}
          transition={SPRING_HOVER}
          className="detail-back-btn"
          onClick={() => {
            triggerHaptic('light');
            onBackToRack();
          }}
        >
          ← INTERACTIVE RACK
        </motion.button>
      </div>

      <div className="archive-controls">
        <div className="archive-tabs" role="tablist" aria-label="Archive category filter">
          {CATEGORIES.map((cat) => {
            const isSelected = category === cat.id;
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
                  setCategory(cat.id);
                }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="archive-category-pill"
                    className="rack-filter-pill__bg"
                    transition={SPRING_PILL}
                  />
                )}
                <span className="rack-filter-pill__label">{cat.label}</span>
              </motion.button>
            );
          })}
        </div>

        <label className="archive-search-wrap">
          <span className="sr-only">Search pieces</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search hoodie, fleece, work shirt, cap..."
            className="archive-search-input"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="archive-empty" role="status">
          <p className="archive-empty__msg">
            No pieces matched "{query || category}".
          </p>
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_HOVER}
            className="pill-cta"
            onClick={() => {
              triggerHaptic('light');
              setCategory('all');
              setQuery('');
            }}
          >
            CLEAR FILTERS
          </motion.button>
        </div>
      ) : (
        <div className="archive-grid">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: {
                  duration: DURATION_ENTER,
                  ease: EASE_OUT,
                  delay: staggerDelay(idx),
                },
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.985 }}
              transition={SPRING_HOVER}
              className="archive-card"
              onClick={() => {
                triggerHaptic('medium');
                onSelectItem(item);
              }}
            >
              <div className="archive-card__media">
                <img
                  src={item.colorways[0].frontImage}
                  alt={item.name}
                  width={821}
                  height={1100}
                  className="archive-card__img"
                />
              </div>
              <div className="archive-card__info">
                <span className="archive-card__cat">
                  {item.edition} • {item.categoryLabel}
                </span>
                <span className="archive-card__name">{item.name}</span>
                <span className="archive-card__price">${item.price} USD</span>
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </motion.section>
  );
}

interface AboutViewProps {
  onBackToRack: () => void;
  onOpenArchive: () => void;
}

export function AboutView({ onBackToRack, onOpenArchive }: AboutViewProps) {
  const { triggerHaptic } = useWebHaptics();

  return (
    <motion.section
      className="about-page"
      aria-label="About Lizui-Fashion"
      initial={{ opacity: 0, y: 8 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: DURATION_ENTER, ease: EASE_OUT },
      }}
    >
      <div className="about-hero">
        <p className="archive-eyebrow">BRAND CONCEPT & PORTFOLIO CASE STUDY</p>
        <h1 className="about-title">LIZUI-FASHION</h1>
        <p className="about-lead">
          An interactive streetwear lookbook and concept storefront built around a physical chrome studio rack. Designed as a portfolio piece demonstrating tactile motion, direct garment inspection, and multi-category merchandising across tops, outerwear, pants, footwear, bags, caps, and socks.
        </p>
      </div>

      <div className="about-columns">
        <article className="about-block">
          <h2 className="about-block__title">THE RACK METAPHOR</h2>
          <p className="about-block__body">
            Instead of opening with a standard vertical grid, visitors scan an eye-level steel rail. Hovering or stepping with arrow keys rotates each hanging piece forward so silhouettes, washes, and graphics can be evaluated one garment at a time.
          </p>
        </article>

        <article className="about-block">
          <h2 className="about-block__title">CATEGORIES CURATED</h2>
          <p className="about-block__body">
            Sixteen archival silhouettes spanning cut-and-sew tops, zip hoodies, sherpa fleeces, work overshirts, double-knee cargo trousers, trail sneakers, waxed-canvas crossbody carry, 5-panel caps, and jacquard socks.
          </p>
        </article>

        <article className="about-block">
          <h2 className="about-block__title">PORTFOLIO SCOPE</h2>
          <p className="about-block__body">
            Built in React and TypeScript with spring micro-interactions inside a strict sub-300ms timing budget, keyboard navigation, accessible contrast pairings, reduced-motion support, and zero live payment processing.
          </p>
        </article>
      </div>

      <div className="about-actions">
        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={SPRING_HOVER}
          className="pill-cta pill-cta--primary"
          onClick={() => {
            triggerHaptic('medium');
            onBackToRack();
          }}
        >
          RETURN TO RACK
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          transition={SPRING_HOVER}
          className="detail-btn-outline"
          onClick={() => {
            triggerHaptic('light');
            onOpenArchive();
          }}
        >
          BROWSE ALL PIECES
        </motion.button>
      </div>
    </motion.section>
  );
}
