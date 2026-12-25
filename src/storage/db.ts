import type {
  AcademyExportBundle,
  FavoriteRecord,
  LastStudySession,
  ProgressRecord,
  StudyNote,
  WatchRecord,
} from '../types/cinema';

const DB_NAME = 'cinema-academy-db';
const DB_VERSION = 1;

const STORES = {
  watchRecords: 'watchRecords',
  favorites: 'favorites',
  notes: 'notes',
  progress: 'progress',
  meta: 'meta',
} as const;

export interface AcademyStoreSnapshot {
  watchRecords: WatchRecord[];
  favorites: FavoriteRecord[];
  notes: StudyNote[];
  progress: ProgressRecord[];
  lastSession: LastStudySession | null;
}

const memoryFallback: AcademyStoreSnapshot = {
  watchRecords: [],
  favorites: [],
  notes: [],
  progress: [],
  lastSession: null,
};

function hasIndexedDB(): boolean {
  return typeof indexedDB !== 'undefined';
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!hasIndexedDB()) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORES.watchRecords)) {
        db.createObjectStore(STORES.watchRecords, { keyPath: 'workId' });
      }
      if (!db.objectStoreNames.contains(STORES.favorites)) {
        db.createObjectStore(STORES.favorites, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORES.notes)) {
        db.createObjectStore(STORES.notes, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORES.progress)) {
        db.createObjectStore(STORES.progress, { keyPath: 'key' });
      }
      if (!db.objectStoreNames.contains(STORES.meta)) {
        db.createObjectStore(STORES.meta, { keyPath: 'key' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

function readAllFromStore<T>(db: IDBDatabase, storeName: string): Promise<T[]> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const store = tx.objectStore(storeName);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as T[]) ?? []);
    req.onerror = () => reject(req.error);
  });
}

