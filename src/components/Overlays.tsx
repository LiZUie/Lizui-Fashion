import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import type { FashionItem } from '../data/catalog';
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

export interface BagLineItem {
  key: string;
  item: FashionItem;
  colorwayId: string;
  size: string;
  qty: number;
}

interface SearchModalProps {
  items: FashionItem[];
  onClose: () => void;
  onSelectItem: (item: FashionItem) => void;
}

export function SearchModal({ items, onClose, onSelectItem }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const { triggerHaptic } = useWebHaptics();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const q = query.trim().toLowerCase();
  const matches = items.filter(
    (item) =>
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q) ||
      item.specs.some((s) => s.toLowerCase().includes(q))
  );

  return (
    <motion.div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: 0.2, ease: EASE_OUT },
      }}
      exit={{
        opacity: 0,
        transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
      }}
    >
      <button
        type="button"
        className="modal-backdrop-hit"
        onClick={onClose}
        aria-label="Close search dialog"
      />
      <motion.div
        className="modal-panel modal-panel--search"
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: DURATION_ENTER, ease: EASE_OUT },
        }}
        exit={{
          opacity: 0,
          y: 8,
          scale: 0.97,
          transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
        }}
      >
        <div className="modal-header">
          <h2 className="modal-title">SEARCH ARCHIVE</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close search">
            CLOSE ×
          </button>
        </div>

        <label className="modal-field-label" htmlFor="catalog-search-field">
          PIECE NAME, CATEGORY, OR MATERIAL
        </label>
        <input
          id="catalog-search-field"
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type e.g. hoodie, fleece, cap, cargo, sneaker..."
          className="modal-input"
        />

        {matches.length === 0 ? (
          <div className="modal-empty" role="status">
            <p>No archive pieces found for "{query}".</p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={SPRING_HOVER}
              className="pill-cta"
              onClick={() => {
                triggerHaptic('light');
                setQuery('');
              }}
            >
              SHOW ALL
            </motion.button>
          </div>
        ) : (
          <ul className="search-results-list">
            {matches.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.2,
                    ease: EASE_OUT,
                    delay: staggerDelay(idx),
                  },
                }}
              >
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.985 }}
                  transition={SPRING_HOVER}
                  className="search-result-row"
                  onClick={() => {
                    triggerHaptic('medium');
                    onSelectItem(item);
                    onClose();
                  }}
                >
                  <img
                    src={item.colorways[0].frontImage}
                    alt=""
                    width={48}
                    height={64}
                    className="search-result-thumb"
                  />
                  <span className="search-result-meta">
                    <span className="search-result-cat">{item.categoryLabel}</span>
                    <span className="search-result-name">{item.name}</span>
                  </span>
                  <span className="search-result-price">${item.price}</span>
                </motion.button>
              </motion.li>
            ))}
          </ul>
        )}
      </motion.div>
    </motion.div>
  );
}

interface ContactModalProps {
  onClose: () => void;
  onNotify?: (message: string, tone?: 'default' | 'error') => void;
}

export function ContactModal({ onClose, onNotify }: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const { triggerHaptic } = useWebHaptics();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 5) {
      triggerHaptic('error');
      setStatus('error');
      setErrorMsg('Please enter your name, a valid email address, and a short message.');
      onNotify?.('Check required contact fields', 'error');
      return;
    }
    setStatus('submitting');
    setErrorMsg('');
    window.setTimeout(() => {
      triggerHaptic('success');
      setStatus('sent');
      onNotify?.('Studio inquiry logged');
    }, 260);
  };

  return (
    <motion.div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Contact Lizui-Fashion"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: 0.2, ease: EASE_OUT },
      }}
      exit={{
        opacity: 0,
        transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
      }}
    >
      <button
        type="button"
        className="modal-backdrop-hit"
        onClick={onClose}
        aria-label="Close contact dialog"
      />
      <motion.div
        className="modal-panel"
        initial={{ opacity: 0, y: 12, scale: 0.96 }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: DURATION_ENTER, ease: EASE_OUT },
        }}
        exit={{
          opacity: 0,
          y: 8,
          scale: 0.97,
          transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
        }}
      >
        <div className="modal-header">
          <h2 className="modal-title">STUDIO CONTACT</h2>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close contact">
            CLOSE ×
          </button>
        </div>

        {status === 'sent' ? (
          <div className="contact-sent" role="status">
            <p className="contact-sent__heading">INQUIRY LOGGED (PORTFOLIO DEMO)</p>
            <p className="contact-sent__copy">
              Thank you, {name}. In a production storefront this form dispatches directly to the Lizui-Fashion studio desk.
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={SPRING_HOVER}
              className="pill-cta pill-cta--primary"
              onClick={onClose}
            >
              DONE
            </motion.button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="modal-field-label" htmlFor="contact-name">
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="modal-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="modal-field-label" htmlFor="contact-email">
                EMAIL
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="modal-input"
                required
              />
            </div>

            <div className="form-group">
              <label className="modal-field-label" htmlFor="contact-message">
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Collaboration, styling pull, or portfolio feedback..."
                className="modal-input modal-textarea"
                required
              />
            </div>

            {status === 'error' && (
              <p className="form-error" role="alert">
                {errorMsg}
              </p>
            )}

            <motion.button
              type="submit"
              whileTap={{ scale: 0.97 }}
              transition={SPRING_HOVER}
              className="detail-btn-solid"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'SENDING...' : 'SEND INQUIRY'}
            </motion.button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
}

