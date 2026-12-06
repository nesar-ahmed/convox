'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronsUpDown,
  Compass,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Menu,
  MessageCircle,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Sparkles,
  UserRound,
  Users,
  X,
} from 'lucide-react';
import type { UserProfile } from '@convox/shared';

import { Avatar } from '@/components/ui/avatar';
import { BrandMark } from '@/components/ui/brand-mark';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/features/auth/auth-provider';
import { firstName } from '@/features/profile/format';
import { accessRoleLabel } from '@/features/workspace/format';
import { useWorkspaces, WorkspaceProvider } from '@/features/workspace/workspace-provider';
import { cn } from '@/lib/utils';

const navigation = [
  { label: 'Overview', href: '/dashboard', icon: LayoutDashboard },
  { label: 'My profile', href: '/dashboard/profile', icon: UserRound },
];

const soon = [
  { label: 'Conversations', icon: MessageCircle },
  { label: 'People', icon: Users },
  { label: 'Settings', icon: Settings },
];

function FullScreenLoader({ text }: { text: string }) {
  return (
    <div className="grid min-h-screen place-items-center bg-canvas px-6">
      <div className="flex flex-col items-center gap-4 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-ink text-acid">
          <LoaderCircle className="size-5 animate-spin" aria-hidden="true" />
        </span>
        <p className="text-sm font-medium text-muted">{text}</p>
      </div>
    </div>
  );
}

function UserMenu({ user }: { user: UserProfile }) {
  const router = useRouter();
  const { logout } = useAuth();
  const { activeWorkspace } = useWorkspaces();
  const [open, setOpen] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  async function handleSignOut() {
    setLeaving(true);

    try {
      await logout();
      router.replace('/login');
    } finally {
      setLeaving(false);
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-2 rounded-full border border-ink/10 bg-panel/80 py-1.5 pl-1.5 pr-3 text-left transition-colors hover:border-ink/25 hover:bg-panel"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Avatar name={user.name} tone={user.avatarTone} size="sm" />
        <span className="hidden min-w-0 sm:block">
          <span className="block max-w-[9rem] truncate text-xs font-bold tracking-[-0.01em]">
            {user.name}
          </span>
          <span className="block max-w-[9rem] truncate text-[0.6rem] text-muted">
            {activeWorkspace ? accessRoleLabel(activeWorkspace.accessRole) : 'Member'}
          </span>
        </span>
        <ChevronDown
          className={cn('size-3.5 text-muted transition-transform', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-ink/10 bg-panel p-1.5 shadow-[0_24px_60px_-28px_rgba(23,22,16,0.5)]"
        >
          <div className="border-b border-ink/10 px-3 py-2.5">
            <p className="truncate text-xs font-bold tracking-[-0.01em]">{user.name}</p>
            <p className="truncate text-[0.65rem] text-muted">{user.email}</p>
          </div>

          <Link
            href="/dashboard"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-ink/5"
          >
            <LayoutDashboard className="size-4 text-muted" aria-hidden="true" />
            Dashboard
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={handleSignOut}
            disabled={leaving}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
          >
            {leaving ? (
              <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
            ) : (
              <LogOut className="size-4" aria-hidden="true" />
            )}
            Log out
          </button>
        </div>
      ) : null}
    </div>
  );
}

function WorkspaceSwitcher({ collapsed }: { collapsed: boolean }) {
  const { workspaces, activeWorkspace, selectWorkspace } = useWorkspaces();
  const [open, setOpen] = useState(false);
  const hasChoices = workspaces.length > 1;

  if (!activeWorkspace) {
    return null;
  }

  const choices = hasChoices ? (
    <div
      className={cn(
        'z-50 space-y-1 rounded-xl border border-ink/10 bg-panel p-1.5 shadow-[0_18px_45px_-24px_rgba(23,22,16,0.5)]',
        collapsed ? 'absolute left-full top-0 ml-2 w-56' : 'absolute left-0 top-full mt-1.5 w-full',
      )}
    >
      {workspaces.map((workspace) => (
        <button
          key={workspace.id}
          type="button"
          onClick={() => {
            selectWorkspace(workspace.id);
            setOpen(false);
          }}
          className={cn(
            'flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition-colors',
            workspace.id === activeWorkspace.id
              ? 'bg-ink text-canvas'
              : 'text-muted hover:bg-ink/5 hover:text-ink',
          )}
        >
          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-lilac text-[0.6rem] font-black text-ink">
            {workspace.name.charAt(0).toUpperCase()}
          </span>
          <span className="min-w-0 flex-1 truncate font-semibold">{workspace.name}</span>
          <span
            className={cn(
              'shrink-0 text-[0.52rem] uppercase tracking-[0.08em]',
              workspace.id === activeWorkspace.id ? 'text-canvas/60' : 'text-muted/70',
            )}
          >
            {accessRoleLabel(workspace.accessRole)}
          </span>
        </button>
      ))}
    </div>
  ) : null;

  return (
    <div className={cn('pb-3', collapsed ? 'px-2' : 'px-3')}>
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            if (hasChoices) setOpen((value) => !value);
          }}
          title={`${activeWorkspace.name} · ${accessRoleLabel(activeWorkspace.accessRole)} · ${activeWorkspace.memberCount} ${activeWorkspace.memberCount === 1 ? 'person' : 'people'}`}
          className={cn(
            'flex items-center border border-ink/10 bg-canvas/60 text-left transition-colors hover:border-ink/20',
            collapsed
              ? 'mx-auto size-11 justify-center rounded-xl'
              : 'w-full gap-3 rounded-xl p-2.5',
          )}
          aria-expanded={hasChoices ? open : undefined}
        >
          {collapsed ? (
            <span className="text-sm font-black text-ink">
              {activeWorkspace.name.charAt(0).toUpperCase()}
            </span>
          ) : (
            <>
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-lilac text-sm font-black text-ink">
                {activeWorkspace.name.charAt(0).toUpperCase()}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-bold tracking-[-0.01em]">
                  {activeWorkspace.name}
                </span>
                <span className="block truncate text-[0.62rem] text-muted">
                  {accessRoleLabel(activeWorkspace.accessRole)} · {activeWorkspace.memberCount}{' '}
                  {activeWorkspace.memberCount === 1 ? 'person' : 'people'}
                </span>
              </span>
              {hasChoices ? (
                <ChevronsUpDown className="size-3.5 shrink-0 text-muted" aria-hidden="true" />
              ) : null}
            </>
          )}
        </button>

        {open && choices ? choices : null}
      </div>
    </div>
  );
}

