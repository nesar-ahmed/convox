import Link from 'next/link';

import { BrandMark } from '@/components/ui/brand-mark';
import { Container } from '@/components/ui/container';

const footerLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Stories', href: '#stories' },
  { label: 'Sign in', href: '/login' },
  { label: 'Create account', href: '/register' },
];

export function HomeFooter() {
  return (
    <footer className="pb-8">
      <Container>
        <div className="flex flex-col gap-8 border-b border-ink/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <BrandMark />
            <div>
              <p className="text-base font-bold tracking-[-0.04em]">convox</p>
              <p className="text-xs text-muted">A calmer place to work together.</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href} className="transition-colors hover:text-ink">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 pt-6 text-[0.7rem] text-muted/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Convox. Made with care for teams everywhere.</p>
          <p>Be kind. Share often. Keep the good ideas moving.</p>
        </div>
      </Container>
    </footer>
  );
}
