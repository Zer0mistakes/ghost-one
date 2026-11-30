import React from 'react';
import { Link } from 'react-router-dom';
import { MaskText } from '../components/MaskText';
import { useT } from '../utils/i18n';

interface LegalPageProps {
  type: 'terms' | 'privacy';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const t = useT();
  const isTerms = type === 'terms';

  return (
    <main style={{ paddingTop: 100 }}>
      <div className="ghost-container" style={{ maxWidth: 880 }}>
        <div style={{ fontSize: 13, color: 'var(--color-muted)', display: 'flex', gap: 10 }}>
          <Link to="/" style={{ color: '#c4ceff' }}>{t('Главная', 'Home')}</Link>
          <span>→</span>
          <span>
            {isTerms
              ? t('Пользовательское соглашение', 'Terms of Service')
              : t('Политика конфиденциальности', 'Privacy Policy')}
          </span>
        </div>

        <MaskText as="h1" eager>
          <span className="font-display" style={{ fontSize: 'clamp(36px, 5.5vw, 68px)', display: 'block', marginTop: 22 }}>
            {isTerms
              ? t('ПОЛЬЗОВАТЕЛЬСКОЕ СОГЛАШЕНИЕ', 'TERMS OF SERVICE')
              : t('ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ', 'PRIVACY POLICY')}
          </span>
        </MaskText>

        <div className="ghost-card" style={{ padding: 32, marginTop: 28, display: 'grid', gap: 18, fontSize: 15, lineHeight: 1.65, color: 'var(--color-muted)' }}>
          {isTerms ? (
            <>
              <p style={{ margin: 0 }}>
                1. Настоящее соглашение регулирует порядок предоставления цифровых лицензионных ключей программного обеспечения проекта Ghost.
              </p>
              <p style={{ margin: 0 }}>
                2. Лицензионный ключ выдаётся мгновенно после оплаты и привязывается к аппаратному идентификатору (HWID) пользователя.
              </p>
              <p style={{ margin: 0 }}>
                3. При выходе обновлений софта время активной подписки автоматически замораживается на весь период технических работ.
              </p>
              <p style={{ margin: 0 }}>
                4. Передача аккаунта, попытки реверс-инжиниринга лоадера или накрутка реферальной системы влекут аннулирование лицензии.
              </p>
            </>
          ) : (
            <>
              <p style={{ margin: 0 }}>
                1. Проект Ghost собирает только минимально необходимые данные для выдачи ключей, начисления рангов и работы технической поддержки.
              </p>
              <p style={{ margin: 0 }}>
                2. Email, хэш пароля и привязанные социальные аккаунты хранятся в зашифрованном виде и никогда не передаются третьим лицам.
              </p>
              <p style={{ margin: 0 }}>
                3. Локальные данные демонстрационной сессии и баланса сохраняются в вашем браузере и могут быть очищены в любой момент.
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
};
