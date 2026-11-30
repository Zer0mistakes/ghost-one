import React from 'react';
import { Copy, UserPlus } from 'lucide-react';
import toast from 'react-hot-toast';
import { ProfileShell } from '../components/ProfileShell';
import { useStore } from '../context/StoreContext';
import { useT } from '../utils/i18n';

export const ProfileReferralsPage: React.FC = () => {
  const { user, referrals, simulateReferralPurchase } = useStore();
  const t = useT();
  const refCode = user ? `REF-${user.nickname.toUpperCase().slice(0, 6)}` : 'REF-GHOST';
  const refLink = `https://ghost.one/?ref=${refCode}`;

  const totalEarned = referrals.reduce((sum, r) => sum + r.bonusRub, 0);

  return (
    <ProfileShell
      title={t('РЕФЕРАЛЬНАЯ СИСТЕМА', 'REFERRAL SYSTEM')}
      subtitle={t(
        'Делись ссылкой: друг получает −5% на первый заказ, ты получаешь +5% на баланс (живёт 90 дней).',
        'Share your link: your friend gets −5% on their first order, you earn +5% balance (valid for 90 days).'
      )}
    >
      <div className="ghost-card" style={{ padding: 26 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <div style={{ flex: 1, minWidth: 240 }}>
            <div style={{ fontSize: 12, color: 'var(--color-muted)', marginBottom: 8 }}>
              Ваша персональная ссылка
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 14px',
                borderRadius: 14,
                background: 'rgba(152, 166, 255, 0.1)',
                border: '1px solid rgba(152, 166, 255, 0.3)',
              }}
            >
              <code style={{ flex: 1, fontSize: 14, overflow: 'hidden', textOverflow: 'ellipsis' }}>{refLink}</code>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(refLink);
                  toast.success('Ссылка скопирована');
                }}
                className="pill-btn-ghost"
                style={{ padding: '7px 12px', fontSize: 12 }}
              >
                <Copy size={14} /> Копировать
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 20 }}>
            <div>
              <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>Приглашено</div>
              <div className="font-display" style={{ fontSize: 34 }}>{referrals.length} / 20</div>
            </div>
            <div>
              <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>Заработано</div>
              <div className="font-display-gradient" style={{ fontSize: 34 }}>+{totalEarned} ₽</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <button type="button" onClick={simulateReferralPurchase} className="pill-btn-secondary" style={{ padding: '10px 20px', fontSize: 13 }}>
            <UserPlus size={15} /> Симулировать покупку друга (+5% бонус)
          </button>
        </div>
      </div>

      <div className="ghost-card" style={{ padding: 26, marginTop: 22 }}>
        <h3 className="font-display" style={{ fontSize: 28, margin: '0 0 16px' }}>
          ИСТОРИЯ НАЧИСЛЕНИЙ
        </h3>
        {referrals.length === 0 ? (
          <p style={{ color: 'var(--color-muted)', fontSize: 14 }}>Пока нет приглашённых друзей.</p>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {referrals.map((r) => (
              <div
                key={r.id}
                style={{
                  padding: '12px 16px',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.03)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 10,
                  fontSize: 14,
                }}
              >
                <span>
                  <strong>{r.friendName}</strong> · заказ на {r.orderRub} ₽ ({r.date})
                </span>
                <span style={{ color: 'var(--color-success)', fontWeight: 700 }}>+{r.bonusRub} ₽ на баланс</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProfileShell>
  );
};
