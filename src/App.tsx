import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { MusicPage } from './pages/Music';
import { EventsPage } from './pages/Events';
import { StorePage } from './pages/Store';
import { BookingPage } from './pages/Booking';
import { motion, AnimatePresence } from 'motion/react';

import { AuthProvider } from './contexts/AuthContext';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-black">
          <Navbar />
          <main>
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
                <Route path="/music" element={<PageWrapper><MusicPage /></PageWrapper>} />
                <Route path="/events" element={<PageWrapper><EventsPage /></PageWrapper>} />
                <Route path="/store" element={<PageWrapper><StorePage /></PageWrapper>} />
                <Route path="/booking" element={<PageWrapper><BookingPage /></PageWrapper>} />
                <Route path="/admin/login" element={<PageWrapper><AdminLogin /></PageWrapper>} />
                <Route path="/admin" element={<PageWrapper><AdminDashboard /></PageWrapper>} />
              </Routes>
            </AnimatePresence>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);
