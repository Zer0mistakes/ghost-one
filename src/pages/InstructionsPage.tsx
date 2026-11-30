import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, ChevronDown } from 'lucide-react';
import { INSTRUCTIONS } from '../data/loyalty';
import { MaskText } from '../components/MaskText';
import { useT } from '../utils/i18n';

export const InstructionsPage: React.FC = () => {
  const t = useT();
  const [query, setQuery] = useState('');
  const [openSlug, setOpenSlug] = useState<string>(INSTRUCTIONS[0].slug);

  const filtered = INSTRUCTIONS.filter(
    (g) =>
      !query.trim() ||
      g.title.toLowerCase().includes(query.toLowerCase()) ||
      g.game.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="ghost-container">
        <div style={{ fontSize: 13, color: 'var(--color-muted)', display: 'flex', gap: 10 }}>
          <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
          <span>→</span>
          <span>{t('Инструкции', 'Instructions')}</span>
        </div>

        <MaskText as="h1" eager>
          <span className="font-display" style={{ fontSize: 'clamp(42px, 6vw, 76px)', display: 'block', marginTop: 22 }}>
            {t('ИНСТРУКЦИИ ПО ЗАПУСКУ', 'SETUP INSTRUCTIONS')}
          </span>
        </MaskText>
        <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 10 }}>
          {t(
            'Пошаговые руководства по подготовке Windows, запуску лоадера и настройке конфигов.',
            'Step-by-step guides for preparing Windows, launching the loader, and configuring presets.'
          )}
        </p>

        <div
          style={{
            marginTop: 24,
            maxWidth: 480,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '12px 16px',
            borderRadius: 14,
            background: 'rgba(18, 22, 34, 0.85)',
            border: '1px solid rgba(152, 166, 255, 0.22)',
          }}
        >
          <Search size={17} color="#98a6ff" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск инструкции по игре..."
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 14 }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))', gap: 18, marginTop: 32 }}>
          {filtered.map((guide) => {
            const isOpen = openSlug === guide.slug;
            return (
              <div key={guide.slug} className="ghost-card" style={{ padding: 24 }}>
                <button
                  type="button"
                  onClick={() => setOpenSlug(isOpen ? '' : guide.slug)}
                  style={{ width: '100%', textAlign: 'left', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}
                >
                  <div>
                    <div style={{ fontSize: 12, color: '#98a6ff', fontWeight: 700 }}>{guide.game}</div>
                    <h3 className="font-display" style={{ fontSize: 28, margin: '4px 0' }}>
                      {guide.title}
                    </h3>
                    <div style={{ fontSize: 12, color: 'var(--color-muted)', display: 'flex', alignItems: 'center', gap: 8 }}>
                      <BookOpen size={13} /> {guide.stepsCount} шагов · {guide.readTime}
                    </div>
                  </div>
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
                    <ol style={{ margin: '16px 0 0', paddingLeft: 18, display: 'grid', gap: 10 }}>
                      {guide.steps.map((st, idx) => (
                        <li key={idx} style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--color-muted)' }}>
                          <strong style={{ color: '#fff', display: 'block' }}>{st.title}</strong>
                          {st.body}
                        </li>
                      ))}
                    </ol>
                    <Link to={`/${guide.slug}`} className="pill-btn-ghost" style={{ marginTop: 14, fontSize: 12 }}>
                      Перейти к продукту →
                    </Link>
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