function putItem<T>(db: IDBDatabase, storeName: string, value: T): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(value);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function deleteItem(db: IDBDatabase, storeName: string, key: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function loadAcademySnapshot(): Promise<AcademyStoreSnapshot> {
  try {
    const db = await openDB();
    const [watchRecords, favorites, notes, progress, metaRows] = await Promise.all([
      readAllFromStore<WatchRecord>(db, STORES.watchRecords),
      readAllFromStore<FavoriteRecord>(db, STORES.favorites),
      readAllFromStore<StudyNote>(db, STORES.notes),
      readAllFromStore<ProgressRecord>(db, STORES.progress),
      readAllFromStore<{ key: string; value: LastStudySession }>(db, STORES.meta),
    ]);
    db.close();
    const lastSessionRow = metaRows.find((r) => r.key === 'lastSession');
    return {
      watchRecords,
      favorites,
      notes: notes.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
      progress,
      lastSession: lastSessionRow?.value ?? null,
    };
  } catch {
    return { ...memoryFallback };
  }
}

export async function saveWatchRecord(record: WatchRecord): Promise<void> {
  try {
    const db = await openDB();
    await putItem(db, STORES.watchRecords, record);
    db.close();
  } catch {
    const idx = memoryFallback.watchRecords.findIndex((r) => r.workId === record.workId);
    if (idx >= 0) memoryFallback.watchRecords[idx] = record;
    else memoryFallback.watchRecords.push(record);
  }
}

export async function removeWatchRecord(workId: string): Promise<void> {
  try {
    const db = await openDB();
    await deleteItem(db, STORES.watchRecords, workId);
    db.close();
  } catch {
    memoryFallback.watchRecords = memoryFallback.watchRecords.filter((r) => r.workId !== workId);
  }
}

export async function saveFavorite(record: FavoriteRecord): Promise<void> {
  try {
    const db = await openDB();
    await putItem(db, STORES.favorites, record);
    db.close();
  } catch {
    const idx = memoryFallback.favorites.findIndex((f) => f.key === record.key);
    if (idx >= 0) memoryFallback.favorites[idx] = record;
    else memoryFallback.favorites.push(record);
  }
}

export async function removeFavorite(key: string): Promise<void> {
  try {
    const db = await openDB();
    await deleteItem(db, STORES.favorites, key);
    db.close();
  } catch {
    memoryFallback.favorites = memoryFallback.favorites.filter((f) => f.key !== key);
  }
}

export async function saveNote(note: StudyNote): Promise<void> {
  try {
    const db = await openDB();
    await putItem(db, STORES.notes, note);
    db.close();
  } catch {
    const idx = memoryFallback.notes.findIndex((n) => n.id === note.id);
    if (idx >= 0) memoryFallback.notes[idx] = note;
    else memoryFallback.notes.unshift(note);
  }
}

export async function removeNote(id: string): Promise<void> {
  try {
    const db = await openDB();
    await deleteItem(db, STORES.notes, id);
    db.close();
  } catch {
    memoryFallback.notes = memoryFallback.notes.filter((n) => n.id !== id);
  }
}

export async function saveProgress(record: ProgressRecord): Promise<void> {
  try {
    const db = await openDB();
    await putItem(db, STORES.progress, record);
    db.close();
  } catch {
    const idx = memoryFallback.progress.findIndex((p) => p.key === record.key);
    if (idx >= 0) memoryFallback.progress[idx] = record;
    else memoryFallback.progress.push(record);
  }
}

export async function saveLastSession(session: LastStudySession): Promise<void> {
  try {
    const db = await openDB();
    await putItem(db, STORES.meta, { key: 'lastSession', value: session });
    db.close();
  } catch {
    memoryFallback.lastSession = session;
  }
}

export function validateImportBundle(raw: unknown): AcademyExportBundle {
  if (!raw || typeof raw !== 'object') {
    throw new Error('备份文件格式无效：必须为 JSON 对象。');
  }
  const obj = raw as Record<string, unknown>;
  if (obj.schemaVersion !== 1) {
    throw new Error('不支持的备份版本号，请确认文件导出自 Cinema Academy。');
  }
  if (
    !Array.isArray(obj.watchRecords) ||
    !Array.isArray(obj.favorites) ||
    !Array.isArray(obj.notes) ||
    !Array.isArray(obj.progress)
  ) {
    throw new Error('备份文件缺少必要的数据集合（观影记录、收藏、笔记或学习进度）。');
  }
  return {
    schemaVersion: 1,
    appName: 'Cinema Academy｜世界电影史',
    exportedAt: typeof obj.exportedAt === 'string' ? obj.exportedAt : new Date().toISOString(),
    watchRecords: obj.watchRecords as WatchRecord[],
    favorites: obj.favorites as FavoriteRecord[],
    notes: obj.notes as StudyNote[],
    progress: obj.progress as ProgressRecord[],
    lastSession: (obj.lastSession as LastStudySession | null) ?? null,
  };
}

export async function replaceAllAcademyData(
  bundle: AcademyExportBundle,
  mode: 'replace' | 'merge'
): Promise<AcademyStoreSnapshot> {
  const current = mode === 'merge' ? await loadAcademySnapshot() : null;

  const mergeByKey = <T>(
    prev: T[],
    incoming: T[],
    getKey: (item: T) => string
  ): T[] => {
    const map = new Map<string, T>();
    prev.forEach((item) => map.set(getKey(item), item));
    incoming.forEach((item) => map.set(getKey(item), item));
    return Array.from(map.values());
  };

  const nextSnapshot: AcademyStoreSnapshot = {
    watchRecords: current
      ? mergeByKey(current.watchRecords, bundle.watchRecords, (x) => x.workId)
      : bundle.watchRecords,
    favorites: current
      ? mergeByKey(current.favorites, bundle.favorites, (x) => x.key)
      : bundle.favorites,
    notes: current
      ? mergeByKey(current.notes, bundle.notes, (x) => x.id)
      : bundle.notes,
    progress: current
      ? mergeByKey(current.progress, bundle.progress, (x) => x.key)
      : bundle.progress,
    lastSession: bundle.lastSession ?? current?.lastSession ?? null,
  };

  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(
        [STORES.watchRecords, STORES.favorites, STORES.notes, STORES.progress, STORES.meta],
        'readwrite'
      );
      if (mode === 'replace') {
        tx.objectStore(STORES.watchRecords).clear();
        tx.objectStore(STORES.favorites).clear();
        tx.objectStore(STORES.notes).clear();
        tx.objectStore(STORES.progress).clear();
        tx.objectStore(STORES.meta).clear();
      }
      nextSnapshot.watchRecords.forEach((r) => tx.objectStore(STORES.watchRecords).put(r));
      nextSnapshot.favorites.forEach((f) => tx.objectStore(STORES.favorites).put(f));
      nextSnapshot.notes.forEach((n) => tx.objectStore(STORES.notes).put(n));
      nextSnapshot.progress.forEach((p) => tx.objectStore(STORES.progress).put(p));
      if (nextSnapshot.lastSession) {
        tx.objectStore(STORES.meta).put({
          key: 'lastSession',
          value: nextSnapshot.lastSession,
        });
      }
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    memoryFallback.watchRecords = nextSnapshot.watchRecords;
    memoryFallback.favorites = nextSnapshot.favorites;
    memoryFallback.notes = nextSnapshot.notes;
    memoryFallback.progress = nextSnapshot.progress;
    memoryFallback.lastSession = nextSnapshot.lastSession;
  }

  return nextSnapshot;
}

export async function clearAllAcademyData(): Promise<void> {
  await replaceAllAcademyData(
    {
      schemaVersion: 1,
      appName: 'Cinema Academy｜世界电影史',
      exportedAt: new Date().toISOString(),
      watchRecords: [],
      favorites: [],
      notes: [],
      progress: [],
      lastSession: null,
    },
    'replace'
  );
}
