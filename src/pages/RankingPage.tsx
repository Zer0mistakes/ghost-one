import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Crown } from 'lucide-react';
import { RANKS } from '../data/loyalty';
import { RANK_EN } from '../data/translations';
import { useStore } from '../context/StoreContext';
import { MaskText } from '../components/MaskText';
import { Reveal } from '../components/Reveal';
import { useT } from '../utils/i18n';

export const RankingPage: React.FC = () => {
  const { user, lifetimeSpent, currentRank, nextRank, rankProgress } = useStore();
  const t = useT();

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="ghost-container">
        <div style={{ fontSize: 13, color: 'var(--color-muted)', display: 'flex', gap: 10 }}>
          <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
          <span>→</span>
          <span>{t('Ранги', 'Ranks')}</span>
        </div>

        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 12, color: 'var(--color-accent)', fontWeight: 700, letterSpacing: '0.1em' }}>
            {t('GHOST · РАНГИ', 'GHOST · RANKS')}
          </div>
          <MaskText as="h1" eager>
            <span className="font-display" style={{ fontSize: 'clamp(44px, 6.5vw, 84px)', display: 'block', marginTop: 6 }}>
              {t('СИСТЕМА РАНГОВ', 'RANKING SYSTEM')}
            </span>
          </MaskText>
          <p style={{ color: 'var(--color-muted)', fontSize: 16, marginTop: 10 }}>
            {t(
              'Каждый потраченный рубль навсегда снижает твою цену. Без подписок, таймеров и мелкого шрифта.',
              'Every ruble spent permanently lowers your price. No subscriptions, timers, or fine print.'
            )}
          </p>
        </div>

        <Reveal eager delay={120}>
          <div className="ghost-card" style={{ padding: '26px 30px', marginTop: 28 }}>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'rgba(255,255,255,0.88)' }}>
              {t(
                'У Ghost не бывает денег, потраченных впустую. Каждая покупка копится в твой личный ранг — а чем выше ранг, тем дешевле тебе обходится всё остальное. Навсегда и на автомате: без подписок, без обнуления в конце месяца, без «собери и потеряй». Ты покупаешь читы как обычно — система сама делает их для тебя дешевле с каждым разом.',
                'At Ghost, no money is ever wasted. Every purchase accumulates into your personal rank — and the higher your rank, the cheaper everything becomes. Forever and automatic: no subscriptions, no monthly resets.'
              )}
            </p>
          </div>
        </Reveal>

        {/* Live User Rank Progress Banner */}
        <Reveal delay={160}>
          <div
            className="ghost-card"
            style={{
              padding: 26,
              marginTop: 24,
              borderColor: 'rgba(152, 166, 255, 0.36)',
              background: 'radial-gradient(ellipse 80% 100% at 90% 50%, rgba(152,166,255,0.16), #090b12 70%)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
              <div>
                <div style={{ fontSize: 12, color: 'var(--color-muted)', textTransform: 'uppercase' }}>
                  {user ? `Ваш текущий статус (${user.nickname})` : 'Отслеживание прогресса'}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
                  <Crown size={22} color="#98a6ff" />
                  <span className="font-display" style={{ fontSize: 32 }}>
                    {user ? `${currentRank.name} · −${currentRank.discountPercent}%` : 'Войдите, чтобы копить ранг'}
                  </span>
                </div>
              </div>
              {user ? (
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 13, color: 'var(--color-muted)' }}>
                    Потрачено за всё время: <strong style={{ color: '#fff' }}>{lifetimeSpent.toLocaleString('ru-RU')} ₽</strong>
                  </div>
                  {nextRank && (
                    <div style={{ fontSize: 13, color: '#98a6ff', marginTop: 4 }}>
                      До «{nextRank.name}»: {(nextRank.thresholdRub - lifetimeSpent).toLocaleString('ru-RU')} ₽
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/auth/login" className="pill-btn-primary" style={{ padding: '10px 22px', fontSize: 14 }}>
                  Авторизация
                </Link>
              )}
            </div>

            {user && (
              <div
                style={{
                  marginTop: 16,
                  height: 8,
                  borderRadius: 100,
                  background: 'rgba(255,255,255,0.08)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${rankProgress}%`,
                    background: 'linear-gradient(90deg, #7b9aff, #c9d2ff)',
                    transition: 'width 0.5s ease',
                  }}
                />
              </div>
            )}
          </div>
        </Reveal>

        {/* 5 Ranks Section */}
        <section style={{ marginTop: 72 }}>
          <div style={{ fontSize: 12, color: 'var(--color-accent)', fontWeight: 700, letterSpacing: '0.08em' }}>
            {t('5 РАНГОВ · ПУТЬ НАВЕРХ', '5 RANKS · PATH TO THE TOP')}
          </div>
          <h2 className="font-display" style={{ fontSize: 'clamp(36px, 4.5vw, 56px)', margin: '8px 0 10px' }}>
            {t('ОТ ПРИЗРАКА ДО ВЛАДЫКИ', 'FROM GHOST TO OVERLORD')}
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: 15, maxWidth: 660 }}>
            {t(
              'Ранг держится на одной цифре — сколько ты потратил у нас за всё время. Она не сгорает, не откатывается и включается в каждую твою следующую покупку.',
              'Your rank is based on one number — your total lifetime spend. It never expires, never rolls back, and applies to every future order.'
            )}
          </p>

          <div style={{ display: 'grid', gap: 18, marginTop: 32 }}>
            {RANKS.map((rank, idx) => {
              const isCurrent = user && currentRank.id === rank.id;
              const en = RANK_EN[rank.id];
              return (
                <Reveal key={rank.id} delay={idx * 60}>
                  <div
                    className="ghost-card"
                    style={{
                      padding: 28,
                      borderColor: isCurrent ? 'rgba(143, 255, 182, 0.45)' : 'rgba(152, 166, 255, 0.16)',
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                      gap: 24,
                      alignItems: 'center',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 12, color: '#98a6ff', fontWeight: 700 }}>
                          {t(rank.level, en?.level || rank.level)}
                        </span>
                        {isCurrent && (
                          <span
                            style={{
                              padding: '2px 10px',
                              borderRadius: 100,
                              fontSize: 11,
                              fontWeight: 700,
                              background: 'rgba(143, 255, 182, 0.16)',
                              color: 'var(--color-success)',
                            }}
                          >
                            {t('Ваш ранг', 'Your rank')}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display" style={{ fontSize: 38, margin: '6px 0 0' }}>
                        {t(rank.name, en?.name || rank.name)}
                      </h3>
                    </div>

                    <div style={{ display: 'flex', gap: 28 }}>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>{t('Порог', 'Threshold')}</div>
                        <div className="font-display" style={{ fontSize: 28 }}>
                          {rank.thresholdRub.toLocaleString('ru-RU')} ₽
                        </div>
                      </div>
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>{t('Скидка', 'Discount')}</div>
                        <div className="font-display-gradient" style={{ fontSize: 28 }}>
                          {rank.discountPercent}%
                        </div>
                      </div>
                    </div>

                    <div>
                      <p style={{ margin: 0, fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.5 }}>
                        {t(rank.summary, en?.summary || rank.summary)}
                      </p>
                      <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0 0', display: 'grid', gap: 6 }}>
                        {t(rank.perks, en?.perks || rank.perks).map((perk) => (
                          <li key={perk} style={{ fontSize: 13, color: '#d8e0ff', display: 'flex', gap: 8 }}>
                            <Check size={15} color="#8fffb6" style={{ flexShrink: 0, marginTop: 2 }} />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <p style={{ marginTop: 28, fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.6, maxWidth: 820 }}>
            Никаких «бонусных дней к подписке» и бесплатных HWID-ресетов — это либо наша работа, либо минус из нашего кармана. Мы даём то, что реально в цене: цену ниже, доступ раньше и голос в комьюнити.
          </p>
        </section>
      </div>
    </main>
  );
};
