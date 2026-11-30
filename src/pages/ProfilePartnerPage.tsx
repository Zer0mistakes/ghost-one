import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, DollarSign } from 'lucide-react';
import toast from 'react-hot-toast';
import { ProfileShell } from '../components/ProfileShell';
import { useStore } from '../context/StoreContext';
import { useT } from '../utils/i18n';

const SERIES: Record<'7' | '30' | '90' | '365', number[]> = {
  '7': [18, 29, 24, 42, 38, 56, 64],
  '30': [22, 35, 48, 39, 62, 58, 79, 86, 74, 98],
  '90': [30, 44, 52, 68, 75, 81, 95, 110, 128, 142],
  '365': [15, 28, 45, 62, 88, 95, 118, 134, 152, 180],
};

export const ProfilePartnerPage: React.FC = () => {
  const { partner, partnerTier, requestPartnerPayout } = useStore();
  const t = useT();
  const [range, setRange] = useState<'7' | '30' | '90' | '365'>('30');

  const points = SERIES[range];
  const maxVal = Math.max(...points);
  const pathD = points
    .map((val, i) => {
      const x = (i / (points.length - 1)) * 560 + 20;
      const y = 160 - (val / maxVal) * 130;
      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');

  return (
    <ProfileShell
      title={t('МЕДИА-ПАРТНЁРСТВО', 'MEDIA PARTNERSHIP')}
      subtitle={t(
        'Живой дашборд кликов, оборота и комиссионных выплат в RUB или USD.',
        'Live dashboard for clicks, turnover, and commission payouts in RUB or USD.'
      )}
    >
      {!partner.approved ? (
        <div className="ghost-card" style={{ padding: 36, textAlign: 'center' }}>
          <h2 className="font-display" style={{ fontSize: 38, margin: 0 }}>
            ЗАЯВКА ЕЩЁ НЕ ПОДАНА
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 10 }}>
            Подайте заявку на странице медиа-партнёрства, чтобы получить промокод −10% и от 20% до 40% комиссии.
          </p>
          <Link to="/media-partnership" className="pill-btn-primary" style={{ marginTop: 18 }}>
            Подать заявку на партнёрство
          </Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 22 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            <div className="ghost-card" style={{ padding: 22 }}>
              <div style={{ fontSize: 12, color: '#98a6ff', fontWeight: 700 }}>{partnerTier.level}</div>
              <div className="font-display" style={{ fontSize: 36, marginTop: 6 }}>
                {partnerTier.name} · {partnerTier.commission}%
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 4 }}>
                {partner.platform}
              </div>
            </div>

            <div className="ghost-card" style={{ padding: 22 }}>
              <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>Приведённых / Оборот</div>
              <div className="font-display" style={{ fontSize: 36, marginTop: 6 }}>
                {partner.referredCount} · ${partner.turnoverUsd}
              </div>
            </div>

            <div className="ghost-card" style={{ padding: 22 }}>
              <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>Доступно к выводу</div>
              <div className="font-display-gradient" style={{ fontSize: 36, marginTop: 6 }}>
                {partner.availablePayoutRub.toLocaleString('ru-RU')} ₽
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button
                  type="button"
                  onClick={() => requestPartnerPayout('RUB')}
                  className="pill-btn-primary"
                  style={{ padding: '7px 14px', fontSize: 12 }}
                >
                  Вывести ₽
                </button>
                <button
                  type="button"
                  onClick={() => requestPartnerPayout('USD')}
                  className="pill-btn-ghost"
                  style={{ padding: '7px 14px', fontSize: 12 }}
                >
                  <DollarSign size={13} /> Вывести $
                </button>
              </div>
            </div>
          </div>

          <div className="ghost-card" style={{ padding: 26 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
              <div>
                <h3 className="font-display" style={{ fontSize: 28, margin: 0 }}>
                  КОМИССИИ И ЗАКАЗЫ ЗА {range} ДНЕЙ
                </h3>
                <div style={{ fontSize: 13, color: 'var(--color-muted)', marginTop: 4 }}>
                  Промокод: <strong style={{ color: '#fff' }}>{partner.promoCode}</strong> (−10% зрителю)
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(partner.promoCode);
                      toast.success('Промокод скопирован');
                    }}
                    style={{ marginLeft: 10, color: '#98a6ff' }}
                  >
                    <Copy size={13} style={{ verticalAlign: 'middle' }} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 6 }}>
                {(['7', '30', '90', '365'] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRange(r)}
                    className={range === r ? 'pill-btn-primary' : 'pill-btn-ghost'}
                    style={{ padding: '7px 14px', fontSize: 12 }}
                  >
                    {r}д
                  </button>
                ))}
              </div>
            </div>

            <svg viewBox="0 0 600 180" style={{ width: '100%', height: 210, marginTop: 18 }}>
              <path d={pathD} fill="none" stroke="#98a6ff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      )}
    </ProfileShell>
  );
};