function SidebarContent({
  collapsed = false,
  onToggleCollapse,
  onNavigate,
}: {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const [tooltip, setTooltip] = useState<{ label: string; top: number; left: number } | null>(null);

  function showTooltip(label: string, element: HTMLElement) {
    if (!collapsed) return;

    const rect = element.getBoundingClientRect();
    setTooltip({ label, top: rect.top + rect.height / 2, left: rect.right + 10 });
  }

  function hideTooltip() {
    setTooltip(null);
  }

  return (
    <div className="flex h-full flex-col bg-panel">
      <div
        className={cn(
          'flex items-center py-5',
          collapsed ? 'justify-center px-2' : 'justify-between px-5',
        )}
      >
        <Link
          href="/dashboard"
          onClick={onNavigate}
          className="flex items-center gap-2.5"
          aria-label="Convox dashboard"
        >
          <BrandMark />
          {!collapsed ? <span className="text-lg font-bold tracking-[-0.04em]">convox</span> : null}
        </Link>

        {onNavigate ? (
          <button
            type="button"
            onClick={onNavigate}
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink"
            aria-label="Close menu"
            title="Close menu"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : !collapsed && onToggleCollapse ? (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink"
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <PanelLeftClose className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      {collapsed && onToggleCollapse ? (
        <div className="flex justify-center pb-2">
          <button
            type="button"
            onClick={onToggleCollapse}
            className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-ink/5 hover:text-ink"
            aria-label="Expand sidebar"
            title="Expand sidebar"
          >
            <PanelLeftOpen className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

      <WorkspaceSwitcher collapsed={collapsed} />

      <div
        className="min-h-0 flex-1 overflow-y-auto px-3 pb-4 [scrollbar-color:rgba(23,22,16,0.18)_transparent] [scrollbar-width:thin]"
        onMouseLeave={hideTooltip}
      >
        {!collapsed ? (
          <p className="px-3 pb-2 pt-1 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted/70">
            Menu
          </p>
        ) : (
          <div className="mx-auto mb-2 h-px w-8 bg-ink/10" />
        )}

        <nav className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/dashboard'
                ? pathname === '/dashboard'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-label={collapsed ? item.label : undefined}
                title={collapsed ? item.label : undefined}
                onMouseEnter={
                  collapsed ? (event) => showTooltip(item.label, event.currentTarget) : undefined
                }
                onMouseLeave={collapsed ? hideTooltip : undefined}
                className={cn(
                  'flex items-center rounded-xl text-sm font-semibold transition-colors',
                  collapsed ? 'justify-center py-3' : 'gap-3 px-3 py-2.5',
                  active
                    ? 'bg-ink text-canvas shadow-[0_10px_25px_-18px_rgba(23,22,16,0.9)]'
                    : 'text-muted hover:bg-ink/5 hover:text-ink',
                )}
              >
                <Icon
                  className={cn('size-4 shrink-0', active ? 'text-acid' : 'text-muted/80')}
                  aria-hidden="true"
                />
                {!collapsed ? item.label : null}
              </Link>
            );
          })}
        </nav>

        <div className="pt-6">
          {!collapsed ? (
            <p className="px-3 pb-2 text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-muted/70">
              Coming soon
            </p>
          ) : (
            <div className="mx-auto mb-2 h-px w-8 bg-ink/10" />
          )}

          <div className="space-y-1">
            {soon.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  aria-label={collapsed ? `${item.label}, coming soon` : undefined}
                  title={collapsed ? `${item.label} · coming soon` : undefined}
                  onMouseEnter={
                    collapsed
                      ? (event) => showTooltip(`${item.label} · coming soon`, event.currentTarget)
                      : undefined
                  }
                  onMouseLeave={collapsed ? hideTooltip : undefined}
                  className={cn(
                    'flex items-center rounded-xl text-sm font-medium text-muted/55',
                    collapsed ? 'justify-center py-3' : 'gap-3 px-3 py-2.5',
                  )}
                >
                  <Icon className="size-4 shrink-0 text-muted/45" aria-hidden="true" />
                  {!collapsed ? (
                    <>
                      {item.label}
                      <span className="ml-auto rounded-full border border-ink/10 px-2 py-0.5 text-[0.5rem] font-semibold uppercase tracking-[0.1em] text-muted/60">
                        Soon
                      </span>
                    </>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {!collapsed ? (
          <div className="relative mt-6 overflow-hidden rounded-2xl bg-acid p-4 text-ink">
            <div
              aria-hidden="true"
              className="absolute -right-6 -top-6 size-20 rounded-full bg-white/40 blur-xl"
            />
            <Sparkles className="relative size-4" aria-hidden="true" />
            <p className="relative mt-2 text-sm font-bold tracking-[-0.02em]">
              Make it feel like you
            </p>
            <p className="relative mt-1 text-[0.7rem] leading-relaxed text-ink/65">
              A headline, a bio, and a colour you love. Small touches, big difference.
            </p>
            <Link
              href="/dashboard/profile"
              onClick={onNavigate}
              className="relative mt-3 inline-flex items-center gap-1 text-[0.7rem] font-bold underline decoration-ink/30 underline-offset-2"
            >
              Open my profile
            </Link>
          </div>
        ) : null}
      </div>

      {tooltip ? (
        <div
          className="pointer-events-none fixed z-[80] -translate-y-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-[0.68rem] font-semibold text-canvas shadow-xl"
          style={{ top: tooltip.top, left: tooltip.left }}
          role="tooltip"
        >
          {tooltip.label}
        </div>
      ) : null}
    </div>
  );
}

function CreateFirstSpace({ user }: { user: UserProfile }) {
  const { createWorkspace } = useWorkspaces();
  const [name, setName] = useState(`${firstName(user.name)}'s space`);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please give your space a name.');
      return;
    }

    setSaving(true);

    try {
      await createWorkspace({ name: name.trim() });
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'We could not create your space right now. Please try again.',
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-canvas px-6 py-12">
      <div className="w-full max-w-md rounded-[1.75rem] border border-ink/10 bg-panel p-6 shadow-[0_30px_70px_-45px_rgba(23,22,16,0.45)] sm:p-8">
        <div className="flex items-center gap-2.5">
          <BrandMark />
          <span className="text-lg font-bold tracking-[-0.04em]">convox</span>
        </div>
        <h1 className="mt-7 text-3xl font-bold tracking-[-0.045em]">Give your people a home.</h1>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          Create your first space. You can invite people once conversations arrive.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {error ? (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
              {error}
            </div>
          ) : null}

          <div>
            <label htmlFor="space-name" className="mb-2 block text-sm font-semibold">
              Space name
            </label>
            <input
              id="space-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={80}
              className="h-12 w-full rounded-xl border border-ink/15 bg-white/80 px-4 text-sm outline-none transition focus:border-ink/35 focus:ring-4 focus:ring-acid/35"
              placeholder="Northstar Studio"
            />
          </div>

          <Button type="submit" size="lg" className="w-full" loading={saving}>
            {saving ? 'Creating your space…' : 'Create my space'}
          </Button>
        </form>
      </div>
    </div>
  );
}

function DashboardFrame({ user, children }: { user: UserProfile; children: ReactNode }) {
  const { activeWorkspace, loading, error, refresh } = useWorkspaces();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  if (loading) {
    return <FullScreenLoader text="Opening your space…" />;
  }

  if (error) {
    return (
      <div className="grid min-h-screen place-items-center bg-canvas px-6">
        <div className="max-w-md rounded-[1.75rem] border border-ink/10 bg-panel p-8 text-center">
          <h1 className="text-2xl font-bold tracking-[-0.04em]">We could not open your space.</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">{error}</p>
          <Button onClick={() => void refresh()} className="mt-5">
            Try again
          </Button>
        </div>
      </div>
    );
  }

  if (!activeWorkspace) {
    return <CreateFirstSpace user={user} />;
  }

  const pageTitle = pathname.startsWith('/dashboard/profile') ? 'My profile' : 'Overview';

  return (
    <div
      className={cn(
        'min-h-screen bg-canvas lg:grid',
        collapsed ? 'lg:grid-cols-[4.75rem_1fr]' : 'lg:grid-cols-[17rem_1fr]',
      )}
    >
      <aside className="sticky top-0 hidden h-screen border-r border-ink/10 lg:block">
        <SidebarContent collapsed={collapsed} onToggleCollapse={() => setCollapsed((v) => !v)} />
      </aside>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-ink/35 backdrop-blur-sm"
            aria-label="Close menu"
          />
          <div className="absolute inset-y-0 left-0 w-[18rem] max-w-[85vw] border-r border-ink/10 shadow-2xl">
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </div>
        </div>
      ) : null}

      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-ink/10 bg-canvas/85 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid size-10 place-items-center rounded-full border border-ink/15 bg-panel text-ink lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-4" aria-hidden="true" />
            </button>

            <Link
              href="/dashboard"
              className="flex items-center gap-2 lg:hidden"
              aria-label="Convox dashboard"
            >
              <BrandMark />
              <span className="text-base font-bold tracking-[-0.04em]">convox</span>
            </Link>

            <div className="hidden min-w-0 lg:block">
              <p className="truncate text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-muted">
                {activeWorkspace.name}
              </p>
              <p className="truncate text-sm font-bold tracking-[-0.02em]">{pageTitle}</p>
            </div>
          </div>

          <UserMenu user={user} />
        </header>

        <main className="px-5 py-8 sm:px-8 lg:px-10 lg:py-10 xl:px-14">{children}</main>

        <div className="flex items-center justify-center gap-2 pb-8 text-[0.68rem] text-muted/65">
          <Compass className="size-3" aria-hidden="true" />
          Take your time. Good work happens at a human pace.
        </div>
      </div>
    </div>
  );
}

export function DashboardShell({ children }: { children: ReactNode }) {
  const { user, status } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (status === 'guest') {
      router.replace('/login');
    }
  }, [router, status]);

  if (status === 'loading') {
    return <FullScreenLoader text="Opening your space…" />;
  }

  if (status === 'guest' || !user) {
    return <FullScreenLoader text="Taking you to sign in…" />;
  }

  return (
    <WorkspaceProvider user={user}>
      <DashboardFrame user={user}>{children}</DashboardFrame>
    </WorkspaceProvider>
  );
}
