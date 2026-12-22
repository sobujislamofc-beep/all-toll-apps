/* SMART TOOLS X V3.4 — Local-only persistent storage engine */
(function () {
  const KEY = "stx_v3_state";
  const LEGACY_KEYS = ["stx_v2_state", "stx_v1_state"];
  const defaults = {
    favorites: [],
    recent: [],
    notes: "",
    multiNotes: [],
    calcHistory: [],
    theme: "dark",
    lang: "en",
    reduceMotion: false
  };

  function safeParse(raw) {
    try {
      const parsed = JSON.parse(raw || "{}");
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function read() {
    let raw = localStorage.getItem(KEY);
    if (!raw) {
      for (const legacyKey of LEGACY_KEYS) {
        const legacy = localStorage.getItem(legacyKey);
        if (legacy) {
          raw = legacy;
          break;
        }
      }
    }
    const data = safeParse(raw);
    return {
      ...defaults,
      ...data,
      favorites: Array.isArray(data.favorites) ? data.favorites : [],
      recent: Array.isArray(data.recent) ? data.recent : [],
      multiNotes: Array.isArray(data.multiNotes) ? data.multiNotes : [],
      calcHistory: Array.isArray(data.calcHistory) ? data.calcHistory : []
    };
  }

  let state = read();

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      return false;
    }
  }

  window.STXStore = {
    get: () => state,
    save,
    toggleFavorite(id) {
      state.favorites = state.favorites.includes(id)
        ? state.favorites.filter(x => x !== id)
        : [...state.favorites, id];
      save();
      return state.favorites.includes(id);
    },
    isFavorite: id => state.favorites.includes(id),
    addRecent(id) {
      state.recent = [id, ...state.recent.filter(x => x !== id)].slice(0, 40);
      save();
    },
    addCalcHistory(expr, res) {
      state.calcHistory = [{ expr, res, time: Date.now() }, ...state.calcHistory].slice(0, 50);
      save();
    },
    clearCalcHistory() {
      state.calcHistory = [];
      save();
    },
    set(key, value) {
      state[key] = value;
      save();
    },
    clearHistory() {
      state.recent = [];
      save();
    },
    reset() {
      state = { ...defaults, favorites: [], recent: [], multiNotes: [], calcHistory: [] };
      save();
    }
  };
})();
