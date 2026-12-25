import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type {
  AcademyExportBundle,
  EntityType,
  FavoriteRecord,
  LastStudySession,
  ProgressRecord,
  StudyNote,
  WatchRecord,
  WatchStatus,
} from '../types/cinema';
import {
  clearAllAcademyData,
  loadAcademySnapshot,
  removeFavorite,
  removeNote,
  removeWatchRecord,
  replaceAllAcademyData,
  saveFavorite,
  saveLastSession,
  saveNote,
  saveProgress,
  saveWatchRecord,
  validateImportBundle,
} from '../storage/db';

interface AcademyContextValue {
  ready: boolean;
  watchRecords: Record<string, WatchRecord>;
  favorites: Record<string, FavoriteRecord>;
  notes: StudyNote[];
  progress: Record<string, ProgressRecord>;
  lastSession: LastStudySession | null;
  setWatchStatus: (
    workId: string,
    status: WatchStatus | null,
    extra?: { rating?: number; watchedDate?: string; review?: string }
  ) => Promise<void>;
  updateWatchDetails: (
    workId: string,
    patch: { rating?: number; watchedDate?: string; review?: string; status?: WatchStatus }
  ) => Promise<void>;
  toggleFavorite: (
    entityType: EntityType,
    entityId: string,
    title: string,
    route: string
  ) => Promise<void>;
  isFavorite: (entityType: EntityType, entityId: string) => boolean;
  toggleComplete: (
    entityType: 'chapter' | 'course' | 'language' | 'industry',
    entityId: string
  ) => Promise<void>;
  isCompleted: (
    entityType: 'chapter' | 'course' | 'language' | 'industry',
    entityId: string
  ) => boolean;
  recordStudyVisit: (session: Omit<LastStudySession, 'updatedAt'>) => Promise<void>;
  addOrUpdateNote: (input: {
    id?: string;
    entityType: EntityType;
    entityId: string;
    entityTitle: string;
    route: string;
    content: string;
  }) => Promise<StudyNote>;
  deleteNote: (id: string) => Promise<void>;
  exportBundle: () => AcademyExportBundle;
  importBundle: (jsonText: string, mode: 'replace' | 'merge') => Promise<void>;
  resetAllData: () => Promise<void>;
}

const AcademyContext = createContext<AcademyContextValue | null>(null);

