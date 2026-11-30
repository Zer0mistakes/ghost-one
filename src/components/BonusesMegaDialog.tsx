import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Send, MessageSquare, PlaySquare } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useT } from '../utils/i18n';

interface BonusesMegaDialogProps {
  open: boolean;
  onClose: () => void;
  onOpenPromo: () => void;
}

export const BonusesMegaDialog: React.FC<BonusesMegaDialogProps> = ({
  open,
  onClose,
  onOpenPromo,
}) => {
  const { globalStats } = useStore();
  const t = useT();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="iris-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Бонусы"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 85,
        background:
          'radial-gradient(ellipse 75% 60% at 50% 0%, rgba(124, 140, 255, 0.16) 0%, transparent 70%), rgba(6, 8, 11, 0.96)',
        backdropFilter: 'blur(22px)',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '44px 48px 0',
      }}
    >
      <div style={{ maxWidth: 1320, width: '100%', marginInline: 'auto', flex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 24 }}>
          <div>
            <h2
              className="font-display-gradient"
              style={{ fontSize: 'clamp(48px, 6vw, 72px)', margin: 0 }}
            >
              {t('БОНУСЫ', 'BONUSES')}
            </h2>
            <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 10, maxWidth: 420, lineHeight: 1.5 }}>
              {t(
                'Розыгрыши, рулетка, рефералка и ранги — забирай выгоду по прямым ссылкам.',
                'Giveaways, roulette, referrals and ranks — grab every perk via direct links.'
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть бонусы"
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(152, 166, 255, 0.25)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.2s ease, background 0.2s ease',
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* 3 Columns matching step_39.png */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 48,
            marginTop: 52,
          }}
        >
          {/* Column 1: ИГРАЙ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            <div style={colHeaderStyle}>{t('ИГРАЙ', 'PLAY')}</div>

            <Link to="/profile/roulette" onClick={onClose} style={itemBlockStyle}>
              <div style={itemTitleRowStyle}>
                <span className="font-display" style={itemTitleStyle}>{t('РУЛЕТКА', 'ROULETTE')}</span>
                <span style={newBadgeStyle}>NEW</span>
              </div>
              <p style={itemDescStyle}>{t('Открывай кейсы на «Души» и забирай дропы', 'Open Soul cases and claim drops')}</p>
            </Link>

            <Link to="/giveaway" onClick={onClose} style={itemBlockStyle}>
              <div style={itemTitleRowStyle}>
                <span className="font-display" style={itemTitleStyle}>{t('РОЗЫГРЫШИ', 'GIVEAWAYS')}</span>
                <span style={newBadgeStyle}>NEW</span>
              </div>
              <p style={itemDescStyle}>{t('Участвуй и выигрывай призы за покупки', 'Join and win prizes for your purchases')}</p>
            </Link>
          </div>

          {/* Column 2: ЗАРАБАТЫВАЙ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            <div style={colHeaderStyle}>{t('ЗАРАБАТЫВАЙ', 'EARN')}</div>

            <Link to="/referral-program" onClick={onClose} style={itemBlockStyle}>
              <div style={itemTitleRowStyle}>
                <span className="font-display" style={itemTitleStyle}>{t('РЕФЕРАЛЫ', 'REFERRALS')}</span>
                <span style={pillBadgeStyle}>+10%</span>
              </div>
              <p style={itemDescStyle}>{t('Зови друзей — бонус тебе и скидка другу', 'Invite friends — bonus for you & discount for them')}</p>
            </Link>

            <Link to="/media-partnership" onClick={onClose} style={itemBlockStyle}>
              <div style={itemTitleRowStyle}>
                <span className="font-display" style={itemTitleStyle}>{t('МЕДИА-ПАРТНЁРСТВО', 'MEDIA PARTNERS')}</span>
                <span style={pillBadgeStyle}>20-50%</span>
              </div>
              <p style={itemDescStyle}>{t('Зарабатывай комиссию за приведённых', 'Earn commission on every referred order')}</p>
            </Link>
          </div>

          {/* Column 3: ПРИВИЛЕГИИ */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
            <div style={colHeaderStyle}>{t('ПРИВИЛЕГИИ', 'PERKS')}</div>

            <Link to="/ranking-system" onClick={onClose} style={itemBlockStyle}>
              <div style={itemTitleRowStyle}>
                <span className="font-display" style={itemTitleStyle}>{t('РАНГИ', 'RANKS')}</span>
                <span style={pillBadgeStyle}>{t('ДО 20%', 'UP TO 20%')}</span>
              </div>
              <p style={itemDescStyle}>{t('Трать больше — скидки и привилегии растут', 'Spend more — discounts and perks grow')}</p>
            </Link>

            <button
              type="button"
              onClick={onOpenPromo}
              style={{ ...itemBlockStyle, textAlign: 'left' }}
            >
              <div style={itemTitleRowStyle}>
                <span className="font-display" style={itemTitleStyle}>{t('ПРОМОКОД', 'PROMO CODE')}</span>
                <span style={pillBadgeStyle}>{t('БОНУС', 'BONUS')}</span>
              </div>
              <p style={itemDescStyle}>{t('Активируй промокод и получи бонус на баланс', 'Redeem a promo code for instant balance')}</p>
            </button>
          </div>
        </div>

        {/* Bottom Stats Bar */}
        <div
          style={{
            marginTop: 64,
            paddingTop: 28,
            borderTop: '1px solid rgba(152, 166, 255, 0.14)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 36 }}>
            <span style={{ fontSize: 12, color: 'var(--color-muted)', letterSpacing: '0.08em' }}>
              {t('ЗА ВСЁ ВРЕМЯ', 'ALL TIME')}
            </span>
            <div>
              <div className="font-display" style={{ fontSize: 28 }}>
                {globalStats.totalBonusRub.toLocaleString('ru-RU')} ₽
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>{t('выдано бонусами', 'given in bonuses')}</div>
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 28 }}>
                {globalStats.totalWinners}
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>{t('победителей', 'winners')}</div>
            </div>
            <div>
              <div className="font-display" style={{ fontSize: 28 }}>
                {globalStats.totalCasesOpened}
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>{t('кейсов открыто', 'cases opened')}</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span style={{ fontSize: 12, color: 'var(--color-muted)', letterSpacing: '0.08em' }}>
              {t('МЫ НА СВЯЗИ', 'STAY IN TOUCH')}
            </span>
            <a href="https://t.me/GhostsHere" target="_blank" rel="noreferrer" style={socialCircleStyle}>
              <Send size={15} />
            </a>
            <a href="#socials" onClick={onClose} style={socialCircleStyle}>
              <MessageSquare size={15} />
            </a>
            <a href="#socials" onClick={onClose} style={socialCircleStyle}>
              <PlaySquare size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Giant Outlined GHOSTCHEATS Watermark */}
      <div
        aria-hidden="true"
        className="font-display"
        style={{
          fontSize: 'clamp(72px, 14vw, 220px)',
          lineHeight: 0.78,
          textAlign: 'center',
          color: 'transparent',
          WebkitTextStroke: '1px rgba(152, 166, 255, 0.16)',
          userSelect: 'none',
          pointerEvents: 'none',
          marginTop: 28,
          overflow: 'hidden',
          whiteSpace: 'nowrap',
        }}
      >
        GHOSTCHEATS
      </div>
    </div>
  );
};

