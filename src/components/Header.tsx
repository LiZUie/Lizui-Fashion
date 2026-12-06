import { useEffect, useState } from 'react';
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
                onClick={onGoHome}
              >
                RACK
              </button>
              <button
                type="button"
                className={`header-link ${view === 'archive' ? 'is-active' : ''}`}
                onClick={() => onNavigate('archive')}
              >
                ALL PIECES
              </button>
              <button
                type="button"
                className={`header-link ${view === 'about' ? 'is-active' : ''}`}
                onClick={() => onNavigate('about')}
              >
                ABOUT
              </button>
              <button
                type="button"
                className="header-link"
                onClick={onOpenSearch}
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
                  if (isPreviewOpen) onClosePreview();
                  onNavigate('archive');
                }}
              >
                ARCHIVE
              </button>
            </nav>
          )}

          <button
            type="button"
            className="header-mobile-trigger"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? 'CLOSE' : 'MENU'}
          </button>
        </div>

        {/* Center Brand Logo */}
        <div className="site-header__center">
          <button
            type="button"
            className="logo-button"
            onClick={onGoHome}
            aria-label="Lizui-Fashion home rack"
          >
            <LizuiLogo />
          </button>
        </div>

        {/* Right group */}
        <div className="site-header__right">
          {isPreviewOpen ? (
            <button
              type="button"
              className="header-link header-link--close"
              onClick={onClosePreview}
              aria-label="Close garment preview"
            >
              <span>CLOSE</span>
              <span aria-hidden="true" className="close-x">
                ×
              </span>
            </button>
          ) : (
            <>
              <button
                type="button"
                className="header-link header-link--desktop-only"
                onClick={onOpenContact}
              >
                CONTACT
              </button>
              <button
                type="button"
                className="header-link header-link--desktop-only"
                onClick={() => onOpenDrawer('wishlist')}
              >
                WISHLIST ({wishlistCount})
              </button>
              <button
                type="button"
                className="header-bag-btn"
                onClick={() => onOpenDrawer('bag')}
                aria-label={`Open shopping bag with ${bagCount} items`}
              >
                <span className="status-lime-dot" aria-hidden="true" />
                <span className="header-bag-btn__label">BAG</span>
                <span className="header-bag-btn__count">{bagCount}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Nav Panel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          className="mobile-nav-panel"
          aria-label="Mobile navigation"
        >
          <button
            type="button"
            className="mobile-nav-link"
            onClick={() => {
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
              setMobileMenuOpen(false);
              onOpenDrawer('wishlist');
            }}
          >
            WISHLIST ({wishlistCount})
          </button>
        </nav>
      )}
    </header>
  );
}