interface BagWishlistDrawerProps {
  tab: 'bag' | 'wishlist';
  bag: BagLineItem[];
  wishlist: FashionItem[];
  onSwitchTab: (tab: 'bag' | 'wishlist') => void;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveBagItem: (key: string) => void;
  onClearBag: () => void;
  onSelectItem: (item: FashionItem) => void;
  onToggleWishlist: (itemId: string) => void;
  onNotify?: (message: string, tone?: 'default' | 'error') => void;
}

export function BagWishlistDrawer({
  tab,
  bag,
  wishlist,
  onSwitchTab,
  onClose,
  onUpdateQty,
  onRemoveBagItem,
  onClearBag,
  onSelectItem,
  onToggleWishlist,
  onNotify,
}: BagWishlistDrawerProps) {
  const [checkedOut, setCheckedOut] = useState(false);
  const { triggerHaptic } = useWebHaptics();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const subtotal = bag.reduce((sum, line) => sum + line.item.price * line.qty, 0);

  return (
    <motion.div
      className="drawer-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Bag and wishlist"
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { duration: 0.2, ease: EASE_OUT },
      }}
      exit={{
        opacity: 0,
        transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
      }}
    >
      <button
        type="button"
        className="modal-backdrop-hit"
        onClick={onClose}
        aria-label="Close drawer"
      />
      <motion.aside
        className="drawer-panel"
        initial={{ x: '100%' }}
        animate={{
          x: 0,
          transition: { duration: 0.25, ease: EASE_OUT },
        }}
        exit={{
          x: '100%',
          transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
        }}
      >
        <div className="drawer-top">
          <div className="drawer-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'bag'}
              className={`drawer-tab ${tab === 'bag' ? 'is-active' : ''}`}
              onClick={() => {
                triggerHaptic('light');
                setCheckedOut(false);
                onSwitchTab('bag');
              }}
            >
              <span>BAG ({bag.reduce((s, l) => s + l.qty, 0)})</span>
              {tab === 'bag' && (
                <motion.span
                  layoutId="drawer-tab-underline"
                  className="drawer-tab__underline"
                  transition={SPRING_PILL}
                />
              )}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'wishlist'}
              className={`drawer-tab ${tab === 'wishlist' ? 'is-active' : ''}`}
              onClick={() => {
                triggerHaptic('light');
                onSwitchTab('wishlist');
              }}
            >
              <span>WISHLIST ({wishlist.length})</span>
              {tab === 'wishlist' && (
                <motion.span
                  layoutId="drawer-tab-underline"
                  className="drawer-tab__underline"
                  transition={SPRING_PILL}
                />
              )}
            </button>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close drawer">
            CLOSE ×
          </button>
        </div>

        <div className="drawer-body">
          {tab === 'bag' ? (
            checkedOut ? (
              <div className="drawer-empty" role="status">
                <p className="drawer-empty__title">CONCEPT RESERVATION COMPLETE</p>
                <p className="drawer-empty__copy">
                  This is a Lizui-Fashion portfolio showcase. No real order or payment was processed.
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING_HOVER}
                  className="pill-cta pill-cta--primary"
                  onClick={() => {
                    setCheckedOut(false);
                    onClose();
                  }}
                >
                  BACK TO LOOKBOOK
                </motion.button>
              </div>
            ) : bag.length === 0 ? (
              <div className="drawer-empty" role="status">
                <p className="drawer-empty__title">YOUR BAG IS EMPTY</p>
                <p className="drawer-empty__copy">
                  Select any piece from the rack to inspect sizing and add it here.
                </p>
              </div>
            ) : (
              <ul className="drawer-list">
                {bag.map((line, idx) => {
                  const cw =
                    line.item.colorways.find((c) => c.id === line.colorwayId) ??
                    line.item.colorways[0];
                  return (
                    <motion.li
                      key={line.key}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.2,
                          ease: EASE_OUT,
                          delay: staggerDelay(idx),
                        },
                      }}
                      className="drawer-line"
                    >
                      <img
                        src={cw.frontImage}
                        alt={line.item.name}
                        width={64}
                        height={84}
                        className="drawer-line__img"
                      />
                      <div className="drawer-line__info">
                        <p className="drawer-line__name">{line.item.shortName}</p>
                        <p className="drawer-line__meta">
                          {cw.name} • SIZE {line.size}
                        </p>
                        <p className="drawer-line__price">${line.item.price * line.qty}</p>
                        <div className="drawer-line__qty">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            transition={SPRING_HOVER}
                            className="qty-btn"
                            aria-label={`Decrease quantity of ${line.item.shortName}`}
                            onClick={() => {
                              triggerHaptic('light');
                              onUpdateQty(line.key, -1);
                            }}
                          >
                            -
                          </motion.button>
                          <span>{line.qty}</span>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.9 }}
                            transition={SPRING_HOVER}
                            className="qty-btn"
                            aria-label={`Increase quantity of ${line.item.shortName}`}
                            onClick={() => {
                              triggerHaptic('light');
                              onUpdateQty(line.key, 1);
                            }}
                          >
                            +
                          </motion.button>
                          <button
                            type="button"
                            className="qty-remove"
                            onClick={() => {
                              triggerHaptic('light');
                              onRemoveBagItem(line.key);
                            }}
                          >
                            REMOVE
                          </button>
                        </div>
                      </div>
                    </motion.li>
                  );
                })}
              </ul>
            )
          ) : wishlist.length === 0 ? (
            <div className="drawer-empty" role="status">
              <p className="drawer-empty__title">NO SAVED PIECES</p>
              <p className="drawer-empty__copy">
                Save favorite pieces from any product detail page to compare them here.
              </p>
            </div>
          ) : (
            <ul className="drawer-list">
              {wishlist.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.2,
                      ease: EASE_OUT,
                      delay: staggerDelay(idx),
                    },
                  }}
                  className="drawer-line"
                >
                  <img
                    src={item.colorways[0].frontImage}
                    alt={item.name}
                    width={64}
                    height={84}
                    className="drawer-line__img"
                  />
                  <div className="drawer-line__info">
                    <p className="drawer-line__name">{item.shortName}</p>
                    <p className="drawer-line__meta">{item.categoryLabel}</p>
                    <p className="drawer-line__price">${item.price}</p>
                    <div className="drawer-line__qty">
                      <button
                        type="button"
                        className="qty-remove"
                        onClick={() => {
                          triggerHaptic('medium');
                          onSelectItem(item);
                          onClose();
                        }}
                      >
                        VIEW PIECE
                      </button>
                      <button
                        type="button"
                        className="qty-remove"
                        onClick={() => {
                          triggerHaptic('light');
                          onToggleWishlist(item.id);
                        }}
                      >
                        REMOVE
                      </button>
                    </div>
                  </div>
                </motion.li>
              ))}
            </ul>
          )}
        </div>

        {tab === 'bag' && bag.length > 0 && !checkedOut && (
          <div className="drawer-footer">
            <div className="drawer-subtotal">
              <span>CONCEPT SUBTOTAL</span>
              <strong>${subtotal} USD</strong>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              transition={SPRING_HOVER}
              className="detail-btn-solid"
              onClick={() => {
                triggerHaptic('success');
                onClearBag();
                setCheckedOut(true);
                onNotify?.('Concept reservation completed');
              }}
            >
              RESERVE ARCHIVE PIECES
            </motion.button>
          </div>
        )}
      </motion.aside>
    </motion.div>
  );
}
