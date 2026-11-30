import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, Sparkles, CheckCircle2 } from 'lucide-react';
import { HALL_OF_FAME } from '../data/loyalty';
import { useStore } from '../context/StoreContext';
import { MaskText } from '../components/MaskText';
import { Reveal } from '../components/Reveal';
import { useT } from '../utils/i18n';

export const GiveawayPage: React.FC = () => {
  const { giveawayJoined, enterGiveaway } = useStore();
  const t = useT();

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="ghost-container">
        <div style={{ fontSize: 13, color: 'var(--color-muted)', display: 'flex', gap: 10 }}>
          <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
          <span>→</span>
          <span>{t('Розыгрыши', 'Giveaways')}</span>
        </div>

        {/* Hero Trophy Card */}
        <section
          className="ghost-card"
          style={{
            marginTop: 26,
            padding: '48px 32px',
            textAlign: 'center',
            background:
              'radial-gradient(ellipse 65% 65% at 50% 25%, rgba(152, 166, 255, 0.2) 0%, #090b12 72%)',
          }}
        >
          <div
            style={{
              width: 112,
              height: 112,
              margin: '0 auto 20px',
              borderRadius: 30,
              background: 'linear-gradient(145deg, rgba(152,166,255,0.28), rgba(20,24,42,0.9))',
              border: '1px solid rgba(196, 206, 255, 0.4)',
              boxShadow: '0 20px 50px rgba(152, 166, 255, 0.25)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'floatSlow 5s ease-in-out infinite',
            }}
          >
            <Trophy size={52} color="#c4ceff" />
          </div>

          <MaskText as="h1" eager>
            <span className="font-display-gradient" style={{ fontSize: 'clamp(40px, 5.5vw, 72px)' }}>
              {t('СЕЙЧАС РОЗЫГРЫШЕЙ НЕТ', 'NO ACTIVE GIVEAWAYS')}
            </span>
          </MaskText>
          <p style={{ color: 'var(--color-muted)', fontSize: 16, maxWidth: 540, margin: '12px auto 0', lineHeight: 1.55 }}>
            {t(
              'Новый запустим совсем скоро. А пока — зал славы: те, кому уже повезло.',
              'A new drop is launching soon. Meanwhile, check out our Hall of Fame.'
            )}
          </p>

          <div style={{ marginTop: 26, display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
            {giveawayJoined ? (
              <span
                style={{
                  padding: '12px 24px',
                  borderRadius: 100,
                  background: 'rgba(143, 255, 182, 0.14)',
                  border: '1px solid rgba(143, 255, 182, 0.35)',
                  color: 'var(--color-success)',
                  fontSize: 14,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <CheckCircle2 size={16} /> {t('Вы в списке предрегистрации на следующий дроп!', 'You are pre-registered for the next drop!')}
              </span>
            ) : (
              <button type="button" onClick={enterGiveaway} className="pill-btn-primary">
                <Sparkles size={16} /> {t('Занять место в следующем дропе', 'Reserve spot in next drop')}
              </button>
            )}
            <Link to="/profile/roulette" className="pill-btn-secondary">
              {t('Открыть кейсы в рулетке', 'Open roulette cases')}
            </Link>
          </div>
        </section>

        {/* Hall of Fame */}
        <section style={{ marginTop: 72 }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4.5vw, 54px)', margin: '0 0 8px' }}>
            {t('ЗАЛ СЛАВЫ', 'HALL OF FAME')}
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: 15, marginBottom: 28 }}>
            {t('Победители прошлых розыгрышей — этот ещё впереди', 'Past giveaway winners — the next one is coming')}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
            {HALL_OF_FAME.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 70}>
                <div className="ghost-card" style={{ padding: 26 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: 12, color: '#98a6ff', fontWeight: 700 }}>{item.date}</span>
                    <Trophy size={18} color="#98a6ff" />
                  </div>
                  <h3 className="font-display" style={{ fontSize: 32, margin: '10px 0 4px' }}>
                    {item.winner}
                  </h3>
                  <div style={{ fontSize: 14, color: 'var(--color-muted)' }}>{item.event}</div>
                  <div
                    style={{
                      marginTop: 14,
                      padding: '10px 14px',
                      borderRadius: 12,
                      background: 'rgba(143, 255, 182, 0.08)',
                      border: '1px solid rgba(143, 255, 182, 0.25)',
                      color: 'var(--color-success)',
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    {item.prize}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
