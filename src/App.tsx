import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { MessageCircle } from 'lucide-react';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { RankingPage } from './pages/RankingPage';
import { ReferralPage } from './pages/ReferralPage';
import { MediaPartnershipPage } from './pages/MediaPartnershipPage';
import { GiveawayPage } from './pages/GiveawayPage';
import { AuthPage } from './pages/AuthPage';
import { ProfilePage } from './pages/ProfilePage';
import { RoulettePage } from './pages/RoulettePage';
import { ProfileReferralsPage } from './pages/ProfileReferralsPage';
import { ProfilePartnerPage } from './pages/ProfilePartnerPage';
import { InstructionsPage } from './pages/InstructionsPage';
import { FaqPage } from './pages/FaqPage';
import { LegalPage } from './pages/LegalPage';

function AppLayout() {
  const [supportOpen, setSupportOpen] = useState(false);

  return (
    <>
      <Header supportOpen={supportOpen} setSupportOpen={setSupportOpen} />

      <Routes>
        <Route path="/" element={<HomePage onOpenSupport={() => setSupportOpen(true)} />} />
        <Route path="/en" element={<HomePage onOpenSupport={() => setSupportOpen(true)} />} />
        <Route path="/ranking-system" element={<RankingPage />} />
        <Route path="/referral-program" element={<ReferralPage />} />
        <Route path="/media-partnership" element={<MediaPartnershipPage />} />
        <Route path="/giveaway" element={<GiveawayPage />} />
        <Route path="/instructions" element={<InstructionsPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/terms" element={<LegalPage type="terms" />} />
        <Route path="/privacy" element={<LegalPage type="privacy" />} />

        <Route path="/auth/login" element={<AuthPage initialMode="login" />} />
        <Route path="/auth/register" element={<AuthPage initialMode="register" />} />

        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/profile/roulette" element={<RoulettePage />} />
        <Route path="/profile/referral-system" element={<ProfileReferralsPage />} />
        <Route path="/profile/partner" element={<ProfilePartnerPage />} />

        <Route path="/:slug" element={<ProductPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Footer onOpenSupport={() => setSupportOpen(true)} />

      {/* Floating Bottom-Right Lavender Support Widget (1-to-1 with ghost.one) */}
      <button
        type="button"
        aria-label="Support"
        onClick={() => setSupportOpen(true)}
        style={{
          position: 'fixed',
          right: 26,
          bottom: 26,
          zIndex: 55,
          width: 56,
          height: 56,
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            'linear-gradient(180deg, rgba(168, 180, 255, 0.85) 0%, rgba(104, 118, 224, 0.85) 100%)',
          border: '1px solid rgba(220, 228, 255, 0.45)',
          boxShadow: '0 10px 30px rgba(132, 148, 255, 0.4)',
          transition: 'transform 0.25s var(--hover-ease)',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08) translateY(-2px)')}
        onMouseLeave={(e) => (e.currentTarget.style.transform = 'none')}
      >
        <MessageCircle size={24} fill="#ffffff" color="#ffffff" />
      </button>

      <Toaster
        position="top-center"
        toastOptions={{
          style: {
            background: '#0e121e',
            color: '#ffffff',
            border: '1px solid rgba(152, 166, 255, 0.3)',
            borderRadius: '14px',
            fontSize: '14px',
          },
        }}
      />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppLayout />
      </StoreProvider>
    </BrowserRouter>
  );
}