export const AcademyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ready, setReady] = useState(false);
  const [watchRecords, setWatchRecords] = useState<Record<string, WatchRecord>>({});
  const [favorites, setFavorites] = useState<Record<string, FavoriteRecord>>({});
  const [notes, setNotes] = useState<StudyNote[]>([]);
  const [progress, setProgress] = useState<Record<string, ProgressRecord>>({});
  const [lastSession, setLastSession] = useState<LastStudySession | null>(null);

  const hydrate = useCallback(
    (snap: Awaited<ReturnType<typeof loadAcademySnapshot>>) => {
      const wMap: Record<string, WatchRecord> = {};
      snap.watchRecords.forEach((r) => {
        wMap[r.workId] = r;
      });
      const fMap: Record<string, FavoriteRecord> = {};
      snap.favorites.forEach((f) => {
        fMap[f.key] = f;
      });
      const pMap: Record<string, ProgressRecord> = {};
      snap.progress.forEach((p) => {
        pMap[p.key] = p;
      });
      setWatchRecords(wMap);
      setFavorites(fMap);
      setNotes(snap.notes);
      setProgress(pMap);
      setLastSession(snap.lastSession);
    },
    []
  );

  useEffect(() => {
    let active = true;
    loadAcademySnapshot().then((snap) => {
      if (!active) return;
      hydrate(snap);
      setReady(true);
    });
    return () => {
      active = false;
    };
  }, [hydrate]);

  const setWatchStatus = useCallback(
    async (
      workId: string,
      status: WatchStatus | null,
      extra?: { rating?: number; watchedDate?: string; review?: string }
    ) => {
      if (status === null) {
        setWatchRecords((prev) => {
          const next = { ...prev };
          delete next[workId];
          return next;
        });
        await removeWatchRecord(workId);
        return;
      }
      const existing = watchRecords[workId];
      const now = new Date().toISOString();
      const record: WatchRecord = {
        workId,
        status,
        rating: extra?.rating ?? existing?.rating,
        watchedDate:
          extra?.watchedDate ??
          existing?.watchedDate ??
          (status === 'watched' ? now.slice(0, 10) : undefined),
        review: extra?.review ?? existing?.review,
        updatedAt: now,
      };
      setWatchRecords((prev) => ({ ...prev, [workId]: record }));
      await saveWatchRecord(record);
    },
    [watchRecords]
  );

  const updateWatchDetails = useCallback(
    async (
      workId: string,
      patch: { rating?: number; watchedDate?: string; review?: string; status?: WatchStatus }
    ) => {
      const existing = watchRecords[workId];
      const now = new Date().toISOString();
      const record: WatchRecord = {
        workId,
        status: patch.status ?? existing?.status ?? 'watched',
        rating: patch.rating !== undefined ? patch.rating : existing?.rating,
        watchedDate:
          patch.watchedDate !== undefined
            ? patch.watchedDate
            : existing?.watchedDate ?? now.slice(0, 10),
        review: patch.review !== undefined ? patch.review : existing?.review,
        updatedAt: now,
      };
      setWatchRecords((prev) => ({ ...prev, [workId]: record }));
      await saveWatchRecord(record);
    },
    [watchRecords]
  );

  const toggleFavorite = useCallback(
    async (entityType: EntityType, entityId: string, title: string, route: string) => {
      const key = `${entityType}:${entityId}`;
      if (favorites[key]) {
        setFavorites((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
        await removeFavorite(key);
      } else {
        const record: FavoriteRecord = {
          key,
          entityType,
          entityId,
          title,
          route,
          createdAt: new Date().toISOString(),
        };
        setFavorites((prev) => ({ ...prev, [key]: record }));
        await saveFavorite(record);
      }
    },
    [favorites]
  );

  const isFavorite = useCallback(
    (entityType: EntityType, entityId: string) => Boolean(favorites[`${entityType}:${entityId}`]),
    [favorites]
  );

  const toggleComplete = useCallback(
    async (entityType: 'chapter' | 'course' | 'language' | 'industry', entityId: string) => {
      const key = `${entityType}:${entityId}`;
      const existing = progress[key];
      const now = new Date().toISOString();
      const nextCompleted = !(existing?.completed ?? false);
      const record: ProgressRecord = {
        key,
        entityType,
        entityId,
        completed: nextCompleted,
        completedAt: nextCompleted ? now : undefined,
        lastOpenedAt: now,
      };
      setProgress((prev) => ({ ...prev, [key]: record }));
      await saveProgress(record);
    },
    [progress]
  );

  const isCompleted = useCallback(
    (entityType: 'chapter' | 'course' | 'language' | 'industry', entityId: string) =>
      Boolean(progress[`${entityType}:${entityId}`]?.completed),
    [progress]
  );

  const recordStudyVisit = useCallback(async (session: Omit<LastStudySession, 'updatedAt'>) => {
    const full: LastStudySession = {
      ...session,
      updatedAt: new Date().toISOString(),
    };
    setLastSession(full);
    await saveLastSession(full);
  }, []);

  const addOrUpdateNote = useCallback(
    async (input: {
      id?: string;
      entityType: EntityType;
      entityId: string;
      entityTitle: string;
      route: string;
      content: string;
    }) => {
      const now = new Date().toISOString();
      const existing = input.id ? notes.find((n) => n.id === input.id) : undefined;
      const note: StudyNote = {
        id: existing?.id ?? `note-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        entityType: input.entityType,
        entityId: input.entityId,
        entityTitle: input.entityTitle,
        route: input.route,
        content: input.content.trim(),
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      };
      setNotes((prev) => {
        const filtered = prev.filter((n) => n.id !== note.id);
        return [note, ...filtered];
      });
      await saveNote(note);
      return note;
    },
    [notes]
  );

  const deleteNote = useCallback(async (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
    await removeNote(id);
  }, []);

  const exportBundle = useCallback((): AcademyExportBundle => {
    return {
      schemaVersion: 1,
      appName: 'Cinema Academy｜世界电影史',
      exportedAt: new Date().toISOString(),
      watchRecords: Object.values(watchRecords),
      favorites: Object.values(favorites),
      notes,
      progress: Object.values(progress),
      lastSession,
    };
  }, [watchRecords, favorites, notes, progress, lastSession]);

  const importBundle = useCallback(
    async (jsonText: string, mode: 'replace' | 'merge') => {
      const parsed = JSON.parse(jsonText);
      const valid = validateImportBundle(parsed);
      const nextSnap = await replaceAllAcademyData(valid, mode);
      hydrate(nextSnap);
    },
    [hydrate]
  );

  const resetAllData = useCallback(async () => {
    await clearAllAcademyData();
    hydrate({
      watchRecords: [],
      favorites: [],
      notes: [],
      progress: [],
      lastSession: null,
    });
  }, [hydrate]);

  const value = useMemo<AcademyContextValue>(
    () => ({
      ready,
      watchRecords,
      favorites,
      notes,
      progress,
      lastSession,
      setWatchStatus,
      updateWatchDetails,
      toggleFavorite,
      isFavorite,
      toggleComplete,
      isCompleted,
      recordStudyVisit,
      addOrUpdateNote,
      deleteNote,
      exportBundle,
      importBundle,
      resetAllData,
    }),
    [
      ready,
      watchRecords,
      favorites,
      notes,
      progress,
      lastSession,
      setWatchStatus,
      updateWatchDetails,
      toggleFavorite,
      isFavorite,
      toggleComplete,
      isCompleted,
      recordStudyVisit,
      addOrUpdateNote,
      deleteNote,
      exportBundle,
      importBundle,
      resetAllData,
    ]
  );

  return <AcademyContext.Provider value={value}>{children}</AcademyContext.Provider>;
};

export function useAcademy(): AcademyContextValue {
  const ctx = useContext(AcademyContext);
  if (!ctx) {
    throw new Error('useAcademy must be used inside AcademyProvider');
  }
  return ctx;
}
