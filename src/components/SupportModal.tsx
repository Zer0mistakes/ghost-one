import React, { useState } from 'react';
import { X, Headphones, Send, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useT } from '../utils/i18n';

interface SupportModalProps {
  open: boolean;
  onClose: () => void;
}

export const SupportModal: React.FC<SupportModalProps> = ({ open, onClose }) => {
  const t = useT();
  const [topic, setTopic] = useState('Запуск и настройка');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmitted(true);
    toast.success('Тикет #GH-4920 создан! Ответ в течение 5–15 минут.');
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 95,
        background: 'rgba(6, 8, 11, 0.82)',
        backdropFilter: 'blur(18px)',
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
        style={{ width: '100%', maxWidth: 520, padding: 30, position: 'relative' }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть поддержку"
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

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: '50%',
              background: 'rgba(152, 166, 255, 0.16)',
              border: '1px solid rgba(152, 166, 255, 0.35)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Headphones size={20} color="#98a6ff" />
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>{t('Поддержка Ghost 24/7', 'Ghost Support 24/7')}</h3>
            <div style={{ fontSize: 13, color: 'var(--color-success)' }}>
              {t('● Среднее время ответа: 5–15 минут', '● Average reply time: 5–15 min')}
            </div>
          </div>
        </div>

        {submitted ? (
          <div style={{ padding: '24px 0', textAlign: 'center' }}>
            <CheckCircle2 size={44} color="#8fffb6" style={{ marginInline: 'auto' }} />
            <h4 style={{ marginTop: 14, fontSize: 19 }}>Обращение #GH-4920 принято</h4>
            <p style={{ color: 'var(--color-muted)', fontSize: 14, lineHeight: 1.5 }}>
              Специалист технической поддержки уже изучает ваш запрос по теме «{topic}».
            </p>
            <button
              type="button"
              className="pill-btn-primary"
              onClick={() => {
                setSubmitted(false);
                setMessage('');
                onClose();
              }}
              style={{ marginTop: 12 }}
            >
              Готово
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ marginTop: 18, display: 'grid', gap: 14 }}>
            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--color-muted)', marginBottom: 6 }}>
                Тема обращения
              </label>
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: '#0d111b',
                  border: '1px solid rgba(152, 166, 255, 0.22)',
                  fontSize: 14,
                }}
              >
                <option>Запуск и настройка</option>
                <option>Оплата и выдача ключа</option>
                <option>Сброс HWID</option>
                <option>Медиа-партнёрство / Бонусы</option>
              </select>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, color: 'var(--color-muted)', marginBottom: 6 }}>
                Опишите вопрос
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Укажите игру, версию Windows и суть проблемы..."
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(152, 166, 255, 0.22)',
                  fontSize: 14,
                  resize: 'vertical',
                  outline: 'none',
                }}
              />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <a
                href="https://t.me/GhostsHere"
                target="_blank"
                rel="noreferrer"
                style={{ fontSize: 13, color: '#98a6ff' }}
              >
                {t('Или напишите в Telegram →', 'Or message us on Telegram →')}
              </a>
              <button type="submit" className="pill-btn-primary" style={{ padding: '11px 22px' }}>
                <Send size={15} /> {t('Отправить тикет', 'Send ticket')}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
