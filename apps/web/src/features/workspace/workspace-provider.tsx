'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CreateWorkspaceInput, UserProfile, WorkspaceSummary } from '@convox/shared';

import {
  createWorkspace as createWorkspaceRequest,
  listWorkspaces,
  updateOwnMembership,
} from './api';

const ACTIVE_SPACE_KEY = 'convox.active-space';

interface WorkspaceContextValue {
  workspaces: WorkspaceSummary[];
  activeWorkspace: WorkspaceSummary | null;
  loading: boolean;
  error: string | null;
  selectWorkspace: (workspaceId: string) => void;
  refresh: () => Promise<void>;
  createWorkspace: (input: CreateWorkspaceInput) => Promise<WorkspaceSummary>;
  updateJobTitle: (jobTitle: string | null) => Promise<WorkspaceSummary>;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function storedWorkspaceId(): string | null {
  try {
    return window.localStorage.getItem(ACTIVE_SPACE_KEY);
  } catch {
    return null;
  }
}

function rememberWorkspace(workspaceId: string): void {
  try {
    window.localStorage.setItem(ACTIVE_SPACE_KEY, workspaceId);
  } catch {
    // The dashboard still works when storage is unavailable.
  }
}

export function WorkspaceProvider({ user, children }: { user: UserProfile; children: ReactNode }) {
  const [workspaces, setWorkspaces] = useState<WorkspaceSummary[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const applyWorkspaces = useCallback((list: WorkspaceSummary[]) => {
    setWorkspaces(list);
    setActiveId((current) => {
      const preferred = current ?? storedWorkspaceId();
      const match = list.find((workspace) => workspace.id === preferred);

      return match?.id ?? list[0]?.id ?? null;
    });
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);

    try {
      const list = await listWorkspaces();
      applyWorkspaces(list);
      setError(null);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : 'We could not open your space right now. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  }, [applyWorkspaces]);

  useEffect(() => {
    let active = true;

    listWorkspaces()
      .then((list) => {
        if (!active) return;
        applyWorkspaces(list);
        setError(null);
      })
      .catch((cause: unknown) => {
        if (!active) return;
        setError(
          cause instanceof Error
            ? cause.message
            : 'We could not open your space right now. Please try again.',
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [applyWorkspaces, user.id]);

  const selectWorkspace = useCallback(
    (workspaceId: string) => {
      if (!workspaces.some((workspace) => workspace.id === workspaceId)) {
        return;
      }

      setActiveId(workspaceId);
      rememberWorkspace(workspaceId);
    },
    [workspaces],
  );

  const createWorkspace = useCallback(async (input: CreateWorkspaceInput) => {
    const workspace = await createWorkspaceRequest(input);
    setWorkspaces((current) => [...current, workspace]);
    setActiveId(workspace.id);
    rememberWorkspace(workspace.id);
    return workspace;
  }, []);

  const updateJobTitle = useCallback(
    async (jobTitle: string | null) => {
      if (!activeId) {
        throw new Error('Please choose a space first.');
      }

      const updated = await updateOwnMembership(activeId, { jobTitle });
      setWorkspaces((current) =>
        current.map((workspace) => (workspace.id === updated.id ? updated : workspace)),
      );
      return updated;
    },
    [activeId],
  );

  const activeWorkspace = useMemo(
    () => workspaces.find((workspace) => workspace.id === activeId) ?? null,
    [activeId, workspaces],
  );

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      workspaces,
      activeWorkspace,
      loading,
      error,
      selectWorkspace,
      refresh,
      createWorkspace,
      updateJobTitle,
    }),
    [
      activeWorkspace,
      createWorkspace,
      error,
      loading,
      refresh,
      selectWorkspace,
      updateJobTitle,
      workspaces,
    ],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspaces(): WorkspaceContextValue {
  const context = useContext(WorkspaceContext);

  if (!context) {
    throw new Error('useWorkspaces must be used inside WorkspaceProvider.');
  }

  return context;
}
