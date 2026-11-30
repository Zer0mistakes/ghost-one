import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Crown, KeyRound, Ticket, Send } from 'lucide-react';
import toast from 'react-hot-toast';
import { ProfileShell } from '../components/ProfileShell';
import { useStore } from '../context/StoreContext';
import { useT } from '../utils/i18n';
import { RANK_EN } from '../data/translations';

export const ProfilePage: React.FC = () => {
  const {
    user,
    lifetimeSpent,
    currentRank,
    nextRank,
    rankProgress,
    orders,
    activatePromo,
    toggleTelegramLink,
  } = useStore();
  const t = useT();
  const [promoCode, setPromoCode] = useState('');

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = activatePromo(promoCode);
    if (!res.ok) toast.error(res.message);
    else setPromoCode('');
  };

  return (
    <ProfileShell
      title={t('ЛИЧНЫЙ КАБИНЕТ', 'USER DASHBOARD')}
      subtitle={t(
        'Ваши лицензионные ключи, накопительный ранг, привязки и активация промокодов.',
        'Your license keys, lifetime rank progress, linked accounts, and promo code redemption.'
      )}
    >
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
        {/* Rank Progress Card */}
        <div className="ghost-card" style={{ padding: 26 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: '#98a6ff', fontWeight: 700 }}>
              {t(currentRank.level, RANK_EN[currentRank.id]?.level || currentRank.level)}
            </span>
            <Crown size={20} color="#98a6ff" />
          </div>
          <h2 className="font-display" style={{ fontSize: 40, margin: '8px 0 4px' }}>
            {t(currentRank.name, RANK_EN[currentRank.id]?.name || currentRank.name)}
          </h2>
          <div style={{ fontSize: 14, color: 'var(--color-success)', fontWeight: 700 }}>
            Постоянная скидка: −{currentRank.discountPercent}%
          </div>

          <div style={{ marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--color-muted)' }}>
              <span>Потрачено: {lifetimeSpent.toLocaleString('ru-RU')} ₽</span>
              <span>{nextRank ? `Цель: ${nextRank.thresholdRub.toLocaleString('ru-RU')} ₽` : 'MAX РАНГ'}</span>
            </div>
            <div style={{ marginTop: 8, height: 8, borderRadius: 100, background: 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${rankProgress}%`,
                  background: 'linear-gradient(90deg, #7b9aff, #d5dcff)',
                }}
              />
            </div>
          </div>

          <Link to="/ranking-system" className="pill-btn-ghost" style={{ marginTop: 18, fontSize: 13 }}>
            Все 5 рангов и привилегии →
          </Link>
        </div>

        {/* Promo & Telegram Card */}
        <div className="ghost-card" style={{ padding: 26, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <Ticket size={18} color="#ab8fff" />
              <h3 style={{ margin: 0, fontSize: 18 }}>Активация промокода</h3>
            </div>
            <form onSubmit={handlePromo} style={{ display: 'flex', gap: 8 }}>
              <input
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="WELCOME / SOULS / VIP20"
                style={{
                  flex: 1,
                  padding: '11px 14px',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(152,166,255,0.2)',
                  textTransform: 'uppercase',
                  fontSize: 13,
                  outline: 'none',
                }}
              />
              <button type="submit" className="pill-btn-primary" style={{ padding: '10px 18px', fontSize: 13 }}>
                Ок
              </button>
            </form>
          </div>

          <div
            style={{
              padding: '14px 16px',
              borderRadius: 16,
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(152,166,255,0.14)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Send size={14} color="#98a6ff" /> Telegram @GhostsHere
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 2 }}>
                {user?.telegramLinked ? 'Привязан · бонус −5% активирован' : 'Привяжите для скидки −5%'}
              </div>
            </div>
            <button
              type="button"
              onClick={toggleTelegramLink}
              className={user?.telegramLinked ? 'pill-btn-ghost' : 'pill-btn-secondary'}
              style={{ padding: '8px 14px', fontSize: 12 }}
            >
              {user?.telegramLinked ? 'Привязан' : 'Привязать'}
            </button>
          </div>
        </div>
      </div>

      {/* License Keys & Orders */}
      <section style={{ marginTop: 32 }}>
        <h2 className="font-display" style={{ fontSize: 34, margin: '0 0 16px' }}>
          {t('АКТИВНЫЕ КЛЮЧИ И ЗАКАЗЫ', 'ACTIVE KEYS & ORDERS')} ({orders.length})
        </h2>

        {orders.length === 0 ? (
          <div className="ghost-card" style={{ padding: 32, textAlign: 'center' }}>
            <p style={{ color: 'var(--color-muted)', margin: '0 0 16px' }}>
              {t('У вас пока нет купленных ключей.', 'You have no purchased keys yet.')}
            </p>
            <Link to="/ghost-rob-run" className="pill-btn-primary">
              {t('Выбрать чит в каталоге', 'Browse catalog')}
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 12 }}>
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="ghost-card"
                style={{
                  padding: '18px 24px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <KeyRound size={16} color="#98a6ff" />
                    <strong style={{ fontSize: 16 }}>{ord.productTitle}</strong>
                    <span style={{ fontSize: 13, color: 'var(--color-muted)' }}>
                      {ord.planLabel} · x{ord.quantity}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 4 }}>
                    Заказ {ord.id} · {ord.createdAt} · Активен до {ord.expiresAt}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <code
                    style={{
                      padding: '8px 14px',
                      borderRadius: 10,
                      background: 'rgba(152, 166, 255, 0.12)',
                      border: '1px solid rgba(152, 166, 255, 0.25)',
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {ord.licenseKey}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(ord.licenseKey);
                      toast.success('Ключ скопирован');
                    }}
                    className="pill-btn-ghost"
                    style={{ padding: '8px 12px' }}
                    aria-label="Копировать ключ"
                  >
                    <Copy size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </ProfileShell>
  );
};
