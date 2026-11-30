import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { PARTNER_PERKS, PARTNER_PLATFORMS, PARTNER_TIERS } from '../data/loyalty';
import { useStore } from '../context/StoreContext';
import { MaskText } from '../components/MaskText';
import { Reveal } from '../components/Reveal';
import { useT } from '../utils/i18n';

export const MediaPartnershipPage: React.FC = () => {
  const { partner, applyPartner } = useStore();
  const t = useT();
  const navigate = useNavigate();

  const [platform, setPlatform] = useState(PARTNER_PLATFORMS[0]);
  const [channelUrl, setChannelUrl] = useState('');
  const [customCode, setCustomCode] = useState('GHOST10');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    applyPartner(platform, channelUrl, customCode);
    navigate('/profile/partner');
  };

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="ghost-container">
        <div style={{ fontSize: 13, color: 'var(--color-muted)', display: 'flex', gap: 10 }}>
          <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
          <span>→</span>
          <span>{t('Партнёрство', 'Partnership')}</span>
        </div>

        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 12, color: 'var(--color-accent)', fontWeight: 700, letterSpacing: '0.1em' }}>
            {t('GHOST · ПАРТНЁРСТВО', 'GHOST · PARTNERSHIP')}
          </div>
          <MaskText as="h1" eager>
            <span className="font-display" style={{ fontSize: 'clamp(42px, 6.2vw, 84px)', display: 'block', marginTop: 6 }}>
              {t('МЕДИА-ПАРТНЁРСТВО', 'MEDIA PARTNERSHIP')}
            </span>
          </MaskText>
          <p style={{ color: 'var(--color-muted)', fontSize: 16, marginTop: 10 }}>
            {t(
              'Приводишь аудиторию — берёшь до 40 % с каждой покупки. Автоматически и прозрачно.',
              'Bring your audience — earn up to 40% commission on every order. Automatic and transparent.'
            )}
          </p>
        </div>

        <Reveal eager delay={100}>
          <div className="ghost-card" style={{ padding: '26px 30px', marginTop: 26 }}>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: 'rgba(255,255,255,0.88)' }}>
              Арендуем твоё внимание — возвращаем деньгами. Зритель переходит по твоей ссылке — и мы это запоминаем: покупка засчитается тебе, даже если он купит позже, без промокода или как гость. Скидка 10 % — по твоему промокоду; а тем, кто регистрируется по ссылке, она применится к первой покупке сама. Тебе — от 20 до 40 % с каждого его заказа. Чем больше приводишь и чем активнее покупают — тем выше твой уровень и процент. Считается само, видно в дашборде, выводится в долларах или рублях.
            </p>
          </div>
        </Reveal>

        {/* 3 Levels */}
        <section style={{ marginTop: 64 }}>
          <div style={{ fontSize: 12, color: 'var(--color-accent)', fontWeight: 700 }}>3 УРОВНЯ</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(34px, 4.5vw, 52px)', margin: '6px 0 8px' }}>
            ЧЕМ БОЛЬШЕ ПРИВОДИШЬ — ТЕМ ВЫШЕ ПРОЦЕНТ
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: 15 }}>
            Уровень растёт сам — по числу приведённых и их обороту. Пороги пожизненные, вниз не падаешь. А зритель берёт со скидкой −10 % по твоему промокоду.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 18, marginTop: 28 }}>
            {PARTNER_TIERS.map((tier, idx) => (
              <Reveal key={tier.name} delay={idx * 70}>
                <div className="ghost-card" style={{ padding: 28, height: '100%' }}>
                  <div style={{ fontSize: 12, color: '#98a6ff', fontWeight: 700 }}>{tier.level}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 10 }}>
                    <span className="font-display-gradient" style={{ fontSize: 52 }}>{tier.commission} %</span>
                    <span style={{ fontSize: 13, color: 'var(--color-muted)' }}>комиссия</span>
                  </div>
                  <h3 className="font-display" style={{ fontSize: 32, margin: '6px 0 10px' }}>
                    {tier.name}
                  </h3>
                  <p style={{ margin: 0, fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.55 }}>
                    {tier.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 01 Кому подходит */}
        <section style={{ marginTop: 72 }}>
          <div style={{ fontSize: 13, color: '#98a6ff', fontWeight: 800 }}>01</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 48px)', margin: '6px 0 10px' }}>
            КОМУ ПОДХОДИТ
          </h2>
          <p style={{ color: 'var(--color-muted)', fontSize: 15, maxWidth: 680 }}>
            Главное — реальная живая аудитория, которой интересна игровая тема. Откуда она пришла — вторично. Мы работаем с разными платформами:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
            {PARTNER_PLATFORMS.map((pl) => (
              <span
                key={pl}
                style={{
                  padding: '8px 16px',
                  borderRadius: 100,
                  background: 'rgba(152, 166, 255, 0.1)',
                  border: '1px solid rgba(152, 166, 255, 0.24)',
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {pl}
              </span>
            ))}
          </div>
          <div style={{ marginTop: 18, display: 'grid', gap: 8, fontSize: 14, color: 'var(--color-muted)' }}>
            <span><CheckCircle2 size={15} color="#8fffb6" style={{ verticalAlign: 'middle', marginRight: 8 }} />Подойдёт, если у тебя от ~500 реальных подписчиков в любой из перечисленных платформ</span>
            <span><CheckCircle2 size={15} color="#8fffb6" style={{ verticalAlign: 'middle', marginRight: 8 }} />Можно совмещать несколько каналов — статистика объединяется</span>
            <span><CheckCircle2 size={15} color="#8fffb6" style={{ verticalAlign: 'middle', marginRight: 8 }} />Если тематика не про игры — всё равно напиши, разберёмся индивидуально</span>
          </div>
        </section>

        {/* 02 Что ты получаешь */}
        <section style={{ marginTop: 72 }}>
          <div style={{ fontSize: 13, color: '#98a6ff', fontWeight: 800 }}>02</div>
          <h2 className="font-display" style={{ fontSize: 'clamp(32px, 4vw, 48px)', margin: '6px 0 24px' }}>
            ЧТО ТЫ ПОЛУЧАЕШЬ
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 18 }}>
            {PARTNER_PERKS.map((perk) => (
              <div key={perk.num} className="ghost-card" style={{ padding: 26 }}>
                <div style={{ fontSize: 13, color: '#98a6ff', fontWeight: 800 }}>{perk.num}</div>
                <h3 style={{ fontSize: 18, fontWeight: 800, margin: '8px 0 8px' }}>{perk.title}</h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.55 }}>
                  {perk.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Application Form */}
        <section style={{ marginTop: 72, maxWidth: 680, marginInline: 'auto' }}>
          <div className="ghost-card" style={{ padding: 32 }}>
            <h2 className="font-display" style={{ fontSize: 36, margin: '0 0 8px' }}>
              ПОДАВАЙТЕ ЗАЯВКУ УЖЕ СЕЙЧАС
            </h2>
            {partner.approved ? (
              <div style={{ marginTop: 14 }}>
                <p style={{ color: 'var(--color-success)', fontSize: 15 }}>
                  ✓ Ваша заявка одобрена! Личный промокод: <strong>{partner.promoCode}</strong>
                </p>
                <Link to="/profile/partner" className="pill-btn-primary" style={{ marginTop: 12 }}>
                  Перейти в партнёрский дашборд <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14, marginTop: 18 }}>
                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  style={fieldStyle}
                >
                  {PARTNER_PLATFORMS.map((pl) => (
                    <option key={pl}>{pl}</option>
                  ))}
                </select>
                <input
                  required
                  value={channelUrl}
                  onChange={(e) => setChannelUrl(e.target.value)}
                  placeholder="Ссылка на ваш канал / сервер / профиль"
                  style={fieldStyle}
                />
                <input
                  required
                  value={customCode}
                  onChange={(e) => setCustomCode(e.target.value)}
                  placeholder="Желаемый промокод (−10% зрителям)"
                  style={{ ...fieldStyle, textTransform: 'uppercase' }}
                />
                <button type="submit" className="pill-btn-primary" style={{ padding: '14px 24px' }}>
                  Отправить заявку и открыть дашборд
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

const fieldStyle: React.CSSProperties = {
  width: '100%',
  padding: '13px 16px',
  borderRadius: 12,
  background: '#0d111b',
  border: '1px solid rgba(152, 166, 255, 0.24)',
  fontSize: 14,
  outline: 'none',
};
