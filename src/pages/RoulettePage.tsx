import React, { useMemo, useState } from 'react';
import { Sparkles, Plus, Trophy } from 'lucide-react';
import toast from 'react-hot-toast';
import { ProfileShell } from '../components/ProfileShell';
import { ROULETTE_CASES, type RouletteDrop } from '../data/loyalty';
import { useStore } from '../context/StoreContext';

const RARITY_COLORS: Record<RouletteDrop['rarity'], { border: string; bg: string; text: string }> = {
  common: { border: 'rgba(144, 151, 191, 0.35)', bg: 'rgba(144, 151, 191, 0.1)', text: '#c4ceff' },
  rare: { border: 'rgba(100, 142, 221, 0.55)', bg: 'rgba(100, 142, 221, 0.16)', text: '#8bb8ff' },
  epic: { border: 'rgba(171, 143, 255, 0.65)', bg: 'rgba(171, 143, 255, 0.2)', text: '#d5c0ff' },
  legendary: { border: 'rgba(143, 255, 182, 0.7)', bg: 'rgba(143, 255, 182, 0.18)', text: '#8fffb6' },
};

const TILE_WIDTH = 164;
const TILE_GAP = 10;
const WIN_INDEX = 46;

export const RoulettePage: React.FC = () => {
  const { souls, rouletteHistory, spinRoulette, addDemoSouls } = useStore();
  const [selectedCaseId, setSelectedCaseId] = useState(ROULETTE_CASES[0].id);
  const [spinning, setSpinning] = useState(false);
  const [offsetPx, setOffsetPx] = useState(580);
  const [reelItems, setReelItems] = useState<RouletteDrop[]>([]);
  const [wonDrop, setWonDrop] = useState<RouletteDrop | null>(null);

  const activeCase = ROULETTE_CASES.find((c) => c.id === selectedCaseId) || ROULETTE_CASES[0];

  const defaultReel = useMemo(() => {
    const arr: RouletteDrop[] = [];
    for (let i = 0; i < 58; i++) {
      arr.push(activeCase.drops[i % activeCase.drops.length]);
    }
    return arr;
  }, [activeCase]);

  const displayedReel = reelItems.length > 0 ? reelItems : defaultReel;

  const handleSpin = () => {
    if (spinning) return;
    const result = spinRoulette(activeCase.id);
    if (!result.ok || !result.drop) {
      toast.error(result.error || 'Недостаточно Душ');
      return;
    }

    const winDrop = result.drop;
    const generated: RouletteDrop[] = [];
    for (let i = 0; i < 60; i++) {
      if (i === WIN_INDEX) {
        generated.push(winDrop);
      } else {
        generated.push(activeCase.drops[Math.floor(Math.random() * activeCase.drops.length)]);
      }
    }

    setWonDrop(null);
    setReelItems(generated);
    setOffsetPx(580);
    setSpinning(true);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const jitter = Math.floor((Math.random() - 0.5) * 70);
        const target = WIN_INDEX * (TILE_WIDTH + TILE_GAP) + TILE_WIDTH / 2 + jitter;
        setOffsetPx(target);
      });
    });

    setTimeout(() => {
      setSpinning(false);
      setWonDrop(winDrop);
      toast.success(`Дроп: ${winDrop.label}!`);
    }, 4800);
  };

  return (
    <ProfileShell
      title="РУЛЕТКА НА «ДУШИ»"
      subtitle="Открывай кейсы за Души, полученные с покупок, и забирай ключи, промокоды или баланс."
    >
      {/* Case Selector */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16 }}>
        {ROULETTE_CASES.map((c) => {
          const active = c.id === activeCase.id;
          return (
            <button
              key={c.id}
              type="button"
              disabled={spinning}
              onClick={() => {
                setSelectedCaseId(c.id);
                setReelItems([]);
                setOffsetPx(580);
                setWonDrop(null);
              }}
              className="ghost-card"
              style={{
                padding: 22,
                textAlign: 'left',
                borderColor: active ? c.accent : 'rgba(152,166,255,0.16)',
                boxShadow: active ? `0 14px 36px ${c.accent}33` : undefined,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: c.accent }}>КЕЙС</span>
                <span
                  style={{
                    padding: '4px 10px',
                    borderRadius: 100,
                    background: 'rgba(152,166,255,0.14)',
                    fontSize: 12,
                    fontWeight: 700,
                  }}
                >
                  {c.costSouls} Душ
                </span>
              </div>
              <div className="font-display" style={{ fontSize: 30, marginTop: 8 }}>
                {c.name}
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--color-muted)', lineHeight: 1.45 }}>
                {c.subtitle}
              </p>
            </button>
          );
        })}
      </div>

      {/* Spinning Horizontal Reel */}
      <div
        className="ghost-card"
        style={{
          marginTop: 24,
          padding: '28px 0',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Center Needle */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 3,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(180deg, #ffffff, #98a6ff, #ffffff)',
            boxShadow: '0 0 18px #98a6ff',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        />

        {/* Side Edge Fade */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #06080b 0%, transparent 16%, transparent 84%, #06080b 100%)',
            zIndex: 9,
            pointerEvents: 'none',
          }}
        />

        {/* Track */}
        <div
          style={{
            display: 'flex',
            gap: TILE_GAP,
            paddingLeft: '50%',
            transform: `translateX(-${offsetPx}px)`,
            transition: spinning ? 'transform 4.7s cubic-bezier(0.12, 0.85, 0.18, 1)' : 'none',
          }}
        >
          {displayedReel.map((drop, idx) => {
            const rc = RARITY_COLORS[drop.rarity];
            return (
              <div
                key={`${drop.id}-${idx}`}
                style={{
                  width: TILE_WIDTH,
                  height: 124,
                  flexShrink: 0,
                  borderRadius: 16,
                  background: rc.bg,
                  border: `1px solid ${rc.border}`,
                  padding: 14,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ fontSize: 10, textTransform: 'uppercase', fontWeight: 800, color: rc.text }}>
                  {drop.rarity}
                </span>
                <strong style={{ fontSize: 14, lineHeight: 1.3 }}>{drop.label}</strong>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div
        style={{
          marginTop: 20,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            type="button"
            disabled={spinning}
            onClick={handleSpin}
            className="pill-btn-primary"
            style={{ padding: '14px 32px' }}
          >
            <Sparkles size={16} />
            {spinning ? 'Крутим рулетку...' : `Открыть за ${activeCase.costSouls} Душ`}
          </button>

          <button
            type="button"
            disabled={spinning}
            onClick={() => addDemoSouls(500)}
            className="pill-btn-ghost"
          >
            <Plus size={15} /> Пополнить +500 Душ (демо)
          </button>
        </div>

        <div style={{ fontSize: 14, color: 'var(--color-muted)' }}>
          Доступно: <strong style={{ color: '#fff' }}>{souls} Душ</strong>
        </div>
      </div>

      {wonDrop && (
        <div
          className="modal-glass-pop ghost-card"
          style={{
            marginTop: 20,
            padding: 22,
            borderColor: 'rgba(143, 255, 182, 0.45)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <Trophy size={28} color="#8fffb6" />
          <div>
            <div style={{ fontSize: 12, color: 'var(--color-success)', fontWeight: 700 }}>ВЫПАЛ ДРОП!</div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{wonDrop.label}</div>
          </div>
        </div>
      )}

      {/* Drop Table + Recent Drops */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20, marginTop: 30 }}>
        <div className="ghost-card" style={{ padding: 24 }}>
          <h3 className="font-display" style={{ fontSize: 26, margin: '0 0 14px' }}>
            СОДЕРЖИМОЕ КЕЙСА
          </h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {activeCase.drops.map((d) => {
              const rc = RARITY_COLORS[d.rarity];
              return (
                <div
                  key={d.id}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: rc.bg,
                    border: `1px solid ${rc.border}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                  }}
                >
                  <strong>{d.label}</strong>
                  <span style={{ color: rc.text, textTransform: 'uppercase', fontSize: 11, fontWeight: 800 }}>
                    {d.rarity}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ghost-card" style={{ padding: 24 }}>
          <h3 className="font-display" style={{ fontSize: 26, margin: '0 0 14px' }}>
            ПОСЛЕДНИЕ ОТКРЫТИЯ
          </h3>
          {rouletteHistory.length === 0 ? (
            <p style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Откройте первый кейс, чтобы увидеть историю ваших дропов.
            </p>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {rouletteHistory.map((h) => (
                <div
                  key={h.id}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.03)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                  }}
                >
                  <span>
                    <strong>{h.dropLabel}</strong> · {h.caseName}
                  </span>
                  <span style={{ color: 'var(--color-muted)' }}>{h.createdAt}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProfileShell>
  );
};
