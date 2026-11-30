import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  RotateCcw,
  Users,
  MessageSquareCheck,
  ArrowRight,
  Send,
  MessageSquare,
  PlaySquare,
} from 'lucide-react';
import { MaskText } from '../components/MaskText';
import { Reveal } from '../components/Reveal';
import { CountUp } from '../components/CountUp';
import { GameIcon } from '../components/GameIcon';
import { BenefitsGrid } from '../components/BenefitsGrid';
import { GhostLogo } from '../components/GhostLogo';
import { GAME_CATEGORIES, PRODUCTS, getMinPrice } from '../data/products';
import { PRODUCT_EN } from '../data/translations';
import { assetUrl } from '../utils/assetUrl';
import { useT } from '../utils/i18n';
import './HomePage.css';

interface HomePageProps {
  onOpenSupport: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenSupport }) => {
  const t = useT();
  const [selectedGame, setSelectedGame] = useState<string>('all');
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  const filteredProducts =
    selectedGame === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.gameId === selectedGame);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setMouseOffset({ x: nx * 16, y: ny * 12 });
  };

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const getCharFilter = (variant: string) => {
    switch (variant) {
      case 'stealth':
        return 'hue-rotate(18deg) saturate(1.15) brightness(0.95)';
      case 'cyber':
        return 'hue-rotate(-14deg) contrast(1.08) brightness(1.04)';
      case 'sniper':
        return 'saturate(0.85) contrast(1.12)';
      default:
        return 'none';
    }
  };

  return (
    <main>
      {/* 1. HERO SECTION */}
      <section className="hero-section" onMouseMove={handleHeroMouseMove}>
        <div className="hero-grid-bg" style={{ position: 'absolute', inset: 0, zIndex: 0 }} aria-hidden="true" />
        <div className="hero-side-rays" style={{ position: 'absolute', inset: 0, zIndex: 1 }} aria-hidden="true" />

        {/* Giant Background GHOST CHEATS behind figure */}
        <div className="hero-title-wrap">
          <MaskText as="h1" eager duration={600} delay={50}>
            <span className="hero-giant-row">
              <span>GHOST</span>
              <span>CHEATS</span>
            </span>
          </MaskText>
        </div>

        {/* Cosmic Hooded Phantom Figure (z-index 3, occluding text gap!) */}
        <img
          src={assetUrl('images/hero-ghost.png')}
          alt="Ghost Phantom"
          className="hero-figure"
          style={{
            transform: `translateX(calc(-50% + ${mouseOffset.x}px)) translateY(${mouseOffset.y}px)`,
            transition: 'transform 0.25s ease-out',
          }}
        />

        {/* Bottom Copy & Dual Pill CTAs */}
        <div className="hero-bottom-bar">
          <Reveal eager direction="fade-up" duration={900} delay={250}>
            <p className="hero-lead">
              {t(
                'Мы — призраки игрового мира. Внутриигровой софт, что делает тебя невидимым для античитов и непобедимым в бою. Надевай капюшон — и стань призраком вместе с нами.',
                'We are the ghosts of the gaming world. In-game software that makes you invisible to anti-cheats and unbeatable in battle. Pull up your hood — and become a ghost with us.'
              )}
            </p>
          </Reveal>

          <Reveal eager direction="fade-up" duration={900} delay={350}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <button type="button" onClick={scrollToProducts} className="pill-btn-secondary">
                {t('Продукция', 'Products')}
              </button>
              <button type="button" onClick={onOpenSupport} className="pill-btn-primary">
                {t('Контакты', 'Contacts')}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. НЕМНОГО О НАС */}
      <section className="ghost-container" style={{ marginTop: 120 }}>
        <Reveal>
          <div className="about-heading-row">
            <span className="font-display" style={{ fontSize: 'clamp(44px, 7vw, 108px)' }}>
              {t('НЕМНОГО', 'A LITTLE')}
            </span>
            <div className="about-pill-image">
              <img src={assetUrl('images/about-pill.png')} alt="Ghost" />
            </div>
            <span className="font-display" style={{ fontSize: 'clamp(44px, 7vw, 108px)' }}>
              {t('О НАС', 'ABOUT US')}
            </span>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div style={{ maxWidth: 820, marginTop: 28, display: 'grid', gap: 16, fontSize: 16, lineHeight: 1.65, color: 'rgba(255,255,255,0.86)' }}>
            <p style={{ margin: 0 }}>
              {t(
                'Ghost Cheats — больше, чем просто софт. Это годы опыта, тысячи игроков по всему миру и одержимость деталями.',
                'Ghost Cheats is more than just software. It is years of experience, thousands of players worldwide, and an obsession with detail.'
              )}
            </p>
            <p style={{ margin: 0, color: 'var(--color-muted)' }}>
              {t(
                'Безопасность у нас на первом месте: собственная защита и обфускация, а обновления выходят под каждый патч античитов — ты всегда на шаг впереди банов. И при этом ничего сложного: скачал, запустил и сразу в игре.',
                'Security comes first: custom protection and obfuscation, with updates released for every anti-cheat patch — keeping you one step ahead of bans. And zero hassle: download, launch, and jump straight into the game.'
              )}
            </p>
            <p style={{ margin: 0, color: 'var(--color-muted)' }}>
              {t(
                'Мы вкладываемся в каждую деталь — от чистого, продуманного интерфейса до круглосуточной поддержки, которая всегда поможет. Вместе с GHOST ты получаешь не просто чит, а уверенность в каждом запуске.',
                'We invest in every detail — from a clean, thoughtful UI to 24/7 support that is always ready to help. With GHOST, you get more than a cheat — you get confidence in every launch.'
              )}
            </p>
          </div>
        </Reveal>

        {/* 4 KPI Stats */}
        <div className="kpi-grid">
          <Reveal className="kpi-cell" delay={80}>
            <div className="font-display-gradient" style={{ fontSize: 'clamp(48px, 6vw, 84px)' }}>
              <CountUp end={250000} suffix="+" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, color: 'var(--color-muted)', fontSize: 15 }}>
              <ShoppingBag size={18} color="#98a6ff" />
              <span>{t('Количество продаж', 'Total sales')}</span>
            </div>
          </Reveal>

          <Reveal className="kpi-cell" delay={140}>
            <div className="font-display-gradient" style={{ fontSize: 'clamp(48px, 6vw, 84px)' }}>
              <CountUp end={0.1} decimals={1} suffix="%" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, color: 'var(--color-muted)', fontSize: 15 }}>
              <RotateCcw size={18} color="#98a6ff" />
              <span>{t('Возвратов за всё время', 'All-time refund rate')}</span>
            </div>
          </Reveal>

          <Reveal className="kpi-cell" delay={180}>
            <div className="font-display-gradient" style={{ fontSize: 'clamp(48px, 6vw, 84px)' }}>
              <CountUp end={75000} suffix="+" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, color: 'var(--color-muted)', fontSize: 15 }}>
              <Users size={18} color="#98a6ff" />
              <span>{t('Посетителей', 'Monthly visitors')}</span>
            </div>
          </Reveal>

          <Reveal className="kpi-cell" delay={240}>
            <div className="font-display-gradient" style={{ fontSize: 'clamp(48px, 6vw, 84px)' }}>
              <CountUp end={15000} suffix="+" />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, color: 'var(--color-muted)', fontSize: 15 }}>
              <MessageSquareCheck size={18} color="#98a6ff" />
              <span>{t('Решённых вопросов', 'Resolved tickets')}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. НАШИ ПРОДУКТЫ */}
      <section id="products" className="ghost-container" style={{ marginTop: 140 }}>
        <div style={{ textAlign: 'center', maxWidth: 700, margin: '0 auto' }}>
          <MaskText as="h2" className="font-display" duration={700}>
            <span style={{ fontSize: 'clamp(44px, 7vw, 112px)', lineHeight: 0.92 }}>
              {t('НАШИ ПРОДУКТЫ', 'OUR PRODUCTS')}
            </span>
          </MaskText>
          <Reveal delay={120}>
            <p style={{ color: 'var(--color-muted)', fontSize: 16, marginTop: 14 }}>
              {t(
                'Наш арсенал для популярных игр — выбирай чит и доминируй незаметно для остальных.',
                'Our arsenal for popular games — pick a cheat and dominate, unseen by the rest.'
              )}
            </p>
          </Reveal>
        </div>

        {/* Capsule Tablist */}
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 34 }}>
          <div className="game-tablist" role="tablist" aria-label={t('Фильтр по играм', 'Filter by game')}>
            <button
              type="button"
              role="tab"
              aria-selected={selectedGame === 'all'}
              data-active={selectedGame === 'all'}
              className="game-tab-btn"
              onClick={() => setSelectedGame('all')}
              style={{ paddingInline: 18, fontSize: 14, fontWeight: 700 }}
            >
              {t('Все продукты', 'All products')}
            </button>
            {GAME_CATEGORIES.map((game) => (
              <button
                key={game.id}
                type="button"
                role="tab"
                title={game.name}
                aria-label={game.name}
                aria-selected={selectedGame === game.id}
                data-active={selectedGame === game.id}
                className="game-tab-btn"
                onClick={() => setSelectedGame(game.id)}
              >
                <GameIcon gameId={game.id} size={20} />
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Product Cards */}
        <div className="products-grid">
          {filteredProducts.map((product, idx) => (
            <Reveal key={product.slug} delay={(idx % 2) * 80}>
              <Link to={`/${product.slug}`} className="product-card">
                {/* Top Game Badge */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    color: '#d8defe',
                    fontSize: 14,
                    fontWeight: 700,
                    position: 'relative',
                    zIndex: 3,
                  }}
                >
                  <GameIcon gameId={product.gameId} size={18} />
                  <span>{product.gameName}</span>
                </div>

                {/* Center Art + Ghost Emblem Watermark */}
                <div className="product-card-art">
                  <div
                    style={{
                      position: 'absolute',
                      opacity: 0.08,
                      transform: 'scale(4.6)',
                      pointerEvents: 'none',
                    }}
                  >
                    <GhostLogo size={64} />
                  </div>
                  <img
                    src={assetUrl('images/char-tactical.png')}
                    alt={product.title}
                    style={{ filter: getCharFilter(product.characterVariant) }}
                  />
                </div>

                {/* Bottom Metadata */}
                <div style={{ position: 'relative', zIndex: 3 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 8,
                        fontSize: 13,
                        fontWeight: 700,
                        color: product.status === 'undetected' ? 'var(--color-success)' : 'var(--color-warning)',
                      }}
                    >
                      <span
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: '50%',
                          background: 'currentColor',
                          boxShadow: '0 0 10px currentColor',
                        }}
                      />
                      <span>{t(product.statusLabel, PRODUCT_EN[product.slug]?.statusLabel || product.statusLabel)}</span>
                    </div>

                    <span style={{ fontSize: 13, color: '#aeb8ff', fontWeight: 700 }}>
                      {t('от', 'from')} {getMinPrice(product)} ₽
                    </span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
                    <div>
                      <h3 className="font-display" style={{ fontSize: 'clamp(30px, 3vw, 42px)', margin: 0 }}>
                        {product.title}
                      </h3>
                      <p
                        style={{
                          margin: '8px 0 0',
                          fontSize: 14,
                          color: 'var(--color-muted)',
                          lineHeight: 1.48,
                          maxWidth: 420,
                        }}
                      >
                        {t(product.shortDesc, PRODUCT_EN[product.slug]?.shortDesc || product.shortDesc)}
                      </p>
                    </div>

                    <span className="pill-btn-primary product-card-cta" style={{ padding: '10px 18px', fontSize: 13, flexShrink: 0 }}>
                      {t('Перейти на товар', 'View product')} <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. ПРЕИМУЩЕСТВА */}
      <BenefitsGrid />

      {/* 5. НАШИ СОЦ-СЕТИ */}
      <section id="socials" className="ghost-container" style={{ marginTop: 140 }}>
        <div style={{ maxWidth: 680 }}>
          <MaskText as="h2" className="font-display" duration={700}>
            <span style={{ fontSize: 'clamp(44px, 6.5vw, 96px)', lineHeight: 0.92 }}>
              {t('НАШИ СОЦ-СЕТИ', 'OUR SOCIALS')}
            </span>
          </MaskText>
          <Reveal delay={120}>
            <p style={{ color: 'var(--color-muted)', fontSize: 16, lineHeight: 1.55, marginTop: 14 }}>
              {t(
                'Подписывайся на наши соцсети — там всегда что-то происходит. Мы постоянно запускаем розыгрыши, раздаём бонусы и устраиваем конкурсы с ценными призами. Залетай первым и забери свой чит бесплатно.',
                'Follow our socials — there is always something going on. We constantly run giveaways, hand out bonuses, and host contests with valuable prizes. Jump in first and grab your cheat for free.'
              )}
            </p>
          </Reveal>
        </div>

        <div className="socials-grid">
          <a href="https://t.me/GhostsHere" target="_blank" rel="noreferrer" className="social-card-3d">
            <span
              className="font-display"
              style={{ fontSize: 38, color: 'rgba(152, 166, 255, 0.35)', letterSpacing: '0.04em', marginBottom: -14 }}
            >
              TELEGRAM
            </span>
            <div className="social-metallic-slab">
              <Send size={56} color="#98a6ff" />
            </div>
            <span style={{ marginTop: 14, fontSize: 13, color: 'var(--color-muted)' }}>
              {t('@GhostsHere · −5% к покупке', '@GhostsHere · −5% on first order')}
            </span>
          </a>

          <Link to="/giveaway" className="social-card-3d">
            <span
              className="font-display"
              style={{ fontSize: 38, color: 'rgba(152, 166, 255, 0.35)', letterSpacing: '0.04em', marginBottom: -14 }}
            >
              DISCORD
            </span>
            <div className="social-metallic-slab">
              <MessageSquare size={56} color="#98a6ff" />
            </div>
            <span style={{ marginTop: 14, fontSize: 13, color: 'var(--color-muted)' }}>
              {t('Комьюнити, статусы и розыгрыши', 'Community, live statuses & giveaways')}
            </span>
          </Link>

          <Link to="/media-partnership" className="social-card-3d">
            <span
              className="font-display"
              style={{ fontSize: 38, color: 'rgba(152, 166, 255, 0.35)', letterSpacing: '0.04em', marginBottom: -14 }}
            >
              YOUTUBE
            </span>
            <div className="social-metallic-slab">
              <PlaySquare size={56} color="#98a6ff" />
            </div>
            <span style={{ marginTop: 14, fontSize: 13, color: 'var(--color-muted)' }}>
              {t('Шоукейсы и медиа-партнёрство', 'Showcases & media partnership')}
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};
