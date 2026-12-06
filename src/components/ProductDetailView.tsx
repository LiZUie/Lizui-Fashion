import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import type { FashionItem } from '../data/catalog';
import { useWebHaptics } from '../hooks/useWebHaptics';
import {
  DURATION_EXIT,
  EASE_EXIT,
  EASE_OUT,
  SPRING_HOVER,
} from '../lib/motion';

interface ProductDetailViewProps {
  item: FashionItem;
  initialColorwayId?: string;
  isWishlisted: boolean;
  onBackToRack: () => void;
  onToggleWishlist: (itemId: string) => void;
  onAddToBag: (item: FashionItem, colorwayId: string, size: string) => void;
  onSelectRelated: (item: FashionItem) => void;
  relatedItems: FashionItem[];
}

export function ProductDetailView({
  item,
  initialColorwayId,
  isWishlisted,
  onBackToRack,
  onToggleWishlist,
  onAddToBag,
  onSelectRelated,
  relatedItems,
}: ProductDetailViewProps) {
  const [selectedColorwayId, setSelectedColorwayId] = useState(
    initialColorwayId || item.colorways[0].id
  );
  const [selectedSize, setSelectedSize] = useState(item.sizes[0]);
  const [angle, setAngle] = useState<'front' | 'back'>('front');
  const [justAdded, setJustAdded] = useState(false);
  const { triggerHaptic } = useWebHaptics();

  useEffect(() => {
    setSelectedColorwayId(initialColorwayId || item.colorways[0].id);
    setSelectedSize(item.sizes[0]);
    setAngle('front');
    setJustAdded(false);
  }, [item, initialColorwayId]);

  const colorway =
    item.colorways.find((c) => c.id === selectedColorwayId) ?? item.colorways[0];
  const hasRealBack = Boolean(colorway.backImage);
  const displaySrc =
    angle === 'back' && colorway.backImage
      ? colorway.backImage
      : colorway.frontImage;

  const handleAdd = () => {
    triggerHaptic('success');
    onAddToBag(item, colorway.id, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <motion.section
      className="detail-page"
      aria-label={item.name}
      initial={{ opacity: 0, y: 10 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 0.24, ease: EASE_OUT },
      }}
    >
      <div className="detail-breadcrumb-row">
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
          ← BACK TO RACK
        </motion.button>
        <span className="detail-edition">
          {item.edition} / {item.categoryLabel}
        </span>
      </div>

      <div className="detail-grid">
        {/* Left: Dark Studio Gallery Frame */}
        <div className="detail-media-col">
          <div
            className={`detail-gallery-frame ${
              angle === 'back' && !hasRealBack ? 'is-detail-zoom' : ''
            }`}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`${item.id}-${colorway.id}-${angle}`}
                src={displaySrc}
                alt={`${item.name} in ${colorway.name} (${angle} view)`}
                width={821}
                height={1100}
                fetchPriority="high"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  transition: { duration: 0.22, ease: EASE_OUT },
                }}
                exit={{
                  opacity: 0,
                  scale: 0.98,
                  transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
                }}
                className="detail-gallery-img"
                style={
                  colorway.filterCss ? { filter: colorway.filterCss } : undefined
                }
              />
            </AnimatePresence>
          </div>

          <div className="detail-angle-bar" role="group" aria-label="Product angle selector">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              transition={SPRING_HOVER}
              className={`detail-angle-tab ${angle === 'front' ? 'is-active' : ''}`}
              aria-pressed={angle === 'front'}
              onClick={() => {
                triggerHaptic('light');
                setAngle('front');
              }}
            >
              FRONT VIEW
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              transition={SPRING_HOVER}
              className={`detail-angle-tab ${angle === 'back' ? 'is-active' : ''}`}
              aria-pressed={angle === 'back'}
              onClick={() => {
                triggerHaptic('light');
                setAngle('back');
              }}
            >
              {hasRealBack ? 'BACK ARTWORK' : 'DETAIL ZOOM'}
            </motion.button>
          </div>
        </div>

        {/* Right: Specifications, Color, Size & Actions */}
        <div className="detail-info-col">
          <div className="detail-header-block">
            <p className="detail-kicker">{item.categoryLabel}</p>
            <h1 className="detail-title">{item.name}</h1>
            <p className="detail-price">${item.price} USD</p>
          </div>

          {/* Colorway Selector */}
          <div className="detail-option-group">
            <span className="detail-option-label">
              COLORWAY: <strong>{colorway.name}</strong>
            </span>
            <div className="detail-color-grid">
              {item.colorways.map((cw) => {
                const isSelected = cw.id === colorway.id;
                return (
                  <motion.button
                    key={cw.id}
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    transition={SPRING_HOVER}
                    className={`detail-color-box ${isSelected ? 'is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      triggerHaptic('light');
                      setSelectedColorwayId(cw.id);
                    }}
                  >
                    <span
                      className="detail-color-chip"
                      style={{ backgroundColor: cw.swatchHex }}
                      aria-hidden="true"
                    />
                    <span>{cw.name}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="detail-option-group">
            <span className="detail-option-label">
              SIZE: <strong>{selectedSize}</strong>
            </span>
            <div className="detail-size-grid">
              {item.sizes.map((size) => {
                const isSelected = size === selectedSize;
                return (
                  <motion.button
                    key={size}
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    transition={SPRING_HOVER}
                    className={`detail-size-box ${isSelected ? 'is-selected' : ''}`}
                    aria-pressed={isSelected}
                    onClick={() => {
                      triggerHaptic('light');
                      setSelectedSize(size);
                    }}
                  >
                    {size}
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="detail-actions">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              transition={SPRING_HOVER}
              className={`detail-btn-outline ${isWishlisted ? 'is-saved' : ''}`}
              aria-pressed={isWishlisted}
              onClick={() => {
                triggerHaptic('success');
                onToggleWishlist(item.id);
              }}
            >
              <AnimatePresence mode="wait">
                <motion.svg
                  key={isWishlisted ? 'filled' : 'empty'}
                  initial={{ scale: 0.65, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    transition: SPRING_HOVER,
                  }}
                  exit={{
                    scale: 0.75,
                    opacity: 0,
                    transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
                  }}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </motion.svg>
              </AnimatePresence>
              <span>{isWishlisted ? 'SAVED IN WISHLIST' : 'WISHLIST'}</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.97 }}
              transition={SPRING_HOVER}
              className="detail-btn-solid"
              onClick={handleAdd}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={justAdded ? 'added' : 'idle'}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.16, ease: EASE_OUT },
                  }}
                  exit={{
                    opacity: 0,
                    y: -4,
                    transition: { duration: 0.1, ease: EASE_EXIT },
                  }}
                >
                  {justAdded ? 'ADDED TO BAG' : 'ADD TO BAG'}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>

          <p className="detail-demo-note">
            Portfolio Concept Showcase: Items, pricing, and bag actions run locally in your browser.
          </p>

          <div className="detail-description-block">
            <p className="detail-description">{item.description}</p>
            <ul className="detail-specs-list">
              {item.specs.map((spec) => (
                <li key={spec}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Related Archive Pieces */}
      <div className="detail-related">
        <h2 className="detail-related__heading">MORE FROM THE RACK</h2>
        <div className="detail-related__grid">
          {relatedItems.map((rel) => (
            <motion.button
              key={rel.id}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={SPRING_HOVER}
              className="archive-card"
              onClick={() => {
                triggerHaptic('medium');
                onSelectRelated(rel);
              }}
            >
              <div className="archive-card__media">
                <img
                  src={rel.colorways[0].frontImage}
                  alt={rel.name}
                  width={821}
                  height={1100}
                  loading="lazy"
                  className="archive-card__img"
                />
              </div>
              <div className="archive-card__info">
                <span className="archive-card__cat">{rel.categoryLabel}</span>
                <span className="archive-card__name">{rel.shortName}</span>
                <span className="archive-card__price">${rel.price}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
