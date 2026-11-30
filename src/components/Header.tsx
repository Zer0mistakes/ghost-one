import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Sparkles } from 'lucide-react';
import { GhostLogo } from './GhostLogo';
import { useStore } from '../context/StoreContext';
import { SearchOverlay } from './SearchOverlay';
import { NavDrawer } from './NavDrawer';
import { BonusesMegaDialog } from './BonusesMegaDialog';
import { ProductsMegaDialog } from './ProductsMegaDialog';
import { PromoModal } from './PromoModal';
import { SupportModal } from './SupportModal';

interface HeaderProps {
  supportOpen: boolean;
  setSupportOpen: (open: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ supportOpen, setSupportOpen }) => {
  const { user, currentRank, souls, lang } = useStore();
  const location = useLocation();

  const [searchOpen, setSearchOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [bonusesOpen, setBonusesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [promoOpen, setPromoOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setSearchOpen(false);
    setNavOpen(false);
    setBonusesOpen(false);
    setProductsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 60,
          padding: '18px 28px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pointerEvents: 'none',
          background: scrolled
            ? 'linear-gradient(180deg, rgba(6, 8, 11, 0.88) 0%, rgba(6, 8, 11, 0) 100%)'
            : 'transparent',
          transition: 'background 0.3s ease',
        }}
      >
        <Link
          to="/"
          aria-label="Ghost Cheats"
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            transition: 'transform 0.25s var(--hover-ease)',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <GhostLogo size={46} />
        </Link>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, pointerEvents: 'auto' }}>
          {user && (
            <Link
              to="/profile"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '7px 14px',
                borderRadius: 100,
                background: 'rgba(18, 22, 36, 0.78)',
                border: '1px solid rgba(152, 166, 255, 0.28)',
                backdropFilter: 'blur(12px)',
                fontSize: 13,
                fontWeight: 700,
                color: '#eef1ff',
                marginRight: 4,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #98a6ff, #6473d9)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#06080b',
                  fontSize: 11,
                  fontWeight: 800,
                }}
              >
                {user.avatarLetter}
              </span>
              <span>{currentRank.name}</span>
              <span style={{ color: 'var(--color-accent)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                <Sparkles size={12} /> {souls}
              </span>
            </Link>
          )}

          <button
            type="button"
            aria-label={lang === 'ru' ? 'Поиск' : 'Search'}
            onClick={() => setSearchOpen(true)}
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background:
                'linear-gradient(180deg, rgba(152, 166, 255, 0.56) 0%, rgba(92, 105, 198, 0.45) 100%)',
              border: '1px solid rgba(195, 206, 255, 0.35)',
              boxShadow: '0 8px 24px rgba(152, 166, 255, 0.22)',
              backdropFilter: 'blur(10px)',
              transition: 'transform 0.25s var(--hover-ease), filter 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-1px) scale(1.04)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
          >
            <Search size={18} color="#ffffff" />
          </button>

          <button
            type="button"
            aria-label={navOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setNavOpen((v) => !v)}
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(14, 18, 28, 0.78)',
              border: '1px solid rgba(152, 166, 255, 0.22)',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(12px)',
              transition: 'transform 0.25s var(--hover-ease), border-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.borderColor = 'rgba(152, 166, 255, 0.5)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.borderColor = 'rgba(152, 166, 255, 0.22)';
            }}
          >
            {navOpen ? <X size={19} color="#ffffff" /> : <Menu size={19} color="#ffffff" />}
          </button>
        </div>
      </header>

      <NavDrawer
        open={navOpen}
        onClose={() => setNavOpen(false)}
        onOpenProducts={() => {
          setNavOpen(false);
          setProductsOpen(true);
        }}
        onOpenBonuses={() => {
          setNavOpen(false);
          setBonusesOpen(true);
        }}
        onOpenSupport={() => {
          setNavOpen(false);
          setSupportOpen(true);
        }}
      />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <BonusesMegaDialog
        open={bonusesOpen}
        onClose={() => setBonusesOpen(false)}
        onOpenPromo={() => {
          setBonusesOpen(false);
          setPromoOpen(true);
        }}
      />

      <ProductsMegaDialog open={productsOpen} onClose={() => setProductsOpen(false)} />

      <PromoModal open={promoOpen} onClose={() => setPromoOpen(false)} />

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
    </>
  );
};
