import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useProof } from '../context/ProofContext';
import { Avatar } from './Avatar';
import { 
  Home, 
  User, 
  KeyRound, 
  ArrowLeftRight, 
  ShieldAlert, 
  FlaskConical, 
  ShieldCheck, 
  History, 
  Zap, 
  Layers, 
  Menu, 
  X,
  Code2
} from 'lucide-react';

export const NAV_LINKS = [
  { path: '/', label: 'Home', icon: Home, emoji: '🏠' },
  { path: '/identity', label: 'Identity', icon: User, emoji: '👤' },
  { path: '/authenticate', label: 'Authenticate', icon: KeyRound, emoji: '🔑' },
  { path: '/protocol', label: 'Protocol', icon: ArrowLeftRight, emoji: '🔄' },
  { path: '/attack-lab', label: 'Attack Lab', icon: ShieldAlert, emoji: '🛡️' },
  { path: '/crypto-lab', label: 'Crypto Lab', icon: FlaskConical, emoji: '🔬' },
  { path: '/threat-model', label: 'Threat Model', icon: ShieldCheck, emoji: '🛡️' },
  { path: '/sessions', label: 'Sessions', icon: History, emoji: '⏱️' },
  { path: '/performance', label: 'Performance', icon: Zap, emoji: '⚡' },
  { path: '/architecture', label: 'Architecture', icon: Layers, emoji: '🏛️' }
];

export const Navbar: React.FC = () => {
  const { identity, isTechMode, setIsTechMode } = useProof();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface/90 backdrop-blur-md border-b-[2px] border-on-surface shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-extrabold text-xl sm:text-2xl text-primary hover:scale-105 transition-transform"
          >
            <span className="text-2xl sm:text-3xl animate-spin-slow">🌼</span>
            <span className="tracking-tight text-on-surface">Proof<span className="text-primary">ID</span></span>
            <span className="hidden sm:inline-block text-[11px] uppercase tracking-widest font-mono bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full border border-on-surface/40">
              Zero Knowledge
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1.5 font-bold text-xs 2xl:text-sm">
            {NAV_LINKS.map(link => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) =>
                    `flex items-center gap-1.5 px-3 py-2 rounded-full transition-all ${
                      isActive
                        ? 'bg-primary-container text-on-primary-container border-2 border-on-surface shadow-sticker-sm font-extrabold translate-y-[-1px]'
                        : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                    }`
                  }
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </nav>

          {/* Action Chips & Active User Avatar */}
          <div className="flex items-center gap-2.5 sm:gap-4">
            {/* Tech Mode Toggle */}
            <button
              type="button"
              onClick={() => setIsTechMode(prev => !prev)}
              title="Toggle Deep Cryptographic Math Layer"
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full border-[1.5px] border-on-surface text-xs font-bold transition-all ${
                isTechMode
                  ? 'bg-secondary-container text-on-secondary-container shadow-sticker-sm'
                  : 'bg-surface text-on-surface-variant hover:bg-surface-container'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Math Layer: {isTechMode ? 'ON' : 'OFF'}</span>
            </button>

            {/* Current Active Avatar Badge */}
            <Link
              to="/identity"
              title="Edit ProofID Identity & Avatar"
              className="flex items-center gap-2 bg-primary-container border-[2px] border-on-surface rounded-full py-1 px-2.5 sm:px-3 shadow-sticker-sm hover:scale-105 active:scale-95 transition-transform"
            >
              <Avatar config={identity.avatar} size="xs" />
              <span className="font-bold text-xs sm:text-sm text-on-surface truncate max-w-[80px] sm:max-w-[110px]">
                {identity.username}
              </span>
            </Link>

            {/* Mobile menu hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="xl:hidden p-2 rounded-xl border-[2px] border-on-surface bg-surface hover:bg-surface-container transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-b-2 border-on-surface px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-4 duration-200">
          <div className="grid grid-cols-2 gap-2 pt-2">
            {NAV_LINKS.map(link => {
              const Icon = link.icon;
              return (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl border-2 text-xs font-bold transition-all ${
                      isActive
                        ? 'bg-primary-container border-on-surface text-on-surface shadow-sticker-sm'
                        : 'border-transparent text-on-surface-variant hover:bg-surface-container'
                    }`
                  }
                >
                  <span className="text-base">{link.emoji}</span>
                  <span>{link.label}</span>
                </NavLink>
              );
            })}
          </div>

          <div className="pt-3 border-t border-dashed border-outline-variant flex items-center justify-between">
            <span className="text-xs font-bold text-on-surface">Dual-Layer Math Inspector:</span>
            <button
              type="button"
              onClick={() => setIsTechMode(prev => !prev)}
              className={`px-3 py-1 rounded-full border border-on-surface text-xs font-bold ${
                isTechMode ? 'bg-secondary-container' : 'bg-surface'
              }`}
            >
              {isTechMode ? 'Active (Dual Layer)' : 'Friendly Only'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
