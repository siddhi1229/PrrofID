import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useProof } from '../context/ProofContext';
import { Avatar } from '../components/Avatar';
import { FlowerDecoration } from '../components/FlowerDecoration';
import { Sticker } from '../components/Sticker';
import { 
  History, 
  Trash2, 
  Download, 
  CheckCircle2, 
  XCircle, 
  ShieldAlert, 
  ArrowRight, 
  KeyRound,
  ExternalLink,
  Sparkles
} from 'lucide-react';

export const SessionsPage: React.FC = () => {
  const { sessions, clearSessions } = useProof();
  const navigate = useNavigate();

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(sessions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `proofid_session_audit_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 bg-surface px-4 py-1.5 rounded-full border border-on-surface/30 text-xs font-extrabold text-primary mb-3 sticker-shadow-sm">
          <History className="w-4 h-4 text-primary" />
          <span>Cryptographic Audit Trail</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-on-surface tracking-tight">
          Session History ⏱️
        </h1>
        <p className="text-sm sm:text-base text-on-surface-variant font-medium mt-2">
          Your complete verification journal. Inspect past zero-knowledge handshakes, blocked attack attempts, and protocol invariants.
        </p>
      </div>

      {/* Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs sm:text-sm font-extrabold text-on-surface flex items-center gap-2">
          <span>Logged Handshakes:</span>
          <span className="bg-primary-container text-on-primary-container px-2.5 py-0.5 rounded-full border border-on-surface/30 font-mono font-black">
            {sessions.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {sessions.length > 0 && (
            <>
              <button
                type="button"
                onClick={handleExportJSON}
                className="bg-surface text-on-surface font-bold text-xs px-4 py-2 rounded-xl border border-on-surface sticker-btn flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Audit JSON</span>
              </button>

              <button
                type="button"
                onClick={clearSessions}
                className="bg-surface text-error hover:bg-error-container font-bold text-xs px-3 py-2 rounded-xl border border-error transition-colors flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear History</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Session List */}
      {sessions.length === 0 ? (
        <Sticker variant="cream" shadow="md" className="p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary-container border-2 border-on-surface flex items-center justify-center mx-auto text-3xl shadow-sm">
            🌼
          </div>
          <h3 className="text-xl font-extrabold text-on-surface">No Session History Yet</h3>
          <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto font-medium">
            Run your first zero-knowledge authentication to generate an interactive audit trail entry.
          </p>
          <Link
            to="/authenticate"
            className="inline-flex items-center gap-2 bg-primary text-on-primary font-bold text-xs sm:text-sm px-6 py-3 rounded-full border border-on-surface sticker-btn"
          >
            <KeyRound className="w-4 h-4" />
            <span>Launch Authentication Lab</span>
          </Link>
        </Sticker>
      ) : (
        <div className="space-y-4">
          {sessions.map(sess => {
            const isSuccess = sess.status === 'success';
            const isBlocked = sess.status === 'attack_blocked';

            return (
              <Sticker
                key={sess.id}
                variant={isSuccess ? 'cream' : isBlocked ? 'coral' : 'white'}
                shadow="sm"
                className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:translate-y-[-2px] transition-transform"
              >
                {/* Left: Avatar & Identity info */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border-2 border-on-surface bg-surface flex items-center justify-center shadow-sm overflow-hidden flex-shrink-0">
                    <Avatar config={sess.avatar} size="sm" />
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-sm sm:text-base text-on-surface">
                        {sess.username}
                      </span>
                      <span className="text-[10px] text-on-surface-variant font-mono font-medium">
                        • {sess.timestamp}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-1">
                      {isSuccess ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-mint px-2 py-0.5 rounded-md border border-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Authentication Successful</span>
                        </span>
                      ) : isBlocked ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-error bg-error-container px-2 py-0.5 rounded-md border border-error">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          <span>Attack Blocked ({sess.attackType || 'Mischief'})</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-error bg-error-container px-2 py-0.5 rounded-md border border-error">
                          <XCircle className="w-3.5 h-3.5" />
                          <span>Proof Rejected</span>
                        </span>
                      )}

                      <span className="text-[10px] text-on-surface-variant font-mono hidden sm:inline">
                        (Secret Leaked: 0 bits)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Math Payload Preview & Action */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
                  <div className="bg-surface p-2 rounded-xl border border-outline-variant font-mono text-[11px] text-on-surface-variant flex items-center gap-2">
                    <span>t={sess.details.commitment}</span>
                    <span>c={sess.details.challenge}</span>
                    <span>s={sess.details.response}</span>
                    <span className="font-bold text-primary font-sans text-xs">
                      {sess.details.timeMs}ms
                    </span>
                  </div>

                  <Link
                    to="/protocol"
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1 bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant"
                  >
                    <span>Inspect</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </Sticker>
            );
          })}
        </div>
      )}

    </div>
  );
};
