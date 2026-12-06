'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/auth-provider';
import { FormMessage, TextField } from '@/features/auth/components/form-field';

export default function LoginPage() {
  const router = useRouter();
  const { login, status } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/dashboard');
    }
  }, [router, status]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!email.trim() || !password) {
      setError('Please enter your email and password.');
      return;
    }

    setLoading(true);

    try {
      await login({ email, password });
      router.replace('/dashboard');
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'We could not sign you in right now. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-[1.75rem] border border-ink/10 bg-panel p-6 shadow-[0_30px_70px_-45px_rgba(23,22,16,0.45)] sm:p-8">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-muted">
        Welcome back
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-[-0.045em]">Sign in to your space.</h1>
      <p className="mt-2.5 text-sm leading-relaxed text-muted">
        Pick up where you left off. Your conversations and your people are waiting.
      </p>

      <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
        {error ? <FormMessage>{error}</FormMessage> : null}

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
          label="Password"
          icon={Lock}
          type={showPassword ? 'text' : 'password'}
          autoComplete="current-password"
          placeholder="Your password"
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
        />

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          {loading ? 'Signing you in…' : 'Sign in'}
        </Button>
      </form>

      <div className="mt-6 border-t border-ink/10 pt-5 text-center text-sm text-muted">
        New to Convox?{' '}
        <Link
          href="/register"
          className="font-semibold text-ink underline decoration-acid decoration-2 underline-offset-4 transition-colors hover:decoration-ink"
        >
          Create your account
        </Link>
      </div>
    </div>
  );
}
