import React from 'react';
import { Link } from 'react-router-dom';
import { Send, MessageSquare, PlaySquare, Globe } from 'lucide-react';
import { GhostLogo } from './GhostLogo';

interface FooterProps {
  onOpenSupport: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenSupport }) => {
  return (
    <footer
      style={{
        marginTop: 120,
        borderTop: '1px solid rgba(152, 166, 255, 0.12)',
        background: 'linear-gradient(180deg, #06080b 0%, #090c14 100%)',
        paddingTop: 64,
        overflow: 'hidden',
      }}
    >
      <div className="ghost-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 40,
            paddingBottom: 56,
          }}
        >
          {/* Support Block */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <GhostLogo size={36} />
              <span className="font-display" style={{ fontSize: 24, letterSpacing: '0.02em' }}>
                GHOST CHEATS
              </span>
            </div>
            <p style={{ color: 'var(--color-muted)', fontSize: 14, lineHeight: 1.55, maxWidth: 280 }}>
              Техническая поддержка 24/7 — отвечаем за 5–15 минут и помогаем с любым запуском.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 18 }}>
              <button
                type="button"
                onClick={onOpenSupport}
                className="pill-btn-primary"
                style={{ padding: '10px 22px', fontSize: 13 }}
              >
                Связаться
              </button>
              <a href="https://t.me/GhostsHere" target="_blank" rel="noreferrer" style={iconBtnStyle} aria-label="Telegram">
                <Send size={15} />
              </a>
              <a href="#socials" style={iconBtnStyle} aria-label="Discord">
                <MessageSquare size={15} />
              </a>
              <a href="#socials" style={iconBtnStyle} aria-label="YouTube">
                <PlaySquare size={15} />
              </a>
              <a href="#socials" style={iconBtnStyle} aria-label="VK">
                <Globe size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 style={colHeadingStyle}>Навигация</h4>
            <ul style={colListStyle}>
              <li><Link to="/" style={footerLinkStyle}>Главная</Link></li>
              <li><Link to="/instructions" style={footerLinkStyle}>Инструкции</Link></li>
              <li><Link to="/ranking-system" style={footerLinkStyle}>Система рангов</Link></li>
              <li><Link to="/referral-program" style={footerLinkStyle}>Реферальная программа</Link></li>
              <li>
                <button type="button" onClick={onOpenSupport} style={footerLinkStyle}>
                  Наши контакты
                </button>
              </li>
            </ul>
          </div>

          {/* Extra */}
          <div>
            <h4 style={colHeadingStyle}>Дополнительно</h4>
            <ul style={colListStyle}>
              <li><Link to="/terms" style={footerLinkStyle}>Пользовательское соглашение</Link></li>
              <li><Link to="/privacy" style={footerLinkStyle}>Политика конфиденциальности</Link></li>
              <li><Link to="/faq" style={footerLinkStyle}>Популярные вопросы</Link></li>
              <li><Link to="/media-partnership" style={footerLinkStyle}>Медиа-партнёрство</Link></li>
              <li><Link to="/giveaway" style={footerLinkStyle}>Розыгрыши</Link></li>
            </ul>
          </div>

          {/* Popular Products */}
          <div>
            <h4 style={colHeadingStyle}>Популярные продукты</h4>
            <ul style={colListStyle}>
              <li><Link to="/ghost-rob-run" style={footerLinkStyle}>Rob Run FULL</Link></li>
              <li><Link to="/ghost-rob-run-esp" style={footerLinkStyle}>Rob Run ESP</Link></li>
              <li><Link to="/ghost-arc-raiders" style={footerLinkStyle}>Arc Raiders</Link></li>
              <li><Link to="/ghost-escape-from-tarkov" style={footerLinkStyle}>Escape from Tarkov</Link></li>
              <li><Link to="/ghost-delta-force" style={footerLinkStyle}>Delta Force</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(152, 166, 255, 0.1)',
            paddingBlock: 22,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            fontSize: 13,
            color: 'var(--color-muted)',
          }}
        >
          <span>© 2026 GHOST.ONE</span>
          <span>Приватное игровое ПО нового поколения</span>
        </div>
      </div>

      {/* Giant Watermark */}
      <div
        aria-hidden="true"
        className="font-display"
        style={{
          fontSize: 'clamp(72px, 16vw, 240px)',
          lineHeight: 0.74,
          textAlign: 'center',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(152, 166, 255, 0.12)',
          userSelect: 'none',
          pointerEvents: 'none',
          marginTop: 8,
          whiteSpace: 'nowrap',
        }}
      >
        GHOST CHEATS
      </div>
    </footer>
  );
};

const iconBtnStyle: React.CSSProperties = {
  width: 36,
  height: 36,
  borderRadius: '50%',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255,255,255,0.05)',
  border: '1px solid rgba(152, 166, 255, 0.18)',
  color: '#d6dcff',
};

const colHeadingStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 800,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
  color: '#ffffff',
  margin: '0 0 16px',
};

const colListStyle: React.CSSProperties = {
  listStyle: 'none',
  margin: 0,
  padding: 0,
  display: 'grid',
  gap: 10,
};

const footerLinkStyle: React.CSSProperties = {
  fontSize: 14,
  fontWeight: 600,
  color: 'var(--color-muted)',
  transition: 'color 0.15s ease',
  textAlign: 'left',
};
