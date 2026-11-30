import React, { useState } from 'react';
import { X, Ticket } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useT } from '../utils/i18n';

interface PromoModalProps {
  open: boolean;
  onClose: () => void;
}

export const PromoModal: React.FC<PromoModalProps> = ({ open, onClose }) => {
  const { activatePromo } = useStore();
  const t = useT();
  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = activatePromo(code);
    setFeedback({ ok: res.ok, text: res.message });
    if (res.ok) setCode('');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 95,
        background: 'rgba(6, 8, 11, 0.8)',
        backdropFilter: 'blur(16px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={onClose}
    >
      <div
        className="modal-glass-pop ghost-card"
        onClick={(e) => e.stopPropagation()}
        style={{ width: '100%', maxWidth: 460, padding: 28, position: 'relative' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
            width: 34,
            height: 34,
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.06)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <X size={16} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
          <Ticket size={22} color="#ab8fff" />
          <h3 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>{t('Активировать промокод', 'Redeem promo code')}</h3>
        </div>
        <p style={{ color: 'var(--color-muted)', fontSize: 14, lineHeight: 1.5, margin: '0 0 18px' }}>
          {t(
            'Введите промокод для начисления баланса, Душ или активации скидки на следующий заказ.',
            'Enter a promo code to claim balance, Souls, or a discount on your next order.'
          )}
        </p>

        <form onSubmit={handleSubmit}>
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t('Например: WELCOME', 'Example: WELCOME')}
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: 14,
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(152, 166, 255, 0.25)',
              fontSize: 15,
              fontWeight: 700,
              textTransform: 'uppercase',
              outline: 'none',
            }}
          />

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
            {['WELCOME', 'SOULS', 'GHOST15', 'VIP20'].map((hint) => (
              <button
                key={hint}
                type="button"
                onClick={() => setCode(hint)}
                style={{
                  padding: '4px 10px',
                  borderRadius: 100,
                  fontSize: 11,
                  fontWeight: 700,
                  background: 'rgba(171, 143, 255, 0.14)',
                  border: '1px solid rgba(171, 143, 255, 0.3)',
                  color: '#d8caff',
                }}
              >
                {hint}
              </button>
            ))}
          </div>

          {feedback && (
            <div
              style={{
                marginTop: 14,
                padding: '10px 14px',
                borderRadius: 12,
                fontSize: 13,
                background: feedback.ok ? 'rgba(143, 255, 182, 0.12)' : 'rgba(255, 89, 98, 0.12)',
                border: `1px solid ${feedback.ok ? 'rgba(143, 255, 182, 0.35)' : 'rgba(255, 89, 98, 0.35)'}`,
                color: feedback.ok ? 'var(--color-success)' : 'var(--color-error)',
              }}
            >
              {feedback.text}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
            <button type="button" onClick={onClose} className="pill-btn-ghost">
              {t('Отмена', 'Cancel')}
            </button>
            <button type="submit" className="pill-btn-primary" style={{ padding: '11px 24px' }}>
              {t('Активировать', 'Redeem')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
