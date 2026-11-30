import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles, Plus, Trophy, Coins, Ticket, KeyRound } from 'lucide-react';
import toast from 'react-hot-toast';
import { ProfileShell } from '../components/ProfileShell';
import { ROULETTE_CASES, type RouletteDrop } from '../data/loyalty';
import { useStore } from '../context/StoreContext';
import { useT } from '../utils/i18n';

const RARITY_STYLES: Record<
  RouletteDrop['rarity'],
  { border: string; bg: string; text: string; bar: string; glow: string }
> = {
  common: {
    border: 'rgba(144, 151, 191, 0.35)',
    bg: 'linear-gradient(180deg, rgba(144, 151, 191, 0.14) 0%, rgba(10, 13, 22, 0.92) 100%)',
    text: 'var(--color-muted)',
    bar: '#9097bf',
    glow: 'none',
  },
  rare: {
    border: 'rgba(100, 142, 221, 0.6)',
    bg: 'linear-gradient(180deg, rgba(100, 142, 221, 0.22) 0%, rgba(10, 13, 22, 0.92) 100%)',
    text: 'var(--color-info)',
    bar: '#648edd',
    glow: '0 8px 24px rgba(100, 142, 221, 0.22)',
  },
  epic: {
    border: 'rgba(171, 143, 255, 0.72)',
    bg: 'linear-gradient(180deg, rgba(171, 143, 255, 0.28) 0%, rgba(12, 14, 26, 0.94) 100%)',
    text: 'var(--color-promo)',
    bar: '#ab8fff',
    glow: '0 8px 26px rgba(171, 143, 255, 0.28)',
  },
  legendary: {
    border: 'rgba(255, 184, 77, 0.82)',
    bg: 'linear-gradient(180deg, rgba(255, 184, 77, 0.26) 0%, rgba(22, 16, 8, 0.95) 100%)',
    text: '#ffd27d',
    bar: '#ffb84d',
    glow: '0 10px 30px rgba(255, 184, 77, 0.28)',
  },
};

const TILE_WIDTH = 168;
const TILE_GAP = 12;
const PITCH = TILE_WIDTH + TILE_GAP;
const IDLE_OFFSET = 4 * PITCH; // 720px: 4 full tiles to the left of center needle
const WIN_INDEX = 48;
const TOTAL_TILES = 64;
const SPIN_DURATION_MS = 2450;

function DropTypeIcon({ type, color }: { type: RouletteDrop['type']; color: string }) {
  switch (type) {
    case 'balance':
      return <Coins size={22} color={color} />;
    case 'souls':
      return <Sparkles size={22} color={color} />;
    case 'promo':
      return <Ticket size={22} color={color} />;
    case 'key':
      return <KeyRound size={22} color={color} />;
  }
}

