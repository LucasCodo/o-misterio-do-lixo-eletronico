(function () {
  "use strict";

  var FONT_SCALES = [
    { key: "sm", label: "Compacto" },
    { key: "md", label: "Padrão" },
    { key: "lg", label: "Grande" },
    { key: "xl", label: "Extra" }
  ];

  var speechState = "idle"; /* idle | speaking | paused */
  var speechQueue = [];
  var speechIndex = 0;
  var activeSessionId = 0;
  var cachedVoices = [];

  function refreshVoices() {
    if (!("speechSynthesis" in window) || !window.speechSynthesis.getVoices) return;
    cachedVoices = window.speechSynthesis.getVoices() || [];
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function getPtVoice() {
    refreshVoices();
    return (
      cachedVoices.find(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf("pt-br") === 0;
      }) ||
      cachedVoices.find(function (v) {
        return v.lang && v.lang.toLowerCase().indexOf("pt") === 0;
      }) ||
      null
    );
  }

  function cleanTextForSpeech(raw) {
    return String(raw || "")
      .replace(/[✓⚠✕→←🔒·*]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitIntoChunks(text, maxLen) {
    var limit = maxLen || 180;
    var sentences = String(text || "")
      .split(/(?<=[.!?;:])\s+/)
      .filter(Boolean);
    var chunks = [];
    var current = "";

    sentences.forEach(function (sentence) {
      if ((current + " " + sentence).trim().length <= limit) {
        current = (current + " " + sentence).trim();
      } else {
        if (current) chunks.push(current);
        if (sentence.length <= limit) {
          current = sentence;
        } else {
          var words = sentence.split(/\s+/);
          var part = "";
          words.forEach(function (w) {
            if ((part + " " + w).trim().length <= limit) {
              part = (part + " " + w).trim();
            } else {
              if (part) chunks.push(part);
              part = w;
            }
          });
          current = part;
        }
      }
    });
    if (current) chunks.push(current);
    return chunks;
  }

  function applyPreferences(prefs) {
    var html = document.documentElement;
    html.setAttribute("data-font-scale", prefs.fontScale || "md");
    html.setAttribute("data-contrast", prefs.highContrast ? "high" : "normal");
    html.setAttribute("data-reduced-motion", prefs.reducedMotion ? "true" : "false");

    var scaleMeta = FONT_SCALES.find(function (s) { return s.key === (prefs.fontScale || "md"); }) || FONT_SCALES[1];
    var fontLabel = document.getElementById("font-scale-label");
    if (fontLabel) fontLabel.textContent = scaleMeta.label;

    var contrastBtn = document.getElementById("btn-contrast-toggle");
    if (contrastBtn) {
      contrastBtn.setAttribute("aria-pressed", String(Boolean(prefs.highContrast)));
      contrastBtn.textContent = prefs.highContrast ? "Ativado" : "Desativado";
    }

    var motionBtn = document.getElementById("btn-motion-toggle");
    if (motionBtn) {
      motionBtn.setAttribute("aria-pressed", String(Boolean(prefs.reducedMotion)));
      motionBtn.textContent = prefs.reducedMotion ? "Ativado" : "Desativado";
    }

    var rate = Number(prefs.ttsRate || 1.0);
    document.querySelectorAll("[data-tts-rate]").forEach(function (btn) {
      var val = Number(btn.getAttribute("data-tts-rate"));
      btn.setAttribute("aria-pressed", String(Math.abs(val - rate) < 0.02));
    });
  }

  function updateTtsButtons() {
    var toggleBtn = document.getElementById("btn-tts-toggle");
    var toggleLabel = document.getElementById("tts-btn-label");
    var pauseBtn = document.getElementById("btn-tts-pause");
    var pauseLabel = document.getElementById("tts-pause-label");

    if (toggleBtn && toggleLabel) {
      var active = speechState !== "idle";
      toggleBtn.setAttribute("aria-pressed", String(active));
      toggleLabel.textContent = active ? "Parar áudio" : "Ouvir tela";
    }

    if (pauseBtn && pauseLabel) {
      if (speechState === "idle") {
        pauseBtn.setAttribute("hidden", "");
      } else {
        pauseBtn.removeAttribute("hidden");
        var isPaused = speechState === "paused";
        pauseBtn.setAttribute("aria-pressed", String(isPaused));
        pauseLabel.textContent = isPaused ? "Retomar áudio" : "Pausar áudio";
      }
    }
  }

  function stopSpeech() {
    activeSessionId += 1;
    speechQueue = [];
    speechIndex = 0;
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    speechState = "idle";
    updateTtsButtons();
  }

  function speakNextChunk(sessionId) {
    if (sessionId !== activeSessionId) return;
    if (speechIndex >= speechQueue.length) {
      speechState = "idle";
      speechQueue = [];
      speechIndex = 0;
      updateTtsButtons();
      return;
    }

    var chunk = speechQueue[speechIndex];
    var utter = new SpeechSynthesisUtterance(chunk);
    utter.lang = "pt-BR";
    utter.rate = Number((window.ODState && window.ODState.get().prefs.ttsRate) || 1.0);

    var ptVoice = getPtVoice();
    if (ptVoice) utter.voice = ptVoice;

    utter.onend = function () {
      if (sessionId !== activeSessionId) return;
      if (speechState === "paused") return;
      speechIndex += 1;
      speakNextChunk(sessionId);
    };

    utter.onerror = function () {
      if (sessionId !== activeSessionId) return;
      speechState = "idle";
      speechQueue = [];
      updateTtsButtons();
    };

    window.speechSynthesis.speak(utter);
  }

  function speakText(text) {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      announce("Leitura em voz alta não disponível neste navegador. Todo o conteúdo está acessível em texto e para leitores de tela.");
      return;
    }

    var clean = cleanTextForSpeech(text);
    if (!clean) return;

    stopSpeech();
    activeSessionId += 1;
    var sessionId = activeSessionId;
    speechQueue = splitIntoChunks(clean, 180);
    speechIndex = 0;
    speechState = "speaking";
    updateTtsButtons();
    speakNextChunk(sessionId);
  }

  function togglePauseSpeech() {
    if (!("speechSynthesis" in window) || speechState === "idle") return;

    if (speechState === "speaking") {
      speechState = "paused";
      if (window.speechSynthesis.pause) {
        window.speechSynthesis.pause();
      } else {
        window.speechSynthesis.cancel();
      }
      updateTtsButtons();
      announce("Leitura em voz alta pausada.");
    } else if (speechState === "paused") {
      speechState = "speaking";
      if (window.speechSynthesis.paused && window.speechSynthesis.resume) {
        window.speechSynthesis.resume();
      } else {
        var sessionId = activeSessionId;
        speakNextChunk(sessionId);
      }
      updateTtsButtons();
      announce("Leitura em voz alta retomada.");
    }
  }

  function readActiveScreen() {
    if (speechState !== "idle") {
      stopSpeech();
      announce("Leitura em voz alta encerrada.");
      return;
    }
    var activeScreen = document.querySelector(".screen.is-active");
    if (!activeScreen) return;
    speakText(activeScreen.innerText || activeScreen.textContent);
  }

  function announce(msg) {
    var el = document.getElementById("sr-announcer");
    if (!el || !msg) return;
    el.textContent = "";
    window.setTimeout(function () {
      el.textContent = msg;
    }, 30);
  }

  function announceAlert(msg) {
    var el = document.getElementById("sr-alert");
    if (!el || !msg) return;
    el.textContent = "";
    window.setTimeout(function () {
      el.textContent = msg;
    }, 30);
  }

  /* =========================================================
     TECLADO & MODAIS ACESSÍVEIS (FOCUS TRAP + SETAS)
     ========================================================= */
  var activeModalCleanup = null;

  function setBackgroundInert(isInert) {
    var header = document.querySelector("header.topbar");
    var main = document.querySelector("main.main-shell");
    [header, main].forEach(function (el) {
      if (!el) return;
      if (isInert) el.setAttribute("aria-hidden", "true");
      else el.removeAttribute("aria-hidden");
    });
  }

  function openModal(modalEl, initialFocusEl, onClose) {
    if (!modalEl) return;
    if (activeModalCleanup) activeModalCleanup();

    var opener = document.activeElement;
    modalEl.removeAttribute("hidden");
    setBackgroundInert(true);

    function getFocusables() {
      return Array.prototype.slice.call(
        modalEl.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
    }

    function handleKeydown(ev) {
      if (ev.key === "Escape") {
        ev.preventDefault();
        closeModal();
        return;
      }
      if (ev.key === "Tab") {
        var focusables = getFocusables();
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) {
          ev.preventDefault();
          last.focus();
        } else if (!ev.shiftKey && document.activeElement === last) {
          ev.preventDefault();
          first.focus();
        }
      }
    }

    function closeModal() {
      modalEl.setAttribute("hidden", "");
      modalEl.removeEventListener("keydown", handleKeydown);
      setBackgroundInert(false);
      activeModalCleanup = null;
      if (typeof onClose === "function") onClose();
      if (opener && opener.focus && document.contains(opener)) {
        opener.focus();
      }
    }

    activeModalCleanup = closeModal;
    modalEl.addEventListener("keydown", handleKeydown);

    var target = initialFocusEl || getFocusables()[0];
    if (target && target.focus) target.focus();

    return closeModal;
  }

  function closeActiveModal() {
    if (activeModalCleanup) activeModalCleanup();
  }

  function enableArrowNavigation(container, itemSelector) {
    if (!container) return;
    container.addEventListener("keydown", function (ev) {
      var keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"];
      if (keys.indexOf(ev.key) === -1) return;

      var items = Array.prototype.slice.call(container.querySelectorAll(itemSelector)).filter(function (el) {
        return !el.disabled;
      });
      if (!items.length) return;

      var idx = items.indexOf(document.activeElement);
      if (idx === -1) return;

      ev.preventDefault();
      var nextIdx = idx;
      if (ev.key === "ArrowDown" || ev.key === "ArrowRight") nextIdx = (idx + 1) % items.length;
      else if (ev.key === "ArrowUp" || ev.key === "ArrowLeft") nextIdx = (idx - 1 + items.length) % items.length;
      else if (ev.key === "Home") nextIdx = 0;
      else if (ev.key === "End") nextIdx = items.length - 1;

      items[nextIdx].focus();
    });
  }

  function initAccessibility() {
    var state = window.ODState.get();
    applyPreferences(state.prefs);

    var panel = document.getElementById("a11y-panel");
    var menuBtn = document.getElementById("btn-a11y-menu");

    if (menuBtn && panel) {
      menuBtn.addEventListener("click", function () {
        var open = panel.hasAttribute("hidden");
        if (open) {
          panel.removeAttribute("hidden");
          menuBtn.setAttribute("aria-expanded", "true");
        } else {
          panel.setAttribute("hidden", "");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });

      document.addEventListener("click", function (ev) {
        if (!panel.hasAttribute("hidden") && !panel.contains(ev.target) && !menuBtn.contains(ev.target)) {
          panel.setAttribute("hidden", "");
          menuBtn.setAttribute("aria-expanded", "false");
        }
      });

      document.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape" && !panel.hasAttribute("hidden")) {
          panel.setAttribute("hidden", "");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.focus();
        }
      });
    }

    var incBtn = document.getElementById("btn-font-inc");
    var decBtn = document.getElementById("btn-font-dec");
    var contrastBtn = document.getElementById("btn-contrast-toggle");
    var motionBtn = document.getElementById("btn-motion-toggle");
    var ttsBtn = document.getElementById("btn-tts-toggle");
    var ttsPauseBtn = document.getElementById("btn-tts-pause");

    if (incBtn) {
      incBtn.addEventListener("click", function () {
        var current = window.ODState.get().prefs.fontScale || "md";
        var idx = FONT_SCALES.findIndex(function (s) { return s.key === current; });
        var next = FONT_SCALES[Math.min(FONT_SCALES.length - 1, idx + 1)].key;
        window.ODState.updatePrefs({ fontScale: next });
        applyPreferences(window.ODState.get().prefs);
        announce("Tamanho do texto alterado para " + FONT_SCALES[Math.min(FONT_SCALES.length - 1, idx + 1)].label + ".");
      });
    }

    if (decBtn) {
      decBtn.addEventListener("click", function () {
        var current = window.ODState.get().prefs.fontScale || "md";
        var idx = FONT_SCALES.findIndex(function (s) { return s.key === current; });
        var prev = FONT_SCALES[Math.max(0, idx - 1)].key;
        window.ODState.updatePrefs({ fontScale: prev });
        applyPreferences(window.ODState.get().prefs);
        announce("Tamanho do texto alterado para " + FONT_SCALES[Math.max(0, idx - 1)].label + ".");
      });
    }

    if (contrastBtn) {
      contrastBtn.addEventListener("click", function () {
        var next = !window.ODState.get().prefs.highContrast;
        window.ODState.updatePrefs({ highContrast: next });
        applyPreferences(window.ODState.get().prefs);
        announce("Alto contraste " + (next ? "ativado" : "desativado") + ".");
      });
    }

    if (motionBtn) {
      motionBtn.addEventListener("click", function () {
        var next = !window.ODState.get().prefs.reducedMotion;
        window.ODState.updatePrefs({ reducedMotion: next });
        applyPreferences(window.ODState.get().prefs);
        announce("Redução de animações " + (next ? "ativada" : "desativada") + ".");
      });
    }

    document.querySelectorAll("[data-tts-rate]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rate = Number(btn.getAttribute("data-tts-rate"));
        window.ODState.updatePrefs({ ttsRate: rate });
        applyPreferences(window.ODState.get().prefs);
        announce("Velocidade da leitura ajustada.");
      });
    });

    if (ttsBtn) {
      ttsBtn.addEventListener("click", readActiveScreen);
    }

    if (ttsPauseBtn) {
      ttsPauseBtn.addEventListener("click", togglePauseSpeech);
    }
  }

  window.ODA11y = {
    init: initAccessibility,
    applyPreferences: applyPreferences,
    speakText: speakText,
    stopSpeech: stopSpeech,
    togglePauseSpeech: togglePauseSpeech,
    announce: announce,
    announceAlert: announceAlert,
    openModal: openModal,
    closeActiveModal: closeActiveModal,
    enableArrowNavigation: enableArrowNavigation
  };
})();
