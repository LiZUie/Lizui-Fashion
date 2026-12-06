import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { AboutView, ArchiveGridView } from './components/ArchiveAndAbout';
import { ClothingRack } from './components/ClothingRack';
import { FooterTicker } from './components/FooterTicker';
import { GarmentPreviewModal } from './components/GarmentPreviewModal';
import { Header, type AppView } from './components/Header';
import {
  BagWishlistDrawer,
  ContactModal,
  SearchModal,
  type BagLineItem,
} from './components/Overlays';
import { ProductDetailView } from './components/ProductDetailView';
import { ToastHost, type ToastItem } from './components/ToastHost';
import { CATALOG, type CategoryId, type FashionItem } from './data/catalog';

const BAG_STORAGE_KEY = 'lizui_fashion_bag_v1';
const WISHLIST_STORAGE_KEY = 'lizui_fashion_wishlist_v1';

export function App() {
  const [view, setView] = useState<AppView>('rack');
  const [activeCategory, setActiveCategory] = useState<'all' | CategoryId>('all');
  const [activeRackIndex, setActiveRackIndex] = useState(0);
  const [previewItem, setPreviewItem] = useState<FashionItem | null>(null);
  const [detailItem, setDetailItem] = useState<FashionItem>(CATALOG[0]);
  const [detailColorwayId, setDetailColorwayId] = useState<string | undefined>(undefined);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<'bag' | 'wishlist' | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const toastIdRef = useRef(0);

  const showToast = useCallback((message: string, tone: 'default' | 'error' = 'default') => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 2400);
  }, []);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bag, setBag] = useState<BagLineItem[]>(() => {
    try {
      const raw = localStorage.getItem(BAG_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as {
        key: string;
        itemId: string;
        colorwayId: string;
        size: string;
        qty: number;
      }[];
      return parsed
        .map((entry) => {
          const found = CATALOG.find((c) => c.id === entry.itemId);
          if (!found) return null;
          return {
            key: entry.key,
            item: found,
            colorwayId: entry.colorwayId,
            size: entry.size,
            qty: entry.qty,
          };
        })
        .filter((x): x is BagLineItem => x !== null);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      const serializable = bag.map((line) => ({
        key: line.key,
        itemId: line.item.id,
        colorwayId: line.colorwayId,
        size: line.size,
        qty: line.qty,
      }));
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // Ignore storage quota errors
    }
  }, [bag]);

  const rackItems = useMemo(() => {
    if (activeCategory === 'all') return CATALOG;
    return CATALOG.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleSelectCategory = (cat: 'all' | CategoryId) => {
    setActiveCategory(cat);
    setActiveRackIndex(0);
  };

  const openDetail = (item: FashionItem, colorwayId?: string) => {
    setPreviewItem(null);
    setDetailItem(item);
    setDetailColorwayId(colorwayId ?? item.colorways[0].id);
    setView('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleWishlist = (itemId: string) => {
    const target = CATALOG.find((c) => c.id === itemId);
    const removing = wishlistIds.includes(itemId);
    setWishlistIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
    if (target) {
      showToast(
        removing
          ? `Removed ${target.shortName} from Wishlist`
          : `Saved ${target.shortName} to Wishlist`
      );
    }
  };

  const addToBag = (item: FashionItem, colorwayId: string, size: string) => {
    const key = `${item.id}__${colorwayId}__${size}`;
    setBag((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l));
      }
      return [...prev, { key, item, colorwayId, size, qty: 1 }];
    });
    showToast(`Added ${item.shortName} (${size}) to Bag`);
  };

  const updateBagQty = (key: string, delta: number) => {
    setBag((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0)
    );
  };

  const removeBagItem = (key: string) => {
    setBag((prev) => prev.filter((line) => line.key !== key));
    showToast('Removed piece from Bag');
  };

  const wishlistItems = useMemo(
    () => CATALOG.filter((item) => wishlistIds.includes(item.id)),
    [wishlistIds]
  );

  const bagCount = useMemo(
    () => bag.reduce((sum, line) => sum + line.qty, 0),
    [bag]
  );

  const relatedItems = useMemo(
    () => CATALOG.filter((c) => c.id !== detailItem.id).slice(0, 4),
    [detailItem.id]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <Header
          view={view}
          isPreviewOpen={Boolean(previewItem)}
          bagCount={bagCount}
          wishlistCount={wishlistItems.length}
          onGoHome={() => {
            setPreviewItem(null);
            setView('rack');
          }}
          onNavigate={(nextView) => {
            setPreviewItem(null);
            setView(nextView);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onClosePreview={() => setPreviewItem(null)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenContact={() => setIsContactOpen(true)}
          onOpenDrawer={(tab) => setDrawerTab(tab)}
        />

        <main className="app-main">
          {view === 'rack' && (
            <ClothingRack
              items={rackItems}
              activeCategory={activeCategory}
              activeIndex={activeRackIndex}
              isBlurred={Boolean(previewItem)}
              onSelectCategory={handleSelectCategory}
              onHoverIndex={setActiveRackIndex}
              onOpenPreview={(item) => setPreviewItem(item)}
              onOpenDetail={(item) => openDetail(item)}
            />
          )}

          {view === 'detail' && (
            <ProductDetailView
              item={detailItem}
              initialColorwayId={detailColorwayId}
              isWishlisted={wishlistIds.includes(detailItem.id)}
              onBackToRack={() => setView('rack')}
              onToggleWishlist={toggleWishlist}
              onAddToBag={addToBag}
              onSelectRelated={(item) => openDetail(item)}
              relatedItems={relatedItems}
            />
          )}

          {view === 'archive' && (
            <ArchiveGridView
              items={CATALOG}
              onSelectItem={(item) => openDetail(item)}
              onBackToRack={() => setView('rack')}
            />
          )}

          {view === 'about' && (
            <AboutView
              onBackToRack={() => setView('rack')}
              onOpenArchive={() => setView('archive')}
            />
          )}
        </main>

        <FooterTicker />
        <ToastHost toasts={toasts} />

        <AnimatePresence>
          {previewItem && view === 'rack' && (
            <GarmentPreviewModal
              key="garment-preview"
              items={rackItems.length > 0 ? rackItems : CATALOG}
              item={previewItem}
              onClose={() => setPreviewItem(null)}
              onSelectItem={(next) => setPreviewItem(next)}
              onOpenDetail={(item, colorwayId) => openDetail(item, colorwayId)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isSearchOpen && (
            <SearchModal
              key="search-modal"
              items={CATALOG}
              onClose={() => setIsSearchOpen(false)}
              onSelectItem={(item) => openDetail(item)}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isContactOpen && (
            <ContactModal
              key="contact-modal"
              onClose={() => setIsContactOpen(false)}
              onNotify={showToast}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {drawerTab && (
            <BagWishlistDrawer
              key="bag-drawer"
              tab={drawerTab}
              bag={bag}
              wishlist={wishlistItems}
              onSwitchTab={setDrawerTab}
              onClose={() => setDrawerTab(null)}
              onUpdateQty={updateBagQty}
              onRemoveBagItem={removeBagItem}
              onClearBag={() => setBag([])}
              onSelectItem={(item) => openDetail(item)}
              onToggleWishlist={toggleWishlist}
              onNotify={showToast}
            />
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
