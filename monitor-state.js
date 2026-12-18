// State for the monitor prototype. The reset shortcut removes this namespace.
const KEY = 'babycare-test:monitor';
const initial = () => ({
  guideSeen: false,
  sleeping: false,
  privacy: 'off',
  sound: true,
  quality: '4K',
  musicCategory: 0,
  musicTrack: 0,
  musicPinnedTracks: {},
  musicLoop: 'list',
  musicTimer: null,
  eventDate: '2026-08-04',
  eventFilter: '全部动态',
  deletedEvents: [],
  deletedPhotos: [],
  selectedPhotos: [],
  albumMonth: '2026-07',
  settings: {},
  scroll: {},
});

export function readMonitorState() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    return saved && typeof saved === 'object' && !Array.isArray(saved)
      ? { ...initial(), ...saved }
      : initial();
  } catch {
    return initial();
  }
}

export function updateMonitorState(change) {
  const state = readMonitorState();
  const next = typeof change === 'function' ? change(state) || state : { ...state, ...change };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}
