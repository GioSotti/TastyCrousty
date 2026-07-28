import type { ReactNode } from 'react';

interface AuthLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
}

export default function AuthLayout({ eyebrow, title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-paper text-ink md:pl-[420px]">
      <aside className="relative bg-ink text-paper px-10 py-12 md:py-16 flex flex-col justify-between overflow-hidden md:fixed md:inset-y-0 md:left-0 md:w-[420px]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 w-px"
          style={{
            backgroundImage:
              'repeating-linear-gradient(to bottom, rgba(247,245,240,.35) 0 8px, transparent 8px 18px)',
          }}
        />
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-md bg-rust text-paper flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-[18px] h-[18px]">
              <path d="M4 10.5c0-3 3.5-5.5 8-5.5s8 2.5 8 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <rect x="3.5" y="11" width="17" height="2.6" rx="1.3" fill="currentColor" />
              <path d="M4.5 15.5h15c0 2.6-2.2 4-6 4h-3c-3.8 0-6-1.4-6-4Z" fill="currentColor" />
            </svg>
          </span>
          <span className="font-mono text-xs tracking-[0.15em] uppercase text-paper/70">Ytasty Crousty</span>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.15em] uppercase text-rust mb-3">Accès équipe</p>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl leading-[1.05] tracking-tight text-balance">
            Aix · Lyon · Paris
            <br />
            un seul comptoir.
          </h2>
          <p className="text-paper/60 text-sm mt-4 max-w-[32ch]">
            Suivi des commandes, gestion de la carte et pilotage de l'activité — réservés au personnel.
          </p>
        </div>

        <p className="font-mono text-[11px] text-paper/40">© Ytasty Crousty</p>
      </aside>

      <main className="min-h-screen flex items-center px-6 py-14 md:px-16">
        <div className="w-full max-w-sm">
          <p className="font-mono text-xs tracking-[0.15em] uppercase text-ink-soft mb-2">{eyebrow}</p>
          <h1 className="font-display font-extrabold text-2xl mb-1">{title}</h1>
          <p className="text-ink-soft text-sm mb-8">{subtitle}</p>
          {children}
          {footer && <div className="text-sm text-ink-soft mt-8">{footer}</div>}
        </div>
      </main>
    </div>
  );
}
