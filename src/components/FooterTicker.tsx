import { useState } from 'react';

const TICKER_ITEMS = [
  'LIZUI-FASHION COLLECTION',
  "IT'S US NEVER THEM",
  'TOPS • OUTERWEAR • PANTS • SHOES • BAGS • CAPS • SOCKS',
  'PORTFOLIO CONCEPT ARCHIVE',
  'NEW ARRIVALS',
];

export function FooterTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <footer className="footer-ticker" aria-label="Collection ticker">
      <div className="footer-ticker__track-wrap">
        <div
          className={`footer-ticker__track ${paused ? 'is-paused' : ''}`}
          aria-hidden="true"
        >
          {[0, 1, 2].map((dup) => (
            <div key={dup} className="footer-ticker__group">
              {TICKER_ITEMS.map((text, idx) => (
                <span key={`${dup}-${idx}`} className="footer-ticker__item">
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="sr-only">
          Lizui-Fashion Collection. Tops, Pants, Footwear, Bags, Socks. Portfolio Concept Archive.
        </span>
      </div>

      <button
        type="button"
        className="footer-ticker__toggle"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? 'Resume scrolling ticker' : 'Pause scrolling ticker'}
        title={paused ? 'Resume ticker' : 'Pause ticker'}
      >
        {paused ? 'PLAY' : 'PAUSE'}
      </button>
    </footer>
  );
}
