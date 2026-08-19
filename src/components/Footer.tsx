import React from 'react';
import { Link } from 'react-router-dom';
import { useProof } from '../context/ProofContext';
import { FlowerDecoration } from './FlowerDecoration';

export const Footer: React.FC = () => {
  const { activeParams, setActiveParams } = useProof();

  return (
    <footer className="bg-surface-container-lowest border-t-2 border-dashed border-on-surface/30 rounded-t-[40px] mt-16 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6 text-center">
        
        {/* Brand */}
        <div className="flex items-center gap-2 text-2xl font-extrabold text-primary">
          <FlowerDecoration variant="daisy" size={32} color="#FFF1A8" spin />
          <span>ProofID 🌼 Zero-Knowledge Universe</span>
        </div>

        {/* Navigation Quick Links */}
        <nav className="flex flex-wrap justify-center gap-6 text-xs sm:text-sm font-bold text-on-surface-variant">
          <Link to="/" className="hover:text-primary hover:underline">Home</Link>
          <Link to="/identity" className="hover:text-primary hover:underline">Identity Enrollment</Link>
          <Link to="/authenticate" className="hover:text-primary hover:underline">Authentication Lab</Link>
          <Link to="/protocol" className="hover:text-primary hover:underline">Protocol Waterfall</Link>
          <Link to="/attack-lab" className="hover:text-primary hover:underline">Attack Lab</Link>
          <Link to="/crypto-lab" className="hover:text-primary hover:underline">Crypto Lab</Link>
          <Link to="/threat-model" className="hover:text-primary hover:underline">Threat Model</Link>
          <Link to="/performance" className="hover:text-primary hover:underline">Benchmarks</Link>
        </nav>

        {/* Cryptographic Subgroup Setting Indicator */}
        <div className="bg-surface-container border border-outline-variant rounded-2xl px-4 py-2 flex flex-wrap items-center justify-center gap-3 text-xs font-mono text-on-surface-variant">
          <span className="font-bold text-primary">Active Subgroup:</span>
          <span>{activeParams.name}</span>
          <span className="text-outline">|</span>
          <span>p={activeParams.p.length > 10 ? `${activeParams.p.slice(0, 8)}...` : activeParams.p}</span>
          <span>q={activeParams.q.length > 10 ? `${activeParams.q.slice(0, 8)}...` : activeParams.q}</span>
          <span>g={activeParams.g}</span>
        </div>

        <p className="text-xs font-medium text-on-surface-variant">
          © {new Date().getFullYear()} ProofID • Built with Zero-Knowledge Cryptography & Protective Playfulness 🌼
        </p>
      </div>
    </footer>
  );
};
