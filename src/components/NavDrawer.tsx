import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, LogIn, User, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  onOpenProducts: () => void;
  onOpenBonuses: () => void;
  onOpenSupport: () => void;
}

export const NavDrawer: React.FC<NavDrawerProps> = ({
  open,
  onClose,
  onOpenProducts,
  onOpenBonuses,
  onOpenSupport,
}) => {
  const { user, lang, setLang } = useStore();
  const [infoOpen, setInfoOpen] = useState(false);

  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 75,
        background: 'rgba(6, 8, 11, 0.72)',
        backdropFilter: 'blur(18px)',
        display: 'flex',
        justifyContent: 'flex-end',
        padding: '82px 28px 28px',
      }}
      onClick={onClose}
    >
      <nav
        className="modal-glass-pop"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: 420,
          height: 'fit-content',
          maxHeight: 'calc(100vh - 110px)',
          overflowY: 'auto',
          borderRadius: 24,
          background: 'linear-gradient(180deg, rgba(16, 20, 34, 0.96) 0%, rgba(8, 10, 18, 0.98) 100%)',
          border: '1px solid rgba(152, 166, 255, 0.22)',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.7)',
          padding: 24,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <Link
            to={user ? '/profile' : '/auth/login'}
            onClick={onClose}
            className="pill-btn-primary"
            style={{ padding: '10px 20px', fontSize: 14 }}
          >
            {user ? <User size={16} /> : <LogIn size={16} />}
            {user ? user.nickname : lang === 'ru' ? 'Авторизация' : 'Sign In'}
          </Link>

          <div
            style={{
              display: 'inline-flex',
              padding: 4,
              borderRadius: 100,
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(152, 166, 255, 0.16)',
            }}
          >
            {(['ru', 'en'] as const).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 100,
                  fontSize: 12,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  background: lang === l ? 'rgba(152, 166, 255, 0.35)' : 'transparent',
                  color: lang === l ? '#ffffff' : 'var(--color-muted)',
                }}
              >
                {l}
              </button>
            ))}
          </div>
        </div>

        <Link to="/" onClick={onClose} className="drawer-link" style={drawerItemStyle}>
          <span>{lang === 'ru' ? 'Главная' : 'Home'}</span>
        </Link>

        <button type="button" onClick={onOpenProducts} style={drawerItemStyle}>
          <span>{lang === 'ru' ? 'Продукция' : 'Products'}</span>
          <span style={badgeStyle}>19</span>
        </button>

        <button type="button" onClick={onOpenBonuses} style={drawerItemStyle}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={16} color="#98a6ff" />
            {lang === 'ru' ? 'Бонусы' : 'Bonuses'}
          </span>
          <span style={{ ...badgeStyle, background: 'rgba(255, 89, 98, 0.2)', color: '#ff8087', borderColor: 'rgba(255,89,98,0.35)' }}>
            NEW
          </span>
        </button>

        <button type="button" onClick={onOpenSupport} style={drawerItemStyle}>
          <span>{lang === 'ru' ? 'Поддержка' : 'Support'}</span>
        </button>

        <div>
          <button
            type="button"
            onClick={() => setInfoOpen((v) => !v)}
            style={{ ...drawerItemStyle, width: '100%' }}
          >
            <span>{lang === 'ru' ? 'Информация' : 'Information'}</span>
            <ChevronDown
              size={17}
              style={{
                transform: infoOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s ease',
              }}
            />
          </button>

          <div className="accordion-content" data-open={infoOpen ? 'true' : 'false'}>
            <div className="accordion-inner">
              <div style={{ display: 'grid', gap: 6, padding: '8px 8px 4px 16px' }}>
                <Link to="/instructions" onClick={onClose} style={subLinkStyle}>
                  {lang === 'ru' ? 'Инструкции' : 'Instructions'}
                </Link>
                <Link to="/faq" onClick={onClose} style={subLinkStyle}>
                  {lang === 'ru' ? 'Популярные вопросы (FAQ)' : 'FAQ'}
                </Link>
                <Link to="/ranking-system" onClick={onClose} style={subLinkStyle}>
                  {lang === 'ru' ? 'Система рангов' : 'Ranking system'}
                </Link>
                <Link to="/referral-program" onClick={onClose} style={subLinkStyle}>
                  {lang === 'ru' ? 'Реферальная программа' : 'Referral program'}
                </Link>
                <Link to="/media-partnership" onClick={onClose} style={subLinkStyle}>
                  {lang === 'ru' ? 'Медиа-партнёрство' : 'Media partnership'}
                </Link>
                <Link to="/terms" onClick={onClose} style={subLinkStyle}>
                  {lang === 'ru' ? 'Пользовательское соглашение' : 'Terms of Service'}
                </Link>
                <Link to="/privacy" onClick={onClose} style={subLinkStyle}>
                  {lang === 'ru' ? 'Политика конфиденциальности' : 'Privacy Policy'}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

const drawerItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '14px 16px',
  borderRadius: 14,
  background: 'rgba(255, 255, 255, 0.03)',
  border: '1px solid rgba(152, 166, 255, 0.1)',
  fontSize: 16,
  fontWeight: 700,
  color: '#ffffff',
  textAlign: 'left',
  transition: 'border-color 0.2s ease, background 0.2s ease',
};

const subLinkStyle: React.CSSProperties = {
  padding: '8px 12px',
  borderRadius: 10,
  fontSize: 14,
  color: '#b8c0e6',
  background: 'rgba(255,255,255,0.02)',
};

const badgeStyle: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 700,
  padding: '3px 9px',
  borderRadius: 100,
  background: 'rgba(152, 166, 255, 0.14)',
  border: '1px solid rgba(152, 166, 255, 0.3)',
  color: '#c4ceff',
};
