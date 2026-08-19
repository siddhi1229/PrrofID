import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ProofProvider } from './context/ProofContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Pages
import { HomePage } from './pages/HomePage';
import { IdentityPage } from './pages/IdentityPage';
import { AuthenticatePage } from './pages/AuthenticatePage';
import { ProtocolPage } from './pages/ProtocolPage';
import { AttackLabPage } from './pages/AttackLabPage';
import { CryptoLabPage } from './pages/CryptoLabPage';
import { ThreatModelPage } from './pages/ThreatModelPage';
import { SessionsPage } from './pages/SessionsPage';
import { PerformancePage } from './pages/PerformancePage';
import { ArchitecturePage } from './pages/ArchitecturePage';

export const App: React.FC = () => {
  return (
    <ProofProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-primary-container text-on-surface selection:bg-secondary-container selection:text-on-secondary-container">
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/identity" element={<IdentityPage />} />
              <Route path="/authenticate" element={<AuthenticatePage />} />
              <Route path="/protocol" element={<ProtocolPage />} />
              <Route path="/attack-lab" element={<AttackLabPage />} />
              <Route path="/crypto-lab" element={<CryptoLabPage />} />
              <Route path="/threat-model" element={<ThreatModelPage />} />
              <Route path="/sessions" element={<SessionsPage />} />
              <Route path="/performance" element={<PerformancePage />} />
              <Route path="/architecture" element={<ArchitecturePage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </ProofProvider>
  );
};

export default App;
