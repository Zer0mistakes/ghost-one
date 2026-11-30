import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight, BookOpen } from 'lucide-react';
import { PRODUCTS, getMinPrice } from '../data/products';
import { INSTRUCTIONS } from '../data/loyalty';
import { useT } from '../utils/i18n';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ open, onClose }) => {
  const t = useT();
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matchedProducts = PRODUCTS.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.gameName.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q)
  ).slice(0, 8);

  const matchedGuides = INSTRUCTIONS.filter(
    (g) => !q || g.title.toLowerCase().includes(q) || g.game.toLowerCase().includes(q)
  ).slice(0, 4);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 90,
        background: 'rgba(6, 8, 11, 0.86)',
        backdropFilter: 'blur(22px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        padding: '96px 24px 40px',
      }}
      onClick={onClose}
    >
      <div
        className="modal-glass-pop"
        style={{ width: '100%', maxWidth: 780 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '16px 22px',
            borderRadius: 20,
            background: 'rgba(18, 22, 34, 0.9)',
            border: '1px solid rgba(152, 166, 255, 0.28)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.65)',
          }}
        >
          <Search size={20} color="#98a6ff" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('Поиск читов и инструкций...', 'Search cheats and guides...')}
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontSize: 17,
              fontWeight: 600,
              color: '#ffffff',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть поиск"
            style={{
              width: 34,
              height: 34,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div
          style={{
            marginTop: 20,
            maxHeight: '64vh',
            overflowY: 'auto',
            display: 'grid',
            gap: 16,
          }}
        >
          {matchedProducts.length > 0 && (
            <div className="ghost-card" style={{ padding: 20 }}>
              <div style={{ fontSize: 12, color: 'var(--color-muted)', marginBottom: 12, textTransform: 'uppercase' }}>
                {t('Продукты', 'Products')} ({matchedProducts.length})
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
                {matchedProducts.map((p) => (
                  <Link
                    key={p.slug}
                    to={`/${p.slug}`}
                    onClick={onClose}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '12px 14px',
                      borderRadius: 14,
                      background: 'rgba(255,255,255,0.03)',
                      border: '1px solid rgba(152, 166, 255, 0.12)',
                      transition: 'border-color 0.2s ease, transform 0.2s ease',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 14 }}>{p.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>
                        {p.gameName} · {t('от', 'from')} {getMinPrice(p)} ₽
                      </div>
                    </div>
                    <ArrowRight size={15} color="#98a6ff" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedGuides.length > 0 && (
            <div className="ghost-card" style={{ padding: 20 }}>
              <div style={{ fontSize: 12, color: 'var(--color-muted)', marginBottom: 12, textTransform: 'uppercase' }}>
                Инструкции
              </div>
              <div style={{ display: 'grid', gap: 8 }}>
                {matchedGuides.map((g) => (
                  <Link
                    key={g.slug}
                    to="/instructions"
                    onClick={onClose}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(152, 166, 255, 0.1)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <BookOpen size={15} color="#98a6ff" />
                      <span style={{ fontSize: 14 }}>{g.title}</span>
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--color-muted)' }}>
                      {g.stepsCount} шагов · {g.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {matchedProducts.length === 0 && matchedGuides.length === 0 && (
            <div className="ghost-card" style={{ padding: 32, textAlign: 'center', color: 'var(--color-muted)' }}>
              Ничего не найдено по запросу «{query}».
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
