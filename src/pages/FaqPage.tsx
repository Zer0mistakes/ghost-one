import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQ_CATEGORIES } from '../data/loyalty';
import { MaskText } from '../components/MaskText';
import { useT } from '../utils/i18n';

export const FaqPage: React.FC = () => {
  const t = useT();
  const [activeCatId, setActiveCatId] = useState(FAQ_CATEGORIES[0].id);
  const [openQ, setOpenQ] = useState<string>('');

  const currentCat = FAQ_CATEGORIES.find((c) => c.id === activeCatId) || FAQ_CATEGORIES[0];

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="ghost-container">
        <div style={{ fontSize: 13, color: 'var(--color-muted)', display: 'flex', gap: 10 }}>
          <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
          <span>→</span>
          <span>FAQ</span>
        </div>

        <MaskText as="h1" eager>
          <span className="font-display" style={{ fontSize: 'clamp(42px, 6vw, 76px)', display: 'block', marginTop: 22 }}>
            {t('ПОПУЛЯРНЫЕ ВОПРОСЫ', 'FREQUENTLY ASKED QUESTIONS')}
          </span>
        </MaskText>
        <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 10 }}>
          {t(
            '9 ключевых тем: от выбора софта и оплаты до запуска, банов и накопительных рангов.',
            '9 essential topics: from choosing software and payment to launching, safety, and lifetime ranks.'
          )}
        </p>

        {/* 9 Pill Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>
          {FAQ_CATEGORIES.map((cat) => {
            const active = cat.id === activeCatId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActiveCatId(cat.id);
                  setOpenQ('');
                }}
                className={active ? 'pill-btn-primary' : 'pill-btn-ghost'}
                style={{ padding: '9px 16px', fontSize: 13 }}
              >
                <span style={{ opacity: 0.7 }}>{cat.num}</span> {cat.title}
              </button>
            );
          })}
        </div>

        {/* Questions */}
        <div style={{ marginTop: 32, display: 'grid', gap: 14, maxWidth: 860 }}>
          {currentCat.items.map((item) => {
            const isOpen = openQ === item.q || currentCat.items.length === 1;
            return (
              <div key={item.q} className="ghost-card" style={{ padding: '20px 24px' }}>
                <button
                  type="button"
                  onClick={() => setOpenQ(isOpen ? '' : item.q)}
                  style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, textAlign: 'left' }}
                >
                  <strong style={{ fontSize: 17 }}>{item.q}</strong>
                  <ChevronDown
                    size={18}
                    color="#98a6ff"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
                <div className="accordion-content" data-open={isOpen ? 'true' : 'false'}>
                  <div className="accordion-inner">
                    <p style={{ margin: '12px 0 0', fontSize: 14, color: 'var(--color-muted)', lineHeight: 1.6 }}>
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
};