const colHeaderStyle: React.CSSProperties = {
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: '0.12em',
  color: 'var(--color-muted)',
};

const itemBlockStyle: React.CSSProperties = {
  display: 'block',
  transition: 'transform 0.25s var(--hover-ease)',
};

const itemTitleRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  flexWrap: 'wrap',
};

const itemTitleStyle: React.CSSProperties = {
  fontSize: 'clamp(30px, 3.1vw, 44px)',
  color: '#ffffff',
  lineHeight: 0.94,
};

const newBadgeStyle: React.CSSProperties = {
  padding: '4px 12px',
  borderRadius: 100,
  fontSize: 11,
  fontWeight: 800,
  background: '#ff5962',
  color: '#ffffff',
};

const pillBadgeStyle: React.CSSProperties = {
  padding: '4px 12px',
  borderRadius: 100,
  fontSize: 11,
  fontWeight: 700,
  background: 'rgba(152, 166, 255, 0.12)',
  border: '1px solid rgba(152, 166, 255, 0.28)',
  color: '#c4ceff',
};

const itemDescStyle: React.CSSProperties = {
  marginTop: 8,
  fontSize: 14,
  color: 'var(--color-muted)',
  lineHeight: 1.45,
};

const socialCircleStyle: React.CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: '50%',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'rgba(255, 255, 255, 0.05)',
  border: '1px solid rgba(152, 166, 255, 0.18)',
  color: '#c4ceff',
};
