import React from 'react';
import { Shield, UserPlus, CheckSquare, RefreshCw, Zap, Headphones, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';
import { MaskText } from './MaskText';
import { useT } from '../utils/i18n';

export const BenefitsGrid: React.FC = () => {
  const t = useT();
  return (
    <section className="ghost-container-wide" style={{ marginTop: 140 }}>
      <div style={{ textAlign: 'center', maxWidth: 720, margin: '0 auto 48px' }}>
        <MaskText as="h2" className="font-display" duration={700}>
          <span style={{ fontSize: 'clamp(44px, 7vw, 112px)', lineHeight: 0.92 }}>
            {t('ПРЕИМУЩЕСТВА', 'BENEFITS')}
          </span>
        </MaskText>
        <Reveal delay={140}>
          <p style={{ color: 'var(--color-muted)', fontSize: 16, marginTop: 14, lineHeight: 1.5 }}>
            {t(
              'Почему с нами остаются надолго — пять причин, которые чувствуешь с первого запуска.',
              'Why players stay with us — five things you feel from the very first launch.'
            )}
          </p>
        </Reveal>
      </div>

      {/* 6-column bento grid matching ghost.one CSS module */}
      <div className="benefits-bento-grid">
        {/* 1. Скрытность */}
        <Reveal className="benefit-card benefit-card-full" delay={0}>
          <div style={cardHeadStyle}>
            <h3 style={cardTitleStyle}>{t('Скрытность', 'Stealth')}</h3>
            <p style={cardDescStyle}>
              {t(
                'Безопасность — главный приоритет. Мы постоянно совершенствуем наше ПО, чтобы оставаться незамеченными.',
                'Security is our top priority. We continuously refine our software to stay completely undetected.'
              )}
            </p>
          </div>

          <div className="benefit-stealth-stage" aria-hidden="true">
            <div className="stealth-glow-floor" />
            <div className="stealth-connector-line" />
            <div className="stealth-side-orb">
              <UserPlus size={26} color="#98a6ff" />
            </div>

            <div className="stealth-center-wrap">
              <div className="stealth-orbit-ring">
                <span className="stealth-orbit-dot stealth-dot-a" />
                <span className="stealth-orbit-dot stealth-dot-b" />
              </div>
              <div className="stealth-center-shield">
                <Shield size={48} fill="#06080b" color="#06080b" />
              </div>
            </div>

            <div className="stealth-side-orb">
              <CheckSquare size={26} color="#98a6ff" />
            </div>
          </div>
        </Reveal>

        {/* 2. Обновления */}
        <Reveal className="benefit-card benefit-card-wide" delay={80}>
          <div style={cardHeadStyle}>
            <h3 style={cardTitleStyle}>{t('Обновления', 'Updates')}</h3>
            <p style={cardDescStyle}>
              {t(
                'Оперативные апдейты под каждый игровой патч и заморозка подписки на время техработ.',
                'Rapid updates for every game patch and automatic subscription freeze during maintenance.'
              )}
            </p>
          </div>
          <div className="benefit-visual-bottom" aria-hidden="true">
            <div className="updates-stack">
              <div className="update-pill-row">
                <span className="update-dot" />
                <span>Patch 1.4.8 · Anti-cheat bypass verified</span>
                <span className="update-tag">LIVE</span>
              </div>
              <div className="update-pill-row update-pill-active">
                <RefreshCw size={15} className="spin-slow" color="#98a6ff" />
                <span>Auto-sync kernel driver · 0ms downtime</span>
                <span className="update-tag">100%</span>
              </div>
              <div className="update-pill-row" style={{ opacity: 0.65 }}>
                <span className="update-dot" />
                <span>Unique per-user build signature</span>
                <span className="update-tag">SAFE</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 3. Лёгкость (span 3 on row 2? Wait: 6-col grid -> span 3 + span 3, or span 3 + 2 + 2 + 2; let's match 5 cards cleanly!) */}
        {/* On ghost.one: card 1 = 1/-1 (6 cols), card 2 = span 3, card 3 = span 3? Wait: if card 2 is span 3, 3,4,5 are span 2 -> 3+3 on row 2? No: span 3 + span 3 = 6 cols, then span 2 + span 2 + span 2 = 6? Wait: there are 5 cards total: Card 1 = 6 cols, Card 2 = span 3, Card 3 = span 3 (or 2+2+2 on row 3? 1+1+3 = 5 cards: 6 / 3+3 / 2+2+2 is 6 cards, or 6 / 4+2 / 2+2+2; wait let's check step_76: card 1 = 1/-1, card 2 = cardWide (span 3), card 3 = span 2 -> actually card 2=3, card 3=3? No, card 2=3, card 3=2,4=2,5=2 wraps cleanly! Let's make row 2: span 3 + span 3, row 3: span 3 + span 3 OR row 2: card 2 (span 3) + card 3 (span 3), row 3: card 4 (span 3) + card 5 (span 3) so there's zero empty gap!) */}
        <Reveal className="benefit-card benefit-card-wide" delay={140}>
          <div style={cardHeadStyle}>
            <h3 style={cardTitleStyle}>{t('Лёгкость', 'Ease of Use')}</h3>
            <p style={cardDescStyle}>
              {t(
                'Никаких флешек и сложных настроек BIOS: скачал лоадер, ввёл ключ и сразу в игру.',
                'No USB drives or complex BIOS tweaks: download the loader, enter your key, and play.'
              )}
            </p>
          </div>
          <div className="benefit-visual-bottom" aria-hidden="true">
            <div className="ease-launcher-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <span style={{ fontSize: 13, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Zap size={15} color="#98a6ff" /> Ghost Loader v3.4
                </span>
                <span style={{ fontSize: 12, color: 'var(--color-success)' }}>
                  {t('Готов к запуску', 'Ready to launch')}
                </span>
              </div>
              <div className="ease-progress-track">
                <div className="ease-progress-fill" />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 12, color: 'var(--color-muted)' }}>
                <span>1-Click Injection</span>
                <span>Stream-Proof: ON</span>
              </div>
            </div>
          </div>
        </Reveal>

        {/* 4. Поддержка */}
        <Reveal className="benefit-card benefit-card-wide" delay={180}>
          <div style={cardHeadStyle}>
            <h3 style={cardTitleStyle}>{t('Поддержка', '24/7 Support')}</h3>
            <p style={cardDescStyle}>
              {t(
                'Круглосуточная помощь 24/7 — ответим за 5–15 минут и поможем быстрее, чем ты напишешь репорт.',
                'Round-the-clock support — we reply in 5–15 minutes and solve any issue fast.'
              )}
            </p>
          </div>
          <div className="benefit-radar-stage" aria-hidden="true">
            <div className="radar-ring radar-ring-1" />
            <div className="radar-ring radar-ring-2" />
            <div className="radar-node radar-node-left">
              <UserPlus size={16} color="#ffffff" />
            </div>
            <div className="radar-node radar-node-right">
              <Headphones size={16} color="#ffffff" />
            </div>
            <div className="radar-core">
              <Sparkles size={24} color="#06080b" />
            </div>
          </div>
        </Reveal>

        {/* 5. Статистика */}
        <Reveal className="benefit-card benefit-card-wide" delay={220}>
          <div style={cardHeadStyle}>
            <h3 style={cardTitleStyle}>{t('Статистика', 'Track Record')}</h3>
            <p style={cardDescStyle}>
              {t(
                '250 000+ продаж и 0,1% возвратов за всё время — реальные цифры, а не обещания.',
                '250,000+ sales and 0.1% all-time refund rate — real numbers, not empty promises.'
              )}
            </p>
          </div>
          <div className="benefit-chart-stage" aria-hidden="true">
            <svg viewBox="0 0 420 180" fill="none" style={{ width: '100%', height: '100%' }}>
              <defs>
                <linearGradient id="chartAreaGrad" x1="210" y1="20" x2="210" y2="180" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#98a6ff" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="#98a6ff" stopOpacity="0" />
                </linearGradient>
                <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path
                d="M 10 175 C 50 105, 85 100, 115 145 C 145 180, 180 42, 225 42 C 265 42, 275 115, 305 95 C 330 80, 345 120, 388 22 L 388 180 L 10 180 Z"
                fill="url(#chartAreaGrad)"
              />
              <path
                className="benefit-chart-line"
                d="M 10 175 C 50 105, 85 100, 115 145 C 145 180, 180 42, 225 42 C 265 42, 275 115, 305 95 C 330 80, 345 120, 388 22"
                stroke="#b7c2ff"
                strokeWidth="5"
                strokeLinecap="round"
                filter="url(#neonGlow)"
              />
              <path
                d="M 368 28 L 388 22 L 392 42"
                stroke="#d6ddff"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#neonGlow)"
              />
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

const cardHeadStyle: React.CSSProperties = {
  position: 'relative',
  zIndex: 3,
};

const cardTitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: 30,
  fontWeight: 800,
  color: '#ffffff',
};

const cardDescStyle: React.CSSProperties = {
  maxWidth: 380,
  marginTop: 10,
  fontSize: 15,
  fontWeight: 600,
  lineHeight: 1.48,
  color: 'var(--color-muted)',
};
