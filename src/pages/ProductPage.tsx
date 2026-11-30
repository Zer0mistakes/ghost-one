import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Play,
  Pause,
  Gift,
  Check,
  Copy,
  X,
  Star,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { getProductBySlug } from '../data/products';
import { PROMO_CODES } from '../data/loyalty';
import { PRODUCT_EN, PLAN_LABEL_EN } from '../data/translations';
import { useStore, type OrderRecord } from '../context/StoreContext';
import { Reveal } from '../components/Reveal';
import { MaskText } from '../components/MaskText';
import { assetUrl } from '../utils/assetUrl';
import { useT } from '../utils/i18n';

const SLIDE_LABELS = [
  { title: 'Aimbot & Silent Target Lock', tag: 'STREAM-PROOF ESP' },
  { title: 'Skeleton & Box ESP + Smart Loot', tag: '0ms LATENCY OVERLAY' },
  { title: '2D Tactical Minimap Radar', tag: 'KERNEL HYPERVISOR' },
];

export const ProductPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || '') || getProductBySlug('ghost-rob-run')!;

  const {
    user,
    currentRank,
    balance,
    activeDiscountPromo,
    activatePromo,
    purchaseProduct,
  } = useStore();
  const t = useT();
  const pEn = PRODUCT_EN[product.slug];

  const [slideIdx, setSlideIdx] = useState(0);
  const [playingPreview, setPlayingPreview] = useState(false);

  const [selectedPlanId, setSelectedPlanId] = useState<'1d' | '7d' | '30d'>('7d');
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState(user?.email || '');
  const [promoInput, setPromoInput] = useState('');
  const [useBalance, setUseBalance] = useState(false);
  const [deliveredOrder, setDeliveredOrder] = useState<OrderRecord | null>(null);

  const [aboutTab, setAboutTab] = useState<'features' | 'system'>('features');
  const [openFeatureId, setOpenFeatureId] = useState<string>(product.features[0]?.id || 'aimbot');
  const [reviewIdx, setReviewIdx] = useState(0);

  const [firstBuyModalOpen, setFirstBuyModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpenFeatureId(product.features[0]?.id || 'aimbot');
    setSelectedPlanId('7d');
    setQuantity(1);
  }, [product.slug, product.features]);

  useEffect(() => {
    if (!user && !sessionStorage.getItem('ghost_first_buy_seen')) {
      const t = setTimeout(() => {
        setFirstBuyModalOpen(true);
        sessionStorage.setItem('ghost_first_buy_seen', '1');
      }, 950);
      return () => clearTimeout(t);
    }
  }, [user]);

  const activePlan = product.plans.find((p) => p.id === selectedPlanId) || product.plans[1];
  const baseTotal = activePlan.priceRub * quantity;
  const rankPct = user ? currentRank.discountPercent : 0;
  const promoPct = activeDiscountPromo?.kind === 'discount' ? activeDiscountPromo.value : 0;

  const afterRank = Math.round(baseTotal * (1 - rankPct / 100));
  const afterPromo = Math.round(afterRank * (1 - promoPct / 100));
  const balanceDeduction = useBalance && user ? Math.min(balance, afterPromo) : 0;
  const finalTotal = Math.max(0, afterPromo - balanceDeduction);

  const handleApplyPromo = () => {
    const res = activatePromo(promoInput);
    if (!res.ok) {
      toast.error(res.message);
    } else {
      setPromoInput('');
    }
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() && !user) {
      toast.error('Укажите Email для получения лицензионного ключа');
      return;
    }
    const order = purchaseProduct({
      productSlug: product.slug,
      productTitle: product.title,
      planLabel: activePlan.label,
      days: activePlan.days,
      quantity,
      baseTotalRub: baseTotal,
      useBalance,
    });
    setDeliveredOrder(order);
  };

  const copyText = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success('Ключ скопирован в буфер обмена');
  };

  return (
    <main style={{ paddingTop: 96, paddingBottom: 40 }}>
      <div className="ghost-container">
        {/* Hero Box */}
        <section
          className="ghost-card"
          style={{
            padding: 'clamp(28px, 4vw, 48px)',
            background:
              'radial-gradient(ellipse 70% 80% at 85% 30%, rgba(124, 140, 255, 0.14) 0%, #090b12 65%)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: 'var(--color-muted)' }}>
            <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
            <span>→</span>
            <span>{product.title}</span>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 20,
              fontSize: 14,
              fontWeight: 700,
              color: product.status === 'undetected' ? 'var(--color-success)' : 'var(--color-warning)',
            }}
          >
            <span style={{ color: 'var(--color-muted)', fontWeight: 600 }}>{t('Статус продукта:', 'Product status:')}</span>
            <span>★ {t(product.statusLabel, pEn?.statusLabel || product.statusLabel)}</span>
          </div>

          <MaskText as="h1" eager duration={650}>
            <span className="font-display-gradient" style={{ fontSize: 'clamp(44px, 6vw, 76px)', display: 'block', marginTop: 10 }}>
              {product.title}
            </span>
          </MaskText>

          <p style={{ maxWidth: 640, fontSize: 16, lineHeight: 1.55, color: 'var(--color-muted)', marginTop: 14 }}>
            {t(product.fullDesc, pEn?.fullDesc || product.fullDesc)}
          </p>

          <div style={{ marginTop: 26, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="pill-btn-primary"
              onClick={() => document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t('Выбрать план', 'Choose plan')}
            </button>
            <Link to="/instructions" className="pill-btn-ghost">
              {t('Инструкция запуска', 'Setup guide')}
            </Link>
          </div>
        </section>

        {/* Media Carousel */}
        <section style={{ marginTop: 56 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr minmax(0, 760px) 1fr',
              alignItems: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                height: 260,
                borderRadius: 20,
                background: 'rgba(18, 22, 34, 0.6)',
                border: '1px solid rgba(152, 166, 255, 0.12)',
                filter: 'blur(3px)',
                opacity: 0.45,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img src={assetUrl('images/char-tactical.png')} alt="" style={{ height: '100%', objectFit: 'cover' }} />
            </div>

            <div
              className="ghost-card"
              style={{
                position: 'relative',
                height: 'clamp(280px, 42vw, 430px)',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background:
                  'radial-gradient(circle at 50% 45%, rgba(124, 140, 255, 0.25) 0%, #07090f 75%)',
              }}
            >
              <img
                src={assetUrl('images/char-tactical.png')}
                alt={SLIDE_LABELS[slideIdx].title}
                style={{
                  height: '92%',
                  objectFit: 'contain',
                  opacity: playingPreview ? 0.95 : 0.72,
                  transition: 'opacity 0.3s ease, transform 0.5s ease',
                  transform: playingPreview ? 'scale(1.04)' : 'scale(1)',
                }}
              />

              {/* Simulated ESP Overlay when Playing */}
              {playingPreview && (
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none',
                    border: '2px solid rgba(143, 255, 182, 0.35)',
                    borderRadius: 24,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '18%',
                      left: '26%',
                      width: '18%',
                      height: '58%',
                      border: '1.5px solid #8fffb6',
                      boxShadow: '0 0 12px rgba(143, 255, 182, 0.4)',
                    }}
                  >
                    <span style={{ position: 'absolute', top: -20, left: 0, fontSize: 11, color: '#8fffb6', fontWeight: 700 }}>
                      PLAYER · 42m · 100HP
                    </span>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      top: '20%',
                      right: '24%',
                      width: '18%',
                      height: '56%',
                      border: '1.5px solid #98a6ff',
                      boxShadow: '0 0 12px rgba(152, 166, 255, 0.4)',
                    }}
                  >
                    <span style={{ position: 'absolute', top: -20, left: 0, fontSize: 11, color: '#98a6ff', fontWeight: 700 }}>
                      TARGET LOCK · FOV 6°
                    </span>
                  </div>
                </div>
              )}

              <div
                style={{
                  position: 'absolute',
                  top: 18,
                  left: 20,
                  padding: '5px 12px',
                  borderRadius: 100,
                  background: 'rgba(6, 8, 11, 0.75)',
                  border: '1px solid rgba(152, 166, 255, 0.28)',
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#c4ceff',
                }}
              >
                {SLIDE_LABELS[slideIdx].tag}
              </div>

              <button
                type="button"
                onClick={() => setPlayingPreview((v) => !v)}
                style={{
                  position: 'absolute',
                  width: 66,
                  height: 66,
                  borderRadius: '50%',
                  background: 'rgba(152, 166, 255, 0.25)',
                  border: '1px solid rgba(195, 206, 255, 0.5)',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 30px rgba(152, 166, 255, 0.35)',
                }}
                aria-label="Переключить предпросмотр"
              >
                {playingPreview ? <Pause size={24} /> : <Play size={24} style={{ marginLeft: 3 }} />}
              </button>

              <div
                style={{
                  position: 'absolute',
                  bottom: 16,
                  left: 20,
                  right: 20,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 700 }}>{SLIDE_LABELS[slideIdx].title}</span>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i - 1 + SLIDE_LABELS.length) % SLIDE_LABELS.length)}
                    style={carouselNavBtnStyle}
                    aria-label="Предыдущий слайд"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % SLIDE_LABELS.length)}
                    style={carouselNavBtnStyle}
                    aria-label="Следующий слайд"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            <div
              style={{
                height: 260,
                borderRadius: 20,
                background: 'rgba(18, 22, 34, 0.6)',
                border: '1px solid rgba(152, 166, 255, 0.12)',
                filter: 'blur(3px)',
                opacity: 0.45,
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img src={assetUrl('images/about-pill.png')} alt="" style={{ height: '100%', objectFit: 'cover' }} />
            </div>
          </div>
        </section>

        {/* Pricing Plans & Checkout */}
        <section id="plans" style={{ marginTop: 96, maxWidth: 820, marginInline: 'auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <MaskText as="h2" className="font-display">
              <span style={{ fontSize: 'clamp(40px, 5vw, 68px)' }}>{t('ВЫБРАТЬ ПЛАН', 'CHOOSE A PLAN')}</span>
            </MaskText>
            <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 10 }}>
              {t(
                'Выбери срок — активация мгновенная, обновления и поддержка 24/7 уже включены.',
                'Pick your duration — instant key delivery, updates and 24/7 support included.'
              )}
            </p>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            {product.plans.map((plan) => {
              const isSelected = plan.id === selectedPlanId;
              const planEn = PLAN_LABEL_EN[plan.id];
              return (
                <div
                  key={plan.id}
                  className="ghost-card"
                  style={{
                    padding: 26,
                    borderColor: isSelected ? 'rgba(152, 166, 255, 0.5)' : 'rgba(152, 166, 255, 0.15)',
                    boxShadow: isSelected ? '0 16px 40px rgba(124, 140, 255, 0.16)' : undefined,
                    transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 16,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--color-muted)', textTransform: 'uppercase' }}>
                        {t('Обычный план', 'Standard plan')}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 4 }}>
                        <span className="font-display" style={{ fontSize: 36 }}>
                          {plan.priceRub.toLocaleString('ru-RU')} ₽
                        </span>
                        <span style={{ fontSize: 16, fontWeight: 700, color: '#c4ceff' }}>
                          {t(plan.label, planEn?.label || plan.label)}
                        </span>
                      </div>
                    </div>

                    {!isSelected && (
                      <button
                        type="button"
                        className="pill-btn-secondary"
                        style={{ padding: '10px 22px', fontSize: 14 }}
                        onClick={() => setSelectedPlanId(plan.id)}
                      >
                        {t('Выбрать план', 'Select plan')}
                      </button>
                    )}
                  </div>

                  <p style={{ color: 'var(--color-muted)', fontSize: 14, lineHeight: 1.5, marginTop: 12 }}>
                    {t(plan.description, planEn?.desc || plan.description)}
                  </p>

                  {isSelected && (
                    <form
                      onSubmit={handleCheckout}
                      style={{
                        marginTop: 22,
                        paddingTop: 22,
                        borderTop: '1px solid rgba(152, 166, 255, 0.16)',
                        display: 'grid',
                        gap: 16,
                      }}
                    >
                      {/* Quantity + Total */}
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                          <span style={{ fontSize: 14, color: 'var(--color-muted)' }}>Количество</span>
                          <div
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 14,
                              padding: '6px 14px',
                              borderRadius: 100,
                              background: 'rgba(255,255,255,0.04)',
                              border: '1px solid rgba(152,166,255,0.2)',
                            }}
                          >
                            <button
                              type="button"
                              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                              style={{ fontSize: 18, width: 22 }}
                            >
                              −
                            </button>
                            <span style={{ fontWeight: 800 }}>{quantity}</span>
                            <button
                              type="button"
                              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                              style={{ fontSize: 18, width: 22 }}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: 12, color: 'var(--color-muted)' }}>Итого к оплате</div>
                          <div className="font-display-gradient" style={{ fontSize: 34 }}>
                            {finalTotal.toLocaleString('ru-RU')} ₽
                          </div>
                        </div>
                      </div>

                      {/* Applied Discounts Summary */}
                      {(rankPct > 0 || promoPct > 0 || balanceDeduction > 0) && (
                        <div
                          style={{
                            padding: '10px 14px',
                            borderRadius: 12,
                            background: 'rgba(143, 255, 182, 0.08)',
                            border: '1px solid rgba(143, 255, 182, 0.25)',
                            fontSize: 13,
                            color: '#b7ffd0',
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: 14,
                          }}
                        >
                          {rankPct > 0 && <span>✓ Ранг «{currentRank.name}»: −{rankPct}%</span>}
                          {promoPct > 0 && <span>✓ Промокод {activeDiscountPromo?.code}: −{promoPct}%</span>}
                          {balanceDeduction > 0 && <span>✓ Списано с баланса: −{balanceDeduction} ₽</span>}
                        </div>
                      )}

                      {/* Email + Promo */}
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                        <input
                          type="email"
                          required={!user}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder={user ? user.email : 'Ваш Email для ключа'}
                          style={inputStyle}
                        />

                        <div style={{ display: 'flex', gap: 8 }}>
                          <input
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="ПРОМОКОД (GHOST15)"
                            style={{ ...inputStyle, textTransform: 'uppercase' }}
                          />
                          <button
                            type="button"
                            onClick={handleApplyPromo}
                            className="pill-btn-ghost"
                            style={{ borderRadius: 12, flexShrink: 0 }}
                          >
                            Применить
                          </button>
                        </div>
                      </div>

                      {user && balance > 0 && (
                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 10, fontSize: 14, cursor: 'pointer' }}>
                          <input
                            type="checkbox"
                            checked={useBalance}
                            onChange={(e) => setUseBalance(e.target.checked)}
                          />
                          <span>Списать с внутреннего баланса (доступно {balance.toLocaleString('ru-RU')} ₽)</span>
                        </label>
                      )}

                      {!user && (
                        <div
                          style={{
                            padding: '14px 16px',
                            borderRadius: 16,
                            background: 'rgba(171, 143, 255, 0.1)',
                            border: '1px solid rgba(171, 143, 255, 0.25)',
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 12,
                          }}
                        >
                          <div style={{ fontSize: 13 }}>
                            <strong style={{ color: 'var(--color-promo)' }}>−15% на первую покупку</strong> за регистрацию. Ещё −5% — за подписку на наш Telegram
                          </div>
                          <Link to="/auth/register" className="pill-btn-ghost" style={{ padding: '7px 14px', fontSize: 13 }}>
                            Зарегистрироваться
                          </Link>
                        </div>
                      )}

                      <button type="submit" className="pill-btn-primary" style={{ width: '100%', padding: '16px 24px', fontSize: 16 }}>
                        {t('Купить чит', 'Buy cheat')} · {finalTotal.toLocaleString('ru-RU')} ₽
                      </button>

                      {!user && (
                        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--color-muted)' }}>
                          {t(
                            'Авторизуйтесь, чтобы получить скидки по рангу, рефералке и бонусам',
                            'Sign in to unlock rank, referral and bonus discounts'
                          )}
                        </div>
                      )}
                    </form>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Все о нашем продукте */}
        <section style={{ marginTop: 110 }}>
          <div style={{ textAlign: 'center', maxWidth: 660, marginInline: 'auto' }}>
            <MaskText as="h2" className="font-display">
              <span style={{ fontSize: 'clamp(38px, 5vw, 68px)' }}>
                {t('ВСЕ О НАШЕМ ПРОДУКТЕ', 'ALL ABOUT OUR PRODUCT')}
              </span>
            </MaskText>
            <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 12 }}>
              {t(
                'Подробно о возможностях продукта: поддерживаемые функции, гибкие настройки и системные требования для стабильной работы.',
                'Detailed breakdown of supported features, customization options, and system requirements.'
              )}
            </p>

            <div
              style={{
                display: 'inline-flex',
                padding: 5,
                borderRadius: 100,
                background: 'rgba(14, 18, 28, 0.9)',
                border: '1px solid rgba(152, 166, 255, 0.2)',
                marginTop: 20,
              }}
            >
              <button
                type="button"
                onClick={() => setAboutTab('features')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 100,
                  fontSize: 14,
                  fontWeight: 700,
                  background: aboutTab === 'features' ? 'rgba(152, 166, 255, 0.32)' : 'transparent',
                  color: aboutTab === 'features' ? '#fff' : 'var(--color-muted)',
                }}
              >
                {t('Функционал', 'Features')}
              </button>
              <button
                type="button"
                onClick={() => setAboutTab('system')}
                style={{
                  padding: '10px 22px',
                  borderRadius: 100,
                  fontSize: 14,
                  fontWeight: 700,
                  background: aboutTab === 'system' ? 'rgba(152, 166, 255, 0.32)' : 'transparent',
                  color: aboutTab === 'system' ? '#fff' : 'var(--color-muted)',
                }}
              >
                {t('Системные настройки', 'System requirements')}
              </button>
            </div>
          </div>

          <div style={{ maxWidth: 860, margin: '36px auto 0', display: 'grid', gap: 12 }}>
            {aboutTab === 'features' ? (
              product.features.map((grp) => {
                const isOpen = openFeatureId === grp.id;
                return (
                  <div key={grp.id} className="ghost-card" style={{ padding: '18px 24px', borderRadius: 18 }}>
                    <button
                      type="button"
                      onClick={() => setOpenFeatureId(isOpen ? '' : grp.id)}
                      style={{
                        width: '100%',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <span className="font-display" style={{ fontSize: 24, letterSpacing: '0.02em' }}>
                        {grp.title}
                      </span>
                      <ChevronDown
                        size={18}
                        color="#98a6ff"
                        style={{
                          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease',
                        }}
                      />
                    </button>
                    <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                      <div className="accordion-inner">
                        <ul style={{ listStyle: 'none', padding: '14px 0 4px', margin: 0, display: 'grid', gap: 8 }}>
                          {grp.items.map((item) => (
                            <li key={item.name} style={{ fontSize: 14, lineHeight: 1.5, color: 'var(--color-muted)' }}>
                              <strong style={{ color: '#ffffff' }}>{item.name}</strong> — {item.desc}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="ghost-card" style={{ padding: 28, display: 'grid', gap: 14 }}>
                {product.systemReqs.map((req) => (
                  <div
                    key={req.label}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      gap: 10,
                      paddingBottom: 12,
                      borderBottom: '1px solid rgba(152, 166, 255, 0.1)',
                    }}
                  >
                    <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>{req.label}</span>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>{req.value}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Отзывы */}
        <section style={{ marginTop: 100, maxWidth: 860, marginInline: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
            <h2 className="font-display" style={{ fontSize: 'clamp(36px, 4.5vw, 56px)', margin: 0 }}>
              НАШИ ОТЗЫВЫ
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ fontSize: 14, color: 'var(--color-muted)' }}>
                {reviewIdx + 1} из {product.reviews.length}
              </span>
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i - 1 + product.reviews.length) % product.reviews.length)}
                style={carouselNavBtnStyle}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => setReviewIdx((i) => (i + 1) % product.reviews.length)}
                style={carouselNavBtnStyle}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <Reveal>
            <div className="ghost-card" style={{ padding: 30 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <strong style={{ fontSize: 17 }}>{product.reviews[reviewIdx].author}</strong>
                  <span
                    style={{
                      padding: '3px 10px',
                      borderRadius: 100,
                      fontSize: 11,
                      background: 'rgba(152, 166, 255, 0.15)',
                      color: '#c4ceff',
                    }}
                  >
                    {product.reviews[reviewIdx].rank}
                  </span>
                </div>
                <div style={{ display: 'flex', gap: 3 }}>
                  {Array.from({ length: product.reviews[reviewIdx].rating }).map((_, idx) => (
                    <Star key={idx} size={15} fill="#98a6ff" color="#98a6ff" />
                  ))}
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.88)' }}>
                {product.reviews[reviewIdx].text}
              </p>
              <div style={{ marginTop: 12, fontSize: 12, color: 'var(--color-muted)' }}>
                {product.reviews[reviewIdx].date}
              </div>
            </div>
          </Reveal>
        </section>
      </div>

      {/* First Purchase -20% Promo Modal */}
      {firstBuyModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 92,
            background: 'rgba(6, 8, 11, 0.8)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
          onClick={() => setFirstBuyModalOpen(false)}
        >
          <div
            className="modal-glass-pop ghost-card"
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: 460, width: '100%', padding: 32, textAlign: 'center', position: 'relative' }}
          >
            <button
              type="button"
              onClick={() => setFirstBuyModalOpen(false)}
              style={{
                position: 'absolute',
                top: 16,
                right: 16,
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={15} />
            </button>

            <div
              style={{
                width: 72,
                height: 72,
                margin: '0 auto 16px',
                borderRadius: 22,
                background: 'linear-gradient(135deg, rgba(152,166,255,0.3), rgba(171,143,255,0.16))',
                border: '1px solid rgba(195,206,255,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 12px 30px rgba(152, 166, 255, 0.25)',
              }}
            >
              <Gift size={34} color="#c4ceff" />
            </div>

            <h3 className="font-display-gradient" style={{ fontSize: 34, margin: 0 }}>
              ДО −20% НА ПЕРВУЮ ПОКУПКУ
            </h3>
            <p style={{ color: 'var(--color-muted)', fontSize: 14, marginTop: 10 }}>
              Забирай приветственные бонусы перед оплатой:
            </p>

            <div style={{ display: 'grid', gap: 10, marginTop: 18, textAlign: 'left' }}>
              <div style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 14 }}>За регистрацию (GHOST15)</span>
                <strong style={{ color: 'var(--color-promo)' }}>−15%</strong>
              </div>
              <div style={{ padding: '12px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.04)', display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 14 }}>За подписку на @GhostsHere</span>
                <strong style={{ color: 'var(--color-promo)' }}>−5%</strong>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 22 }}>
              <Link
                to="/auth/register"
                className="pill-btn-primary"
                style={{ flex: 1, padding: '12px 16px', fontSize: 14 }}
                onClick={() => setFirstBuyModalOpen(false)}
              >
                Зарегистрироваться
              </Link>
              <button
                type="button"
                className="pill-btn-ghost"
                onClick={() => {
                  activatePromo(PROMO_CODES.GHOST15.code);
                  setFirstBuyModalOpen(false);
                }}
              >
                Взять −15%
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Instant Key Delivery Modal */}
      {deliveredOrder && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 96,
            background: 'rgba(6, 8, 11, 0.86)',
            backdropFilter: 'blur(18px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 20,
          }}
        >
          <div className="modal-glass-pop ghost-card" style={{ maxWidth: 480, width: '100%', padding: 32, textAlign: 'center' }}>
            <ShieldCheck size={48} color="#8fffb6" style={{ marginInline: 'auto' }} />
            <h3 className="font-display" style={{ fontSize: 34, margin: '12px 0 6px' }}>
              КЛЮЧ УСПЕШНО ВЫДАН!
            </h3>
            <p style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              {deliveredOrder.productTitle} · {deliveredOrder.planLabel} (x{deliveredOrder.quantity})
            </p>

            <div
              style={{
                marginTop: 20,
                padding: '14px 16px',
                borderRadius: 14,
                background: 'rgba(152, 166, 255, 0.12)',
                border: '1px solid rgba(152, 166, 255, 0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 10,
              }}
            >
              <code style={{ fontSize: 15, fontWeight: 800, color: '#ffffff', letterSpacing: '0.06em' }}>
                {deliveredOrder.licenseKey}
              </code>
              <button
                type="button"
                onClick={() => copyText(deliveredOrder.licenseKey)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.08)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  fontSize: 12,
                }}
              >
                <Copy size={14} /> Копировать
              </button>
            </div>

            <div style={{ marginTop: 14, fontSize: 13, color: 'var(--color-success)', display: 'flex', justifyContent: 'center', gap: 12 }}>
              <span><Check size={14} style={{ verticalAlign: 'middle' }} /> Действует до {deliveredOrder.expiresAt}</span>
              <span><Sparkles size={14} style={{ verticalAlign: 'middle' }} /> +Души начислены</span>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 24 }}>
              <Link to="/instructions" className="pill-btn-ghost" style={{ flex: 1 }}>
                Инструкция
              </Link>
              <button type="button" className="pill-btn-primary" style={{ flex: 1 }} onClick={() => setDeliveredOrder(null)}>
                Отлично
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

const carouselNavBtnStyle: React.CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: '50%',
  background: 'rgba(18, 22, 34, 0.85)',
  border: '1px solid rgba(152, 166, 255, 0.28)',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 14px',
  borderRadius: 12,
  background: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid rgba(152, 166, 255, 0.2)',
  fontSize: 14,
  outline: 'none',
};
