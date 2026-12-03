(function () {
  "use strict";

  var STORAGE_KEY = "operacao_desconecta_v1";

  function createInitialState() {
    return {
      currentScreen: "home",
      activeMissionId: 1,
      unlockedMission: 1,
      completedMissions: { 1: false, 2: false, 3: false, 4: false },
      paused: false,
      pausedAt: null,
      prefs: {
        fontScale: "md",
        highContrast: false,
        reducedMotion: false,
        ttsRate: 1.0
      },
      mission1: {
        stage: 1,
        selectedCardId: null,
        assignments: {},
        hintsShown: { 1: 0, 2: 0, 3: 0 },
        stage1Validated: false,
        stage2Choice: null,
        stage2Just: null,
        stage2Notes: "",
        stage2Validated: false,
        stage3Q1: null,
        stage3Q2: null,
        stage3Notes: "",
        stage3Validated: false
      },
      mission2: {
        caseIndex: 0,
        answers: {
          pub1: { classification: null, criteria: [], notes: "", hintsShown: 0, validated: false },
          pub2: { classification: null, criteria: [], notes: "", hintsShown: 0, validated: false },
          pub3: { classification: null, criteria: [], notes: "", hintsShown: 0, validated: false }
        }
      },
      mission3: {
        caseIndex: 0,
        answers: {
          dec1: { choice: null, just: null, notes: "", hintsShown: 0, validated: false },
          dec2: { choice: null, just: null, notes: "", hintsShown: 0, validated: false },
          dec3: { choice: null, just: null, notes: "", hintsShown: 0, validated: false }
        }
      },
      mission4: {
        stage: 1,
        shareChallenge: {
          q1: null,
          q2: null,
          q3: null,
          q4Decisao: null,
          q4Porque: "",
          q5Reescrita: "",
          hintsShown: 0,
          validated: false
        },
        hintsShown: 0,
        validated: false,
        card: {
          tituloCampanha: "",
          mensagemPrincipal: "",
          orientacaoAmbiental: "",
          informacaoCientifica: "",
          tema: "turquesa"
        }
      }
    };
  }

  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    Object.keys(source).forEach(function (key) {
      if (
        target[key] &&
        typeof target[key] === "object" &&
        !Array.isArray(target[key]) &&
        source[key] &&
        typeof source[key] === "object" &&
        !Array.isArray(source[key])
      ) {
        deepMerge(target[key], source[key]);
      } else {
        target[key] = source[key];
      }
    });
    return target;
  }

  function loadState() {
    var base = createInitialState();
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        deepMerge(base, parsed);
      }
    } catch (e) {
      /* Fallback seguro caso localStorage esteja bloqueado */
    }
    return base;
  }

  var state = loadState();

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* Ignora erro de quota/privacidade sem quebrar o jogo */
    }
  }

  function hasProgress() {
    if (state.paused) return true;
    if (state.completedMissions[1] || state.completedMissions[2] || state.completedMissions[3] || state.completedMissions[4]) {
      return true;
    }
    if (Object.keys(state.mission1.assignments || {}).length > 0) return true;
    if (state.mission1.stage > 1 || state.mission1.stage2Choice || state.mission1.stage3Q1) return true;
    if (state.mission2.caseIndex > 0 || state.mission2.answers.pub1.classification) return true;
    if (state.mission3.caseIndex > 0 || state.mission3.answers.dec1.choice) return true;
    if (
      state.mission4.stage > 1 ||
      (state.mission4.shareChallenge && (state.mission4.shareChallenge.q1 || state.mission4.shareChallenge.q5Reescrita.trim()))
    ) {
      return true;
    }
    if (state.mission4.card.tituloCampanha.trim()) return true;
    return false;
  }

  function getProgressLocationLabel() {
    if (state.currentScreen === "conclusion") {
      return "Tela de Conclusão";
    }
    if (state.currentScreen === "missions") {
      return "Central de Missões";
    }
    if (state.currentScreen === "how") {
      return "Tela Como Jogar";
    }
    if (state.currentScreen === "mission") {
      var mId = state.activeMissionId || 1;
      if (mId === 1) return "Missão 1 – Etapa 1." + (state.mission1.stage || 1);
      if (mId === 2) return "Missão 2 – Caso " + ((state.mission2.caseIndex || 0) + 1) + " de 3";
      if (mId === 3) return "Missão 3 – Caso " + ((state.mission3.caseIndex || 0) + 1) + " de 3";
      if (mId === 4) return "Missão 4 – Etapa 4." + (state.mission4.stage || 1);
    }
    if (hasProgress()) {
      var target = Math.min(4, state.unlockedMission || 1);
      return "Missão " + target + " (progresso salvo)";
    }
    return "Tela Inicial";
  }

  function pauseGame() {
    state.paused = true;
    try {
      state.pausedAt = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      state.pausedAt = "agora";
    }
    saveState();
  }

  function resumeGame() {
    state.paused = false;
    saveState();
  }

  function completeMission(missionId) {
    state.completedMissions[missionId] = true;
    if (missionId < 4 && state.unlockedMission <= missionId) {
      state.unlockedMission = missionId + 1;
    }
    saveState();
  }

  function resetAllData() {
    var fresh = createInitialState();
    state = fresh;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      /* Ignora */
    }
    if (window.ODA11y && window.ODA11y.applyPreferences) {
      window.ODA11y.applyPreferences(state.prefs);
    }
    return state;
  }

  window.ODState = {
    get: function () { return state; },
    save: saveState,
    hasProgress: hasProgress,
    getProgressLocationLabel: getProgressLocationLabel,
    pauseGame: pauseGame,
    resumeGame: resumeGame,
    completeMission: completeMission,
    updatePrefs: function (partial) {
      Object.assign(state.prefs, partial);
      saveState();
    },
    resetAll: resetAllData
  };
})();
