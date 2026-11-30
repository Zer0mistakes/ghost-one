import React from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { REFERRAL_RULES, REFERRAL_STEPS } from '../data/loyalty';
import { useStore } from '../context/StoreContext';
import { MaskText } from '../components/MaskText';
import { Reveal } from '../components/Reveal';
import { useT } from '../utils/i18n';

export const ReferralPage: React.FC = () => {
  const { user } = useStore();
  const t = useT();

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="ghost-container">
        <div style={{ fontSize: 13, color: 'var(--color-muted)', display: 'flex', gap: 10 }}>
          <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
          <span>→</span>
          <span>{t('Рефералы', 'Referrals')}</span>
        </div>

        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 12, color: 'var(--color-accent)', fontWeight: 700, letterSpacing: '0.1em' }}>
            {t('GHOST · БОНУС', 'GHOST · BONUS')}
          </div>
          <MaskText as="h1" eager>
            <span className="font-display" style={{ fontSize: 'clamp(42px, 6.2vw, 84px)', display: 'block', marginTop: 6 }}>
              {t('РЕФЕРАЛЬНАЯ ПРОГРАММА', 'REFERRAL PROGRAM')}
            </span>
          </MaskText>
          <p style={{ color: 'var(--color-muted)', fontSize: 16, marginTop: 10 }}>
            {t(
              'Зови друзей — получай бонус за каждого. Отдельно от рангов, работает с первого дня.',
              'Invite friends — earn a bonus for each one. Separate from ranks, active from day one.'
            )}
          </p>
        </div>

        <Reveal eager delay={100}>
          <div className="ghost-card" style={{ padding: '26px 30px', marginTop: 26 }}>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'rgba(255,255,255,0.88)' }}>
              Твоя ссылка приносит бонусы, пока ты просто играешь. Друг переходит по ней, берёт первый чит со скидкой — а тебе на баланс падает бонус за то, что привёл его. Это не часть рангов и не «ещё одна скидка»: отдельная программа со своими наградами, которая включается сразу после регистрации. Делись — и зарабатывай на своём круге.
            </p>
          </div>
        </Reveal>

        {/* Win-Win Card matching step_111_shot_3_referral_steps.png */}
        <Reveal delay={140}>
          <div className="ghost-card" style={{ padding: '34px 30px', marginTop: 30 }}>
            <div style={{ fontSize: 12, color: 'var(--color-accent)', fontWeight: 700, letterSpacing: '0.08em' }}>
              WIN-WIN
            </div>
            <h2 className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 48px)', margin: '6px 0 8px' }}>
              {t('И ТЕБЕ, И ДРУГУ', 'FOR YOU & YOUR FRIEND')}
            </h2>
            <p style={{ color: 'var(--color-muted)', fontSize: 15, margin: 0 }}>
              {t(
                'Никто не в минусе: друг экономит на первой покупке, ты получаешь бонус после того, как он оплатил. Честный обмен в обе стороны.',
                'Win-win: your friend saves on their first order, and you get a balance bonus once they pay.'
              )}
            </p>

            <div
              style={{
                marginTop: 28,
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: 24,
                alignItems: 'stretch',
                position: 'relative',
              }}
            >
              <div
                style={{
                  padding: 28,
                  borderRadius: 20,
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(152, 166, 255, 0.14)',
                }}
              >
                <span style={tagPillStyle}>ДРУГУ</span>
                <div className="font-display" style={{ fontSize: 64, color: '#7b9aff', marginTop: 18 }}>
                  −5%
                </div>
                <h3 className="font-display" style={{ fontSize: 28, margin: '8px 0 10px' }}>
                  СКИДКА НА ПЕРВУЮ ПОКУПКУ
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.55 }}>
                  Срабатывает сама, когда друг регистрируется по твоей ссылке или вводит промокод, — и списывается на кассе первого заказа. Ему просто дешевле, без лишних движений.
                </p>
              </div>

              <div
                style={{
                  padding: 28,
                  borderRadius: 20,
                  background: 'rgba(255,255,255,0.025)',
                  border: '1px solid rgba(152, 166, 255, 0.14)',
                }}
              >
                <span style={tagPillStyle}>ТЕБЕ</span>
                <div className="font-display" style={{ fontSize: 64, color: '#7b9aff', marginTop: 18 }}>
                  +5%
                </div>
                <h3 className="font-display" style={{ fontSize: 28, margin: '8px 0 10px' }}>
                  БОНУС НА БАЛАНС
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.55 }}>
                  Падает на внутренний баланс, как только друг оплатил свой первый заказ. Дальше тратишь его как скидку на любые свои покупки.
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4 Steps */}
        <section style={{ marginTop: 64 }}>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4.5vw, 52px)', marginBottom: 24 }}>
            КАК ЭТО РАБОТАЕТ — ПО ШАГАМ
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 18 }}>
            {REFERRAL_STEPS.map((st, idx) => (
              <Reveal key={st.num} delay={idx * 70}>
                <div className="ghost-card" style={{ padding: 26, height: '100%' }}>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      background: 'rgba(152, 166, 255, 0.18)',
                      border: '1px solid rgba(152, 166, 255, 0.4)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      color: '#c4ceff',
                    }}
                  >
                    {st.num}
                  </div>
                  <h3 style={{ fontSize: 19, fontWeight: 800, marginTop: 16, marginBottom: 8 }}>{st.title}</h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.55 }}>
                    {st.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Amber Warning Card: Лимиты и правила */}
        <Reveal delay={160}>
          <div
            style={{
              marginTop: 56,
              padding: 30,
              borderRadius: 24,
              background: 'rgba(255, 236, 162, 0.05)',
              border: '1px solid rgba(255, 236, 162, 0.28)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-warning)', marginBottom: 14 }}>
              <AlertTriangle size={22} />
              <h3 className="font-display" style={{ fontSize: 28, margin: 0 }}>
                ЛИМИТЫ И ПРАВИЛА
              </h3>
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
              {REFERRAL_RULES.map((rule) => (
                <li key={rule} style={{ fontSize: 14, color: '#f3e7b8', lineHeight: 1.5 }}>
                  • {rule}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <div style={{ marginTop: 40, textAlign: 'center' }}>
          <Link
            to={user ? '/profile/referral-system' : '/auth/login?redirect=/profile/referral-system'}
            className="pill-btn-primary"
          >
            {t('Открыть реферальный кабинет', 'Open referral dashboard')} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  );
};

const tagPillStyle: React.CSSProperties = {
  display: 'inline-block',
  padding: '5px 14px',
  borderRadius: 100,
  fontSize: 11,
  fontWeight: 700,
  background: 'rgba(152, 166, 255, 0.1)',
  border: '1px solid rgba(152, 166, 255, 0.24)',
  color: '#c4ceff',
};
