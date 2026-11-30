import React from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, getMinPrice } from '../data/products';
import { useT } from '../utils/i18n';

interface ProductsMegaDialogProps {
  open: boolean;
  onClose: () => void;
}

export const ProductsMegaDialog: React.FC<ProductsMegaDialogProps> = ({ open, onClose }) => {
  const t = useT();
  if (!open) return null;

  return (
    <div
      className="iris-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Продукция"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 85,
        background: 'rgba(6, 8, 11, 0.94)',
        backdropFilter: 'blur(22px)',
        overflowY: 'auto',
        padding: '44px 36px',
      }}
    >
      <div style={{ maxWidth: 1280, marginInline: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <h2 className="font-display-gradient" style={{ fontSize: 'clamp(40px, 5vw, 64px)', margin: 0 }}>
              {t('ПРОДУКЦИЯ', 'PRODUCTS')}
            </h2>
            <p style={{ color: 'var(--color-muted)', marginTop: 8 }}>
              {t(`Весь арсенал Ghost (${PRODUCTS.length} продуктов) · мгновенная выдача ключей`, `Full Ghost arsenal (${PRODUCTS.length} products) · instant key delivery`)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть продукцию"
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(152,166,255,0.25)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: 14,
          }}
        >
          {PRODUCTS.map((p) => (
            <Link
              key={p.slug}
              to={`/${p.slug}`}
              onClick={onClose}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                borderRadius: 18,
                background: 'rgba(18, 22, 34, 0.72)',
                border: '1px solid rgba(152, 166, 255, 0.16)',
                transition: 'transform 0.2s var(--hover-ease), border-color 0.2s ease',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>{p.title}</span>
                  <span
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: '50%',
                      background: p.status === 'undetected' ? 'var(--color-success)' : 'var(--color-warning)',
                    }}
                  />
                </div>
                <div style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 3 }}>
                  {p.gameName}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#98a6ff', fontWeight: 700 }}>
                <span>{t('от', 'from')} {getMinPrice(p)} ₽</span>
                <ArrowUpRight size={16} />
              </div>
            </Link>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 14, marginTop: 28, flexWrap: 'wrap' }}>
          <Link to="/instructions" onClick={onClose} className="pill-btn-ghost">
            {t('Инструкции по запуску', 'Setup instructions')}
          </Link>
          <Link to="/faq" onClick={onClose} className="pill-btn-ghost">
            {t('Популярные вопросы (FAQ)', 'FAQ')}
          </Link>
        </div>
      </div>
    </div>
  );
};
