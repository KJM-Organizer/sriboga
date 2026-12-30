import React, { useEffect } from 'react';
import { HashRouter, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TicketingProvider } from './context/TicketingContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthGateModal from './components/AuthGateModal';
import LandingPage from './pages/LandingPage';
import FestivalRegisterPage from './pages/FestivalRegisterPage';
import TicketingPage from './pages/TicketingPage';
import MyTicketsPage from './pages/MyTicketsPage';
import ETicketPage from './pages/ETicketPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <AuthProvider>
      <TicketingProvider>
        <HashRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/festival-register" element={<FestivalRegisterPage />} />
                <Route path="/ticketing" element={<TicketingPage />} />
                <Route path="/my-tickets" element={<MyTicketsPage />} />
                <Route path="/e-ticket/:ticketId" element={<ETicketPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
            <Footer />
            <AuthGateModal />
          </div>
        </HashRouter>
      </TicketingProvider>
    </AuthProvider>
  );
}
