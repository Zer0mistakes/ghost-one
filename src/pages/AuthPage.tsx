import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Mail, Lock, User, Send, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import { useStore } from '../context/StoreContext';
import { assetUrl } from '../utils/assetUrl';
import { useT } from '../utils/i18n';

interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialMode = 'login' }) => {
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get('redirect') || '/profile';
  const navigate = useNavigate();

  const { login, register, loginDemo } = useStore();
  const t = useT();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [nickname, setNickname] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [humanCheck, setHumanCheck] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!humanCheck) {
      toast.error('Подтвердите, что вы человек');
      return;
    }
    if (mode === 'register') {
      if (password !== confirmPassword) {
        toast.error('Пароли не совпадают');
        return;
      }
      register(email, nickname || email.split('@')[0]);
    } else {
      login(email);
    }
    navigate(redirectTarget);
  };

  const handleOAuth = (provider: string) => {
    login(`${provider.toLowerCase()}@ghost.one`, `${provider}_Ghost`);
    navigate(redirectTarget);
  };

  return (
    <main style={{ paddingTop: 92, paddingBottom: 40 }}>
      <div className="ghost-container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 32,
            alignItems: 'stretch',
          }}
        >
          {/* Left Cosmic Hooded Figure Card matching step_100_shot_1_auth_login.png */}
          <div
            className="ghost-card"
            style={{
              position: 'relative',
              minHeight: 540,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: 24,
              background: 'radial-gradient(circle at 50% 45%, rgba(124,140,255,0.22), #06080b 75%)',
            }}
          >
            <img
              src={assetUrl('images/hero-ghost.png')}
              alt="Ghost Security"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'top center',
                opacity: 0.9,
              }}
            />
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'flex-end' }}>
              <Link to="/" className="pill-btn-ghost" style={{ fontSize: 13 }}>
                <ArrowLeft size={15} /> {t('Вернуться на главную', 'Back to home')}
              </Link>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 2,
                padding: '16px 20px',
                borderRadius: 18,
                background: 'rgba(12, 16, 28, 0.72)',
                border: '1px solid rgba(152, 166, 255, 0.25)',
                backdropFilter: 'blur(12px)',
                textAlign: 'center',
                fontSize: 14,
                lineHeight: 1.5,
                color: '#e0e6ff',
              }}
            >
              {t(
                'Вы находитесь на странице входа в аккаунт. Не показывайте свои данные никому.',
                'You are on the account sign-in page. Never share your credentials with anyone.'
              )}
            </div>
          </div>

          {/* Right Auth Form Card */}
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', marginBottom: 22 }}>
              <h1 className="font-display" style={{ fontSize: 'clamp(40px, 5vw, 58px)', margin: 0 }}>
                {t('ДОБРО ПОЖАЛОВАТЬ!', 'WELCOME BACK!')}
              </h1>
              <p style={{ color: 'var(--color-muted)', fontSize: 14, marginTop: 8 }}>
                {t(
                  'Пройдите авторизацию, чтобы получить доступ к огромным возможностям! Бонусы, скидки и многое другое!',
                  'Sign in to unlock your rank discounts, Soul roulette, referral bonuses, and instant key delivery!'
                )}
              </p>
            </div>

            <div className="ghost-card" style={{ padding: 28 }}>
              {/* 4 OAuth Pills */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
                <button type="button" onClick={() => handleOAuth('Telegram')} style={oauthBtnStyle}>
                  <Send size={15} color="#98a6ff" /> {t('Войти через Telegram', 'Sign in with Telegram')}
                </button>
                <button type="button" onClick={() => handleOAuth('Google')} style={oauthBtnStyle}>
                  <span style={{ fontWeight: 800, color: '#98a6ff' }}>G</span> {t('Войти через Google', 'Sign in with Google')}
                </button>
                <button type="button" onClick={() => handleOAuth('Yandex')} style={oauthBtnStyle}>
                  <span style={{ fontWeight: 800, color: '#98a6ff' }}>Я</span> {t('Войти через Yandex', 'Sign in with Yandex')}
                </button>
                <button type="button" onClick={() => handleOAuth('Discord')} style={oauthBtnStyle}>
                  <span style={{ fontWeight: 800, color: '#98a6ff' }}>D</span> {t('Войти через Discord', 'Sign in with Discord')}
                </button>
              </div>

              {/* Segmented Switch */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  padding: 4,
                  borderRadius: 100,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(152,166,255,0.16)',
                  marginTop: 18,
                }}
              >
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 100,
                    fontWeight: 700,
                    fontSize: 14,
                    background:
                      mode === 'login'
                        ? 'linear-gradient(180deg, rgba(152,166,255,0.65), rgba(84,96,182,0.6))'
                        : 'transparent',
                  }}
                >
                  {t('Авторизация', 'Sign In')}
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  style={{
                    padding: '10px 14px',
                    borderRadius: 100,
                    fontWeight: 700,
                    fontSize: 14,
                    background:
                      mode === 'register'
                        ? 'linear-gradient(180deg, rgba(152,166,255,0.65), rgba(84,96,182,0.6))'
                        : 'transparent',
                  }}
                >
                  {t('Регистрация', 'Register')}
                </button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14, marginTop: 20 }}>
                {mode === 'register' && (
                  <div>
                    <label style={labelStyle}>Никнейм</label>
                    <div style={inputWrapStyle}>
                      <User size={16} color="#9097bf" />
                      <input
                        required
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        placeholder="ShadowUser"
                        style={rawInputStyle}
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label style={labelStyle}>Email</label>
                  <div style={inputWrapStyle}>
                    <Mail size={16} color="#9097bf" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Email"
                      style={rawInputStyle}
                    />
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Пароль</label>
                  <div style={inputWrapStyle}>
                    <Lock size={16} color="#9097bf" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Пароль"
                      style={rawInputStyle}
                    />
                  </div>
                </div>

                {mode === 'register' && (
                  <div>
                    <label style={labelStyle}>Повторите пароль</label>
                    <div style={inputWrapStyle}>
                      <Lock size={16} color="#9097bf" />
                      <input
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Повторите пароль"
                        style={rawInputStyle}
                      />
                    </div>
                  </div>
                )}

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    borderRadius: 14,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(152,166,255,0.14)',
                    fontSize: 13,
                  }}
                >
                  <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={humanCheck}
                      onChange={(e) => setHumanCheck(e.target.checked)}
                    />
                    <span>{t('Подтверждаю что я человек', 'I confirm I am human')}</span>
                  </label>
                  <span style={{ fontSize: 11, color: 'var(--color-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    <ShieldCheck size={13} color="#98a6ff" /> Protected by reCAPTCHA
                  </span>
                </div>

                <button type="submit" className="pill-btn-primary" style={{ width: '100%', padding: '14px 20px' }}>
                  {mode === 'login' ? t('Авторизация', 'Sign In') : t('Создать аккаунт (−15%)', 'Create account (−15%)')}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    loginDemo();
                    navigate(redirectTarget);
                  }}
                  className="pill-btn-ghost"
                  style={{ width: '100%', padding: '11px 16px', fontSize: 13 }}
                >
                  {t('Быстрый демо-вход (Ранг: Бездна · 850 Душ · 450 ₽)', 'Quick Demo Login (Abyss Rank · 850 Souls · 450 ₽)')}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

const oauthBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  padding: '11px 12px',
  borderRadius: 100,
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(152,166,255,0.18)',
  fontSize: 13,
  fontWeight: 700,
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: 12,
  color: 'var(--color-muted)',
  marginBottom: 6,
};

const inputWrapStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '12px 14px',
  borderRadius: 14,
  background: 'rgba(255,255,255,0.035)',
  border: '1px solid rgba(152,166,255,0.18)',
};

const rawInputStyle: React.CSSProperties = {
  flex: 1,
  background: 'transparent',
  border: 'none',
  outline: 'none',
  fontSize: 14,
};
