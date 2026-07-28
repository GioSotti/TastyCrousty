import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { login } from '../services/authApi';

const inputClass =
  'w-full px-3 py-2.5 rounded-md border border-line bg-paper-dim text-ink font-mono text-sm placeholder:text-ink-soft focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust';
const labelClass = 'block text-xs font-semibold text-ink-soft mb-1.5';

export default function LoginPage() {
  const [identifiant, setIdentifiant] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setError('');
    try {
      await login({ identifiant, password });
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
      return;
    }
    setStatus('idle');
  }

  return (
    <AuthLayout
      eyebrow="Ticket n°001"
      title="Connexion"
      subtitle="Réservé au personnel, à l'administration et à la direction."
      footer={
        <>
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-rust font-semibold hover:underline">
            Créer un compte
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="identifiant" className={labelClass}>Identifiant</label>
          <input
            id="identifiant"
            type="text"
            required
            autoComplete="username"
            value={identifiant}
            onChange={(e) => setIdentifiant(e.target.value)}
            className={inputClass}
            placeholder="jdupont42"
          />
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>Mot de passe</label>
          <input
            id="password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            placeholder="••••••••••••"
          />
        </div>

        {status === 'error' && (
          <p className="text-sm text-rust bg-rust-light rounded-md px-3 py-2 font-mono">{error}</p>
        )}

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full bg-ink text-paper font-semibold text-sm rounded-md py-3 mt-2 hover:bg-rust transition-colors disabled:opacity-50"
        >
          {status === 'loading' ? 'Connexion…' : 'Se connecter'}
        </button>
      </form>
    </AuthLayout>
  );
}
