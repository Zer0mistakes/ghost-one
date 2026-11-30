import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { User, Sparkles, Users, BarChart3, LogOut, LogIn } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useT } from '../utils/i18n';
import { RANK_EN } from '../data/translations';

interface ProfileShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export const ProfileShell: React.FC<ProfileShellProps> = ({ title, subtitle, children }) => {
  const { user, currentRank, balance, souls, logout, loginDemo } = useStore();
  const t = useT();
  const location = useLocation();

  if (!user) {
    return (
      <main style={{ paddingTop: 110, paddingBottom: 60 }}>
        <div className="ghost-container" style={{ maxWidth: 640 }}>
          <div className="ghost-card" style={{ padding: 40, textAlign: 'center' }}>
            <h1 className="font-display" style={{ fontSize: 44, margin: 0 }}>
              {t('ТРЕБУЕТСЯ АВТОРИЗАЦИЯ', 'AUTHENTICATION REQUIRED')}
            </h1>
            <p style={{ color: 'var(--color-muted)', fontSize: 15, marginTop: 12, lineHeight: 1.55 }}>
              {t(
                'Разделы личного кабинета (профиль, рулетка «Душ», реферальный баланс и партнёрский дашборд) доступны после входа в аккаунт.',
                'Dashboard sections (profile, Soul roulette, referral balance, and partner analytics) require signing in.'
              )}
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
              <Link
                to={`/auth/login?redirect=${encodeURIComponent(location.pathname)}`}
                className="pill-btn-primary"
              >
                <LogIn size={16} /> {t('Войти в аккаунт', 'Sign in')}
              </Link>
              <button type="button" onClick={loginDemo} className="pill-btn-secondary">
                {t('Войти в демо-аккаунт', 'Sign in with Demo account')}
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const tabs = [
    { path: '/profile', label: t('Кабинет и ключи', 'Profile & keys'), icon: User },
    { path: '/profile/roulette', label: t('Рулетка', 'Roulette'), icon: Sparkles },
    { path: '/profile/referral-system', label: t('Рефералы', 'Referrals'), icon: Users },
    { path: '/profile/partner', label: t('Партнёрка', 'Partner'), icon: BarChart3 },
  ];

  const rankName = t(currentRank.name, RANK_EN[currentRank.id]?.name || currentRank.name);

  return (
    <main style={{ paddingTop: 98, paddingBottom: 40 }}>
      <div className="ghost-container">
        {/* Top Profile Header */}
        <div
          className="ghost-card"
          style={{
            padding: '24px 28px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 20,
            background: 'radial-gradient(ellipse 70% 100% at 85% 20%, rgba(152,166,255,0.16), #090b12 72%)',
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: '#98a6ff', fontWeight: 700, letterSpacing: '0.08em' }}>
              {user.nickname} · {t('РАНГ', 'RANK')} «{rankName.toUpperCase()}» (−{currentRank.discountPercent}%)
            </div>
            <h1 className="font-display" style={{ fontSize: 'clamp(34px, 4.5vw, 54px)', margin: '4px 0 0' }}>
              {title}
            </h1>
            <p style={{ color: 'var(--color-muted)', fontSize: 14, margin: '6px 0 0' }}>{subtitle}</p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div style={statChipStyle}>
              <span style={{ fontSize: 11, color: 'var(--color-muted)' }}>{t('Баланс', 'Balance')}</span>
              <strong style={{ fontSize: 18, color: '#8fffb6' }}>{balance.toLocaleString('ru-RU')} ₽</strong>
            </div>
            <div style={statChipStyle}>
              <span style={{ fontSize: 11, color: 'var(--color-muted)' }}>{t('Души', 'Souls')}</span>
              <strong style={{ fontSize: 18, color: '#c4ceff' }}>{souls.toLocaleString('ru-RU')}</strong>
            </div>
            <button type="button" onClick={logout} className="pill-btn-ghost" style={{ padding: '10px 16px' }}>
              <LogOut size={15} /> {t('Выйти', 'Log out')}
            </button>
          </div>
        </div>

        {/* Sub-route Navigation Pills */}
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 20, marginBottom: 28 }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = location.pathname === tab.path;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={active ? 'pill-btn-primary' : 'pill-btn-ghost'}
                style={{ padding: '10px 18px', fontSize: 14 }}
              >
                <Icon size={15} /> {tab.label}
              </Link>
            );
          })}
        </div>

        {children}
      </div>
    </main>
  );
};

const statChipStyle: React.CSSProperties = {
  padding: '10px 16px',
  borderRadius: 16,
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(152,166,255,0.2)',
  display: 'flex',
  flexDirection: 'column',
};