export const RoulettePage: React.FC = () => {
  const { souls, rouletteHistory, spinRoulette, addDemoSouls } = useStore();
  const t = useT();
  const [selectedCaseId, setSelectedCaseId] = useState(ROULETTE_CASES[0].id);
  const [spinning, setSpinning] = useState(false);
  const [offsetPx, setOffsetPx] = useState(IDLE_OFFSET);
  const [reelItems, setReelItems] = useState<RouletteDrop[]>([]);
  const [wonDrop, setWonDrop] = useState<RouletteDrop | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const activeCase = ROULETTE_CASES.find((c) => c.id === selectedCaseId) || ROULETTE_CASES[0];

  const defaultReel = useMemo(() => {
    const arr: RouletteDrop[] = [];
    for (let i = 0; i < TOTAL_TILES; i++) {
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

    clearTimers();
    const winDrop = result.drop;
    const generated: RouletteDrop[] = [];
    for (let i = 0; i < TOTAL_TILES; i++) {
      if (i === WIN_INDEX) {
        generated.push(winDrop);
      } else {
        generated.push(activeCase.drops[Math.floor(Math.random() * activeCase.drops.length)]);
      }
    }

    // Phase 1: Snap cleanly back to IDLE_OFFSET with transition disabled
    setWonDrop(null);
    setSpinning(false);
    setReelItems(generated);
    setOffsetPx(IDLE_OFFSET);

    // Phase 2: Force layout commit, then animate smoothly to WIN_INDEX
    const startTimer = window.setTimeout(() => {
      if (trackRef.current) {
        void trackRef.current.offsetWidth;
      }
      const jitter = Math.floor((Math.random() - 0.5) * 64);
      const target = WIN_INDEX * PITCH + TILE_WIDTH / 2 + jitter;
      setSpinning(true);
      setOffsetPx(target);
    }, 35);

    const endTimer = window.setTimeout(() => {
      setSpinning(false);
      setWonDrop(winDrop);
      toast.success(`Дроп: ${winDrop.label}!`);
    }, SPIN_DURATION_MS + 100);

    timersRef.current.push(startTimer, endTimer);
  };

  return (
    <ProfileShell
      title={t('РУЛЕТКА НА «ДУШИ»', 'SOUL ROULETTE')}
      subtitle={t(
        'Открывай кейсы за Души, полученные с покупок, и забирай ключи, промокоды или баланс.',
        'Open cases with Souls earned from orders and win keys, promo codes, or store balance.'
      )}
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
                clearTimers();
                setSelectedCaseId(c.id);
                setReelItems([]);
                setOffsetPx(IDLE_OFFSET);
                setWonDrop(null);
              }}
              className="ghost-card"
              style={{
                padding: 22,
                textAlign: 'left',
                borderColor: active ? c.accent : 'var(--border-subtle)',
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
        {/* Top & Bottom Diamond Markers */}
        <div
          style={{
            position: 'absolute',
            top: 8,
            left: '50%',
            width: 12,
            height: 12,
            transform: 'translateX(-50%) rotate(45deg)',
            background: '#ffffff',
            boxShadow: '0 0 14px var(--color-accent)',
            zIndex: 11,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            left: '50%',
            width: 12,
            height: 12,
            transform: 'translateX(-50%) rotate(45deg)',
            background: '#ffffff',
            boxShadow: '0 0 14px var(--color-accent)',
            zIndex: 11,
            pointerEvents: 'none',
          }}
        />

        {/* Center Laser Needle */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 2,
            transform: 'translateX(-50%)',
            background: 'linear-gradient(180deg, #ffffff, var(--color-accent), #ffffff)',
            boxShadow: '0 0 18px var(--color-accent)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        />

        {/* Side Edge Fade */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, var(--bg-void) 0%, transparent 18%, transparent 82%, var(--bg-void) 100%)',
            zIndex: 9,
            pointerEvents: 'none',
          }}
        />

        {/* Track */}
        <div
          ref={trackRef}
          style={{
            display: 'flex',
            gap: TILE_GAP,
            paddingLeft: '50%',
            willChange: 'transform',
            transform: `translate3d(-${offsetPx}px, 0, 0)`,
            transition: spinning
              ? `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.08, 0.88, 0.14, 1)`
              : 'none',
          }}
        >
          {displayedReel.map((drop, idx) => {
            const rs = RARITY_STYLES[drop.rarity];
            return (
              <div
                key={`${drop.id}-${idx}`}
                style={{
                  width: TILE_WIDTH,
                  height: 132,
                  flexShrink: 0,
                  borderRadius: 16,
                  background: rs.bg,
                  border: `1px solid ${rs.border}`,
                  boxShadow: rs.glow,
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 3,
                    background: rs.bar,
                  }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 10, textTransform: 'uppercase', fontWeight: 800, color: rs.text }}>
                    {drop.rarity}
                  </span>
                  <DropTypeIcon type={drop.type} color={rs.bar} />
                </div>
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
            {spinning
              ? t('Крутим рулетку...', 'Spinning...')
              : t(`Открыть за ${activeCase.costSouls} Душ`, `Open for ${activeCase.costSouls} Souls`)}
          </button>

          <button
            type="button"
            disabled={spinning}
            onClick={() => addDemoSouls(500)}
            className="pill-btn-ghost"
          >
            <Plus size={15} /> {t('Пополнить +500 Душ (демо)', 'Add +500 Souls (demo)')}
          </button>
        </div>

        <div style={{ fontSize: 14, color: 'var(--color-muted)' }}>
          {t('Доступно:', 'Available:')} <strong style={{ color: '#fff' }}>{souls} {t('Душ', 'Souls')}</strong>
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
          <Trophy size={28} color="var(--color-success)" />
          <div>
            <div style={{ fontSize: 12, color: 'var(--color-success)', fontWeight: 700 }}>
              {t('ВЫПАЛ ДРОП!', 'DROP WON!')}
            </div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{wonDrop.label}</div>
          </div>
        </div>
      )}

      {/* Drop Table + Recent Drops */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 20, marginTop: 30 }}>
        <div className="ghost-card" style={{ padding: 24 }}>
          <h3 className="font-display" style={{ fontSize: 26, margin: '0 0 14px' }}>
            {t('СОДЕРЖИМОЕ КЕЙСА', 'CASE CONTENTS')}
          </h3>
          <div style={{ display: 'grid', gap: 8 }}>
            {activeCase.drops.map((d) => {
              const rs = RARITY_STYLES[d.rarity];
              return (
                <div
                  key={d.id}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 12,
                    background: rs.bg,
                    border: `1px solid ${rs.border}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: 13,
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <DropTypeIcon type={d.type} color={rs.bar} />
                    <strong>{d.label}</strong>
                  </span>
                  <span style={{ color: rs.text, textTransform: 'uppercase', fontSize: 11, fontWeight: 800 }}>
                    {d.rarity}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="ghost-card" style={{ padding: 24 }}>
          <h3 className="font-display" style={{ fontSize: 26, margin: '0 0 14px' }}>
            {t('ПОСЛЕДНИЕ ОТКРЫТИЯ', 'RECENT DROPS')}
          </h3>
          {rouletteHistory.length === 0 ? (
            <p style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              {t('Откройте первый кейс, чтобы увидеть историю ваших дропов.', 'Open your first case to see your drop history.')}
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
