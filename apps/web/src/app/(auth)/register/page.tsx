'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail, UserRound } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/auth-provider';
import { FormMessage, TextField } from '@/features/auth/components/form-field';
import { cn } from '@/lib/utils';

function passwordStrength(password: string): { score: number; label: string } {
  if (password.length === 0) {
    return { score: 0, label: 'At least 8 characters' };
  }

  let score = 0;

  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;

  const labels = ['A little short', 'Getting there', 'Good and safe', 'Lovely and strong'];
  const label =
    labels[Math.max(0, Math.min(score - 1, labels.length - 1))] ?? 'At least 8 characters';

  return { score, label };
}

export default function RegisterPage() {
  const router = useRouter();
  const { register, status } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmError, setConfirmError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const strength = passwordStrength(password);

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/dashboard');
    }
  }, [router, status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setConfirmError(null);

    if (name.trim().length < 2) {
      setError('Please tell us your name.');
      return;
    }

    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }

    if (password.length < 8) {
      setError('Your password needs at least 8 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setConfirmError('These two passwords do not match yet.');
      return;
    }

    setLoading(true);

    try {
      await register({ name, email, password });
      router.replace('/dashboard');
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'We could not create your account right now. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[1.75rem] border border-ink/10 bg-panel p-6 shadow-[0_30px_70px_-45px_rgba(23,22,16,0.45)] sm:p-8">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
        A fresh start
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-[-0.045em]">Create your space.</h1>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">
        A few details and you are in. No fuss, no long forms.
      </p>

      <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
        {error ? <FormMessage>{error}</FormMessage> : null}

        <TextField
          id="name"
          label="Your name"
          icon={UserRound}
          type="text"
          autoComplete="name"
          placeholder="Maya Kim"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <TextField
          id="email"
          label="Email address"
          icon={Mail}
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <TextField
          id="password"
          label="Choose a password"
          icon={Lock}
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          }
          hint={
            password ? (
              <span className="flex items-center gap-2">
                <span className="flex flex-1 gap-1" aria-hidden="true">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      className={cn(
                        'h-1 flex-1 rounded-full',
                        strength.score >= step ? 'bg-emerald-400' : 'bg-ink/10',
                      )}
                    />
                  ))}
                </span>
                <span className="shrink-0 text-[0.68rem] font-medium text-muted">
                  {strength.label}
                </span>
              </span>
            ) : (
              'A short phrase you will remember works best.'
            )
          }
        />

        <TextField
          id="confirm-password"
          label="Confirm password"
          icon={Lock}
          type={showPassword ? 'text' : 'password'}
          autoComplete="new-password"
          placeholder="One more time"
          value={confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            if (confirmError) setConfirmError(null);
          }}
          error={confirmError ?? undefined}
          required
        />

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          {loading ? 'Creating your space…' : 'Create my account'}
        </Button>
      </form>

      <p className="mt-4 text-center text-[0.7rem] leading-relaxed text-muted/80">
        Free to start. You can change your details or leave whenever you like.
      </p>

      <div className="mt-5 border-t border-ink/10 pt-5 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link
          href="/login"
          className="font-semibold text-ink underline decoration-acid decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}
