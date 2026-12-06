import { useState } from 'react';
import { CATEGORIES, type CategoryId, type FashionItem } from '../data/catalog';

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
    <section className="archive-page" aria-label="All archive pieces">
      <div className="archive-header">
        <div>
          <p className="archive-eyebrow">COMPLETE CATALOG</p>
          <h1 className="archive-title">LIZUI-FASHION ARCHIVE</h1>
        </div>
        <button type="button" className="detail-back-btn" onClick={onBackToRack}>
          ← INTERACTIVE RACK
        </button>
      </div>

      <div className="archive-controls">
        <div className="archive-tabs" role="tablist" aria-label="Archive category filter">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`rack-filter-pill ${category === cat.id ? 'is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <label className="archive-search-wrap">
          <span className="sr-only">Search pieces</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search shirt, cargo, sneaker, bag, socks..."
            className="archive-search-input"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <div className="archive-empty" role="status">
          <p className="archive-empty__msg">
            No pieces matched "{query || category}".
          </p>
          <button
            type="button"
            className="pill-cta"
            onClick={() => {
              setCategory('all');
              setQuery('');
            }}
          >
            CLEAR FILTERS
          </button>
        </div>
      ) : (
        <div className="archive-grid">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              className="archive-card"
              onClick={() => onSelectItem(item)}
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
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

interface AboutViewProps {
  onBackToRack: () => void;
  onOpenArchive: () => void;
}

export function AboutView({ onBackToRack, onOpenArchive }: AboutViewProps) {
  return (
    <section className="about-page" aria-label="About Lizui-Fashion">
      <div className="about-hero">
        <p className="archive-eyebrow">BRAND CONCEPT & PORTFOLIO CASE STUDY</p>
        <h1 className="about-title">LIZUI-FASHION</h1>
        <p className="about-lead">
          An interactive streetwear lookbook and concept storefront built around a physical chrome studio rack. Designed as a portfolio piece demonstrating tactile motion, direct garment inspection, and multi-category merchandising across tops, pants, footwear, bags, and socks.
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
            Eight studio pieces spanning cut-and-sew tops, double-knee canvas trousers, trail footwear, waxed-canvas crossbody carry, and heavyweight jacquard socks. Every item supports colorway inspection and local bag simulation.
          </p>
        </article>

        <article className="about-block">
          <h2 className="about-block__title">PORTFOLIO SCOPE</h2>
          <p className="about-block__body">
            Built in React and TypeScript with keyboard navigation, accessible contrast pairings, reduced-motion support on the ticker, and zero live payment processing.
          </p>
        </article>
      </div>

      <div className="about-actions">
        <button type="button" className="pill-cta pill-cta--primary" onClick={onBackToRack}>
          RETURN TO RACK
        </button>
        <button type="button" className="detail-btn-outline" onClick={onOpenArchive}>
          BROWSE ALL PIECES
        </button>
      </div>
    </section>
  );
}
