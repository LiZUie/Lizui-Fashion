import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useWebHaptics } from '../hooks/useWebHaptics';
import { DURATION_EXIT, EASE_EXIT, EASE_OUT, SPRING_HOVER } from '../lib/motion';
import { LizuiLogo } from './LizuiLogo';

export type AppView = 'rack' | 'detail' | 'archive' | 'about';

interface HeaderProps {
  view: AppView;
  isPreviewOpen: boolean;
  bagCount: number;
  wishlistCount: number;
  onGoHome: () => void;
  onNavigate: (view: AppView) => void;
  onClosePreview: () => void;
  onOpenSearch: () => void;
  onOpenContact: () => void;
  onOpenDrawer: (tab: 'bag' | 'wishlist') => void;
}

export function Header({
  view,
  isPreviewOpen,
  bagCount,
  wishlistCount,
  onGoHome,
  onNavigate,
  onClosePreview,
  onOpenSearch,
  onOpenContact,
  onOpenDrawer,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { triggerHaptic } = useWebHaptics();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [view, isPreviewOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const isStorefrontBar = view === 'detail' || view === 'archive' || view === 'about';

  return (
    <header className="site-header">
      <div className="site-header__inner">
        {/* Left group */}
        <div className="site-header__left">
          {isStorefrontBar && !isPreviewOpen ? (
            <nav className="header-nav-desktop" aria-label="Main navigation">
              <button
                type="button"
                className="header-link"
                onClick={() => {
                  triggerHaptic('light');
                  onGoHome();
                }}
              >
                RACK
              </button>
              <button
                type="button"
                className={`header-link ${view === 'archive' ? 'is-active' : ''}`}
                onClick={() => {
                  triggerHaptic('light');
                  onNavigate('archive');
                }}
              >
                ALL PIECES
              </button>
              <button
                type="button"
                className={`header-link ${view === 'about' ? 'is-active' : ''}`}
                onClick={() => {
                  triggerHaptic('light');
                  onNavigate('about');
                }}
              >
                ABOUT
              </button>
              <button
                type="button"
                className="header-link"
                onClick={() => {
                  triggerHaptic('light');
                  onOpenSearch();
                }}
              >
                SEARCH
              </button>
            </nav>
          ) : (
            <nav className="header-nav-desktop" aria-label="Primary navigation">
              <button
                type="button"
                className="header-link"
                onClick={() => {
                  triggerHaptic('light');
                  if (isPreviewOpen) onClosePreview();
                  onNavigate('about');
                }}
              >
                ABOUT
              </button>
              <button
                type="button"
                className="header-link"
                onClick={() => {
                  triggerHaptic('light');
                  if (isPreviewOpen) onClosePreview();
                  onNavigate('archive');
                }}
              >
                ARCHIVE
              </button>
            </nav>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            transition={SPRING_HOVER}
            className="header-mobile-trigger"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => {
              triggerHaptic('light');
              setMobileMenuOpen((prev) => !prev);
            }}
          >
            {mobileMenuOpen ? 'CLOSE' : 'MENU'}
          </motion.button>
        </div>

        {/* Center Brand Logo */}
        <div className="site-header__center">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={SPRING_HOVER}
            className="logo-button"
            onClick={() => {
              triggerHaptic('light');
              onGoHome();
            }}
            aria-label="Lizui-Fashion home rack"
          >
            <LizuiLogo />
          </motion.button>
        </div>

        {/* Right group */}
        <div className="site-header__right">
          {isPreviewOpen ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              transition={SPRING_HOVER}
              className="header-link header-link--close"
              onClick={() => {
                triggerHaptic('light');
                onClosePreview();
              }}
              aria-label="Close garment preview"
            >
              <span>CLOSE</span>
              <span aria-hidden="true" className="close-x">
                ×
              </span>
            </motion.button>
          ) : (
            <>
              <button
                type="button"
                className="header-link header-link--desktop-only"
                onClick={() => {
                  triggerHaptic('light');
                  onOpenContact();
                }}
              >
                CONTACT
              </button>
              <button
                type="button"
                className="header-link header-link--desktop-only"
                onClick={() => {
                  triggerHaptic('light');
                  onOpenDrawer('wishlist');
                }}
              >
                WISHLIST ({wishlistCount})
              </button>
              <motion.button
                type="button"
                whileTap={{ scale: 0.95 }}
                transition={SPRING_HOVER}
                className="header-bag-btn"
                onClick={() => {
                  triggerHaptic('medium');
                  onOpenDrawer('bag');
                }}
                aria-label={`Open shopping bag with ${bagCount} items`}
              >
                <span className="status-lime-dot" aria-hidden="true" />
                <span className="header-bag-btn__label">BAG</span>
                <motion.span
                  key={bagCount}
                  initial={{ scale: 1.28 }}
                  animate={{ scale: 1 }}
                  transition={SPRING_HOVER}
                  className="header-bag-btn__count"
                >
                  {bagCount}
                </motion.span>
              </motion.button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Nav Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-nav-panel"
            className="mobile-nav-panel"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{
              opacity: 1,
              y: 0,
              transition: { duration: 0.2, ease: EASE_OUT },
            }}
            exit={{
              opacity: 0,
              y: -6,
              transition: { duration: DURATION_EXIT, ease: EASE_EXIT },
            }}
          >
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                triggerHaptic('light');
                setMobileMenuOpen(false);
                onGoHome();
              }}
            >
              RACK SHOWCASE
            </button>
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                triggerHaptic('light');
                setMobileMenuOpen(false);
                onNavigate('archive');
              }}
            >
              ALL PIECES (ARCHIVE)
            </button>
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                triggerHaptic('light');
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
            >
              SEARCH CATALOG
            </button>
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                triggerHaptic('light');
                setMobileMenuOpen(false);
                onNavigate('about');
              }}
            >
              ABOUT LIZUI-FASHION
            </button>
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                triggerHaptic('light');
                setMobileMenuOpen(false);
                onOpenContact();
              }}
            >
              CONTACT
            </button>
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                triggerHaptic('light');
                setMobileMenuOpen(false);
                onOpenDrawer('wishlist');
              }}
            >
              WISHLIST ({wishlistCount})
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
