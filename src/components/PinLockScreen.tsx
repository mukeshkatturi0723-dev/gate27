import React, { useState } from 'react';
import { Check, Copy, Eye, EyeOff, KeyRound, Lock, ShieldCheck, Smartphone } from 'lucide-react';
import {
  createPinAndSyncKey,
  importSyncKeyWithPin,
  loadStoredPinAuth,
  verifyLocalPin
} from '../store/pinAuth';

interface Props {
  onUnlocked: (restoredFromSync?: boolean) => void;
}

export const PinLockScreen: React.FC<Props> = ({ onUnlocked }) => {
  const existingAuth = loadStoredPinAuth();
  const [mode, setMode] = useState<'unlock' | 'create' | 'import'>(existingAuth ? 'unlock' : 'create');

  const [pin, setPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [syncKeyInput, setSyncKeyInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  // Shown right after creating a PIN on a new device so user can copy their Sync Key
  const [generatedKey, setGeneratedKey] = useState('');
  const [copied, setCopied] = useState(false);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (pin.length < 4) {
      setError('Enter your 4–6 digit PIN.');
      return;
    }
    setBusy(true);
    const ok = await verifyLocalPin(pin);
    setBusy(false);
    if (ok) {
      onUnlocked(false);
    } else {
      setError('Incorrect PIN. Try again or use a Sync Key from another device.');
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^\d{4,6}$/.test(pin)) {
      setError('PIN must be 4 to 6 digits (numbers only).');
      return;
    }
    if (pin !== confirmPin) {
      setError('PINs do not match.');
      return;
    }
    setBusy(true);
    const { syncKey } = await createPinAndSyncKey(pin);
    setBusy(false);
    setGeneratedKey(syncKey);
  };

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!syncKeyInput.trim()) {
      setError('Paste the Sync Key from your other device.');
      return;
    }
    if (!/^\d{4,6}$/.test(pin)) {
      setError('Enter your 4–6 digit PIN.');
      return;
    }
    setBusy(true);
    const res = await importSyncKeyWithPin(syncKeyInput, pin);
    setBusy(false);
    if (!res.ok) {
      setError(res.error || 'Failed to verify Sync Key.');
      return;
    }
    onUnlocked(true);
  };

  const copyKey = async () => {
    try {
      await navigator.clipboard.writeText(generatedKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  if (generatedKey) {
    return (
      <div className="pin-screen">
        <div className="card pin-card stack-md">
          <div className="row-gap">
            <ShieldCheck size={24} color="var(--success)" />
            <div>
              <h2 style={{ margin: 0, fontSize: 18 }}>PIN Created &amp; Sync Key Ready!</h2>
              <p className="small muted" style={{ margin: '2px 0 0' }}>
                Save this key to unlock with the <strong>same PIN</strong> on your mobile or another laptop.
              </p>
            </div>
          </div>

          <div className="v-card-elevated stack-sm">
            <div className="small muted">Your Cross-Device Sync Key:</div>
            <textarea
              readOnly
              className="v-textarea"
              rows={3}
              value={generatedKey}
              style={{ fontFamily: 'monospace', fontSize: 11.5 }}
            />
            <div className="row-gap" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-sm btn-secondary" onClick={copyKey}>
                {copied ? <Check size={14} /> : <Copy size={14} />}
                {copied ? 'Copied!' : 'Copy Sync Key'}
              </button>
              <button type="button" className="btn btn-sm" onClick={() => onUnlocked(false)}>
                Enter GATE Studio →
              </button>
            </div>
          </div>
          <p className="tiny muted" style={{ margin: 0 }}>
            Tip: You can also copy an updated Sync Key anytime from <strong>Settings → Device PIN &amp; Sync Key</strong>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pin-screen">
      <div className="card pin-card stack-md">
        <div className="row-gap" style={{ justifyContent: 'space-between' }}>
          <div className="row-gap">
            <div className="pin-icon-box">
              <Lock size={20} color="var(--accent-blue)" />
            </div>
            <div>
              <h1 style={{ margin: 0, fontSize: 18 }}>GATE 2027 Master Studio</h1>
              <p className="small muted" style={{ margin: '2px 0 0' }}>
                Entry PIN Protection • Laptop &amp; Mobile Sync
              </p>
            </div>
          </div>
        </div>

        <div className="row-gap" style={{ flexWrap: 'wrap' }}>
          {existingAuth && (
            <button
              type="button"
              className={`pill-btn ${mode === 'unlock' ? 'active' : ''}`}
              onClick={() => { setMode('unlock'); setError(''); }}
            >
              <Lock size={12} /> Enter PIN
            </button>
          )}
          <button
            type="button"
            className={`pill-btn ${mode === 'create' ? 'active' : ''}`}
            onClick={() => { setMode('create'); setError(''); }}
          >
            <Smartphone size={12} /> New Device (Create PIN)
          </button>
          <button
            type="button"
            className={`pill-btn ${mode === 'import' ? 'active' : ''}`}
            onClick={() => { setMode('import'); setError(''); }}
          >
            <KeyRound size={12} /> Use Key (Other Device)
          </button>
        </div>

        {mode === 'unlock' && (
          <form className="stack-sm" onSubmit={handleUnlock}>
            <label className="small muted">Enter your 4–6 digit Entry PIN</label>
            <div className="row-gap">
              <input
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={6}
                autoFocus
                className="v-input"
                placeholder="••••"
                value={pin}
                onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
              />
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowPin(s => !s)}
                title={showPin ? 'Hide PIN' : 'Show PIN'}
              >
                {showPin ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
            {error && <div className="small" style={{ color: 'var(--danger)' }}>{error}</div>}
            <button type="submit" className="btn" disabled={busy}>
              {busy ? 'Verifying...' : 'Unlock Studio →'}
            </button>
          </form>
        )}

        {mode === 'create' && (
          <form className="stack-sm" onSubmit={handleCreate}>
            <p className="small muted" style={{ margin: 0 }}>
              First time on this device? Create a 4–6 digit PIN. We&apos;ll give you a <strong>Sync Key</strong> so you can use this same PIN on your mobile &amp; laptop.
            </p>
            <label className="small muted">Create PIN (4–6 digits)</label>
            <input
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              maxLength={6}
              autoFocus
              className="v-input"
              placeholder="Enter 4–6 digits"
              value={pin}
              onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
            />
            <label className="small muted">Confirm PIN</label>
            <input
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              maxLength={6}
              className="v-input"
              placeholder="Re-enter PIN"
              value={confirmPin}
              onChange={e => setConfirmPin(e.target.value.replace(/\D/g, ''))}
            />
            <label className="row-gap small muted" style={{ cursor: 'pointer' }}>
              <input type="checkbox" checked={showPin} onChange={e => setShowPin(e.target.checked)} />
              Show PIN digits
            </label>
            {error && <div className="small" style={{ color: 'var(--danger)' }}>{error}</div>}
            <button type="submit" className="btn" disabled={busy}>
              {busy ? 'Creating...' : 'Create PIN & Generate Key'}
            </button>
          </form>
        )}

        {mode === 'import' && (
          <form className="stack-sm" onSubmit={handleImport}>
            <p className="small muted" style={{ margin: 0 }}>
              Already set up on another device? Paste your <strong>Sync Key</strong> and enter the <strong>same PIN</strong>.
            </p>
            <label className="small muted">Sync Key (starts with GATE27-)</label>
            <textarea
              className="v-textarea"
              rows={3}
              placeholder="GATE27-..."
              value={syncKeyInput}
              onChange={e => setSyncKeyInput(e.target.value)}
              style={{ fontFamily: 'monospace', fontSize: 11.5 }}
            />
            <label className="small muted">Your Existing PIN (4–6 digits)</label>
            <input
              type={showPin ? 'text' : 'password'}
              inputMode="numeric"
              maxLength={6}
              className="v-input"
              placeholder="••••"
              value={pin}
              onChange={e => setPin(e.target.value.replace(/\D/g, ''))}
            />
            {error && <div className="small" style={{ color: 'var(--danger)' }}>{error}</div>}
            <button type="submit" className="btn" disabled={busy}>
              {busy ? 'Verifying Key...' : 'Link Device & Unlock →'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
