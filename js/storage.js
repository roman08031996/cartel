// ============================================================
// storage.js — helpers de persistencia en localStorage
// (personal, sin backend, sin base de datos)
// ============================================================
window.Store = (function () {
  const KEYS = {
    PROGRESS: "eym2_progress_v1",       // { temaId: { exerciseId: true } }
    FORMULAS: "eym2_formulas_fav_v1",   // { formulaId: true }
    EXAMS: "eym2_exam_history_v1"       // [ {date, correct, incorrect, total, porTema} ]
  };

  function _get(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      console.warn("Storage read error", e);
      return fallback;
    }
  }
  function _set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.warn("Storage write error", e);
    }
  }

  return {
    getProgress() { return _get(KEYS.PROGRESS, {}); },
    setExerciseDone(temaId, exerciseId, done) {
      const p = this.getProgress();
      if (!p[temaId]) p[temaId] = {};
      if (done) p[temaId][exerciseId] = true;
      else delete p[temaId][exerciseId];
      _set(KEYS.PROGRESS, p);
    },
    isExerciseDone(temaId, exerciseId) {
      const p = this.getProgress();
      return !!(p[temaId] && p[temaId][exerciseId]);
    },

    getFavFormulas() { return _get(KEYS.FORMULAS, {}); },
    toggleFavFormula(formulaId) {
      const f = this.getFavFormulas();
      if (f[formulaId]) delete f[formulaId];
      else f[formulaId] = true;
      _set(KEYS.FORMULAS, f);
      return !!f[formulaId];
    },
    isFavFormula(formulaId) {
      const f = this.getFavFormulas();
      return !!f[formulaId];
    },

    getExamHistory() { return _get(KEYS.EXAMS, []); },
    addExamResult(result) {
      const h = this.getExamHistory();
      h.unshift(result);
      _set(KEYS.EXAMS, h.slice(0, 20));
    },

    resetAll() {
      localStorage.removeItem(KEYS.PROGRESS);
      localStorage.removeItem(KEYS.FORMULAS);
      localStorage.removeItem(KEYS.EXAMS);
    }
  };
})();
