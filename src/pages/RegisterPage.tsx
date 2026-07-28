import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout';
import { register } from '../services/authApi';
import { identifiantChecks, passwordChecks, allValid } from '../lib/validation';

const inputClass =
  'w-full px-3 py-2.5 rounded-md border border-line bg-paper-dim text-ink font-mono text-sm placeholder:text-ink-soft focus:outline-none focus:border-rust focus:ring-1 focus:ring-rust';
const labelClass = 'block text-xs font-semibold text-ink-soft mb-1.5';

const ROLES = [
  { value: 'personnel', label: 'Personnel' },
  { value: 'direction', label: 'Direction' },
  { value: 'administrateur', label: 'Administrateur' },
] as const;

const RESTAURANTS = ['Ytasty Crousty Aix', 'Ytasty Crousty Lyon', 'Ytasty Crousty Paris'];

function RuleList({ checks }: { checks: { label: string; valid: boolean }[] }) {
  return (
    <ul className="mt-1.5 space-y-0.5">
      {checks.map((c) => (
        <li
          key={c.label}
          className={`text-xs font-mono flex items-center gap-1.5 ${c.valid ? 'text-ink' : 'text-ink-soft'}`}
        >
          <span className={c.valid ? 'text-rust' : ''}>{c.valid ? '✓' : '·'}</span>
          {c.label}
        </li>
      ))}
    </ul>
  );
}

export default function RegisterPage() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [identifiant, setIdentifiant] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<(typeof ROLES)[number]['value']>('personnel');
  const [restaurant, setRestaurant] = useState(RESTAURANTS[0]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle');
  const [error, setError] = useState('');

  const idChecks = identifiantChecks(identifiant);
  const pwChecks = passwordChecks(password);
  const formValid = allValid(idChecks) && allValid(pwChecks) && nom.trim() && prenom.trim();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!formValid) return;
    setStatus('loading');
    setError('');
    try {
      await register({ nom, prenom, identifiant, password, role, restaurant });
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
      return;
    }
    setStatus('idle');
  }

  return (
    <AuthLayout
      eyebrow="Ticket n°002"
      title="Créer un compte"
      subtitle="Réservé à l'administrateur : création des comptes personnel, direction et administration."
      footer={
        <>
          Déjà un compte ?{' '}
          <Link to="/login" className="text-rust font-semibold hover:underline">
            Se connecter
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="prenom" className={labelClass}>Prénom</label>
            <input id="prenom" type="text" required value={prenom} onChange={(e) => setPrenom(e.target.value)} className={inputClass} />
          </div>
          <div>
            <label htmlFor="nom" className={labelClass}>Nom</label>
            <input id="nom" type="text" required value={nom} onChange={(e) => setNom(e.target.value)} className={inputClass} />
          </div>
        </div>

        <div>
          <label htmlFor="identifiant" className={labelClass}>Identifiant</label>
          <input
            id="identifiant"
            type="text"
            required
            value={identifiant}
            onChange={(e) => setIdentifiant(e.target.value)}
            className={inputClass}
            placeholder="jdupont42"
          />
          {identifiant.length > 0 && <RuleList checks={idChecks} />}
        </div>

        <div>
          <label htmlFor="password" className={labelClass}>Mot de passe</label>
          <input
            id="password"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={inputClass}
            placeholder="••••••••••••"
          />
          {password.length > 0 && <RuleList checks={pwChecks} />}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="role" className={labelClass}>Rôle</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value as typeof role)}
              className={inputClass}
            >
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="restaurant" className={labelClass}>Restaurant</label>
            <select
              id="restaurant"
              value={restaurant}
              onChange={(e) => setRestaurant(e.target.value)}
              className={inputClass}
            >
              {RESTAURANTS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>

        {status === 'error' && (
          <p className="text-sm text-rust bg-rust-light rounded-md px-3 py-2 font-mono">{error}</p>
        )}

        <button
          type="submit"
          disabled={status === 'loading' || !formValid}
          className="w-full bg-ink text-paper font-semibold text-sm rounded-md py-3 mt-2 hover:bg-rust transition-colors disabled:opacity-40"
        >
          {status === 'loading' ? 'Création…' : 'Créer le compte'}
        </button>
      </form>
    </AuthLayout>
  );
}
