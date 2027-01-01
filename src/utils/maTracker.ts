export type MaTargetStatus =
  | 'incelenmedi'
  | 'kisa-liste'
  | 'temas-kuruldu'
  | 'nda-imzalandi'
  | 'elendi';

export interface MaTargetTrackState {
  status: MaTargetStatus;
  checkedRisks: number[];
  note: string;
}

export type MaTrackerStore = Record<string, MaTargetTrackState>;

export const MA_TRACKER_STORAGE_KEY = 'ma_target_tracker_v1';

export const DEFAULT_TRACK_STATE: MaTargetTrackState = {
  status: 'incelenmedi',
  checkedRisks: [],
  note: '',
};

export const MA_STATUS_OPTIONS: readonly MaTargetStatus[] = [
  'incelenmedi',
  'kisa-liste',
  'temas-kuruldu',
  'nda-imzalandi',
  'elendi',
] as const;

export const MA_STATUS_META: Record<
  MaTargetStatus,
  {
    label: string;
    badge: string;
    dot: string;
    selectClass: string;
  }
> = {
  incelenmedi: {
    label: 'İncelenmedi',
    badge: 'border-slate-200 bg-slate-100 text-slate-600',
    dot: 'bg-slate-400',
    selectClass: 'border-slate-300 bg-white text-slate-700',
  },
  'kisa-liste': {
    label: 'Kısa Liste',
    badge: 'border-emerald-200 bg-emerald-50 text-emerald-800',
    dot: 'bg-emerald-600',
    selectClass: 'border-emerald-300 bg-emerald-50 text-emerald-900',
  },
  'temas-kuruldu': {
    label: 'Temas Kuruldu',
    badge: 'border-blue-200 bg-blue-50 text-blue-800',
    dot: 'bg-blue-600',
    selectClass: 'border-blue-300 bg-blue-50 text-blue-900',
  },
  'nda-imzalandi': {
    label: 'NDA İmzalandı',
    badge: 'border-indigo-200 bg-indigo-50 text-indigo-800',
    dot: 'bg-indigo-600',
    selectClass: 'border-indigo-300 bg-indigo-50 text-indigo-900',
  },
  elendi: {
    label: 'Elendi',
    badge: 'border-red-200 bg-red-50 text-red-700',
    dot: 'bg-red-500',
    selectClass: 'border-red-200 bg-red-50 text-red-800',
  },
};

export function isActiveTrackedStatus(status: MaTargetStatus): boolean {
  return (
    status === 'kisa-liste' ||
    status === 'temas-kuruldu' ||
    status === 'nda-imzalandi'
  );
}

function normalizeTrackState(raw: unknown): MaTargetTrackState {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_TRACK_STATE, checkedRisks: [] };
  }
  const candidate = raw as Partial<MaTargetTrackState>;
  const validStatus: MaTargetStatus =
    candidate.status && MA_STATUS_OPTIONS.includes(candidate.status)
      ? candidate.status
      : 'incelenmedi';
  const checkedRisks = Array.isArray(candidate.checkedRisks)
    ? Array.from(
        new Set(
          candidate.checkedRisks.filter(
            (idx): idx is number => Number.isInteger(idx) && idx >= 0
          )
        )
      )
    : [];
  const note = typeof candidate.note === 'string' ? candidate.note : '';

  return {
    status: validStatus,
    checkedRisks,
    note,
  };
}

export function readMaTrackerStore(): MaTrackerStore {
  if (typeof window === 'undefined' || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(MA_TRACKER_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};

    const store: MaTrackerStore = {};
    for (const [id, value] of Object.entries(parsed)) {
      store[id] = normalizeTrackState(value);
    }
    return store;
  } catch {
    return {};
  }
}

function writeMaTrackerStore(store: MaTrackerStore): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(MA_TRACKER_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

export function getTargetTrackState(targetId: string): MaTargetTrackState {
  const store = readMaTrackerStore();
  return store[targetId] ?? { ...DEFAULT_TRACK_STATE, checkedRisks: [] };
}

export function updateTargetTrackState(
  targetId: string,
  patch: Partial<MaTargetTrackState>
): MaTargetTrackState {
  const store = readMaTrackerStore();
  const current = store[targetId] ?? { ...DEFAULT_TRACK_STATE, checkedRisks: [] };
  const next = normalizeTrackState({ ...current, ...patch });
  store[targetId] = next;
  writeMaTrackerStore(store);
  return next;
}

export function toggleTargetRiskChecked(
  targetId: string,
  riskIndex: number
): MaTargetTrackState {
  const current = getTargetTrackState(targetId);
  const exists = current.checkedRisks.includes(riskIndex);
  const checkedRisks = exists
    ? current.checkedRisks.filter((idx) => idx !== riskIndex)
    : [...current.checkedRisks, riskIndex].sort((a, b) => a - b);

  return updateTargetTrackState(targetId, { checkedRisks });
}
