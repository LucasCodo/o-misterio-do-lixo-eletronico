(function () {
  "use strict";

  var SCREENS = {
    home: { id: "screen-home", heading: "home-title", label: "Tela Inicial" },
    how: { id: "screen-how", heading: "how-title", label: "Como jogar" },
    missions: { id: "screen-missions", heading: "missions-title", label: "Central de missões" },
    mission: { id: "screen-mission", heading: "mission-env-title", label: "Ambiente da missão" },
    conclusion: { id: "screen-conclusion", heading: "conclusion-title", label: "Conclusão" }
  };

  function navigate(screenKey, options) {
    if (window.ODA11y && window.ODA11y.stopSpeech) {
      window.ODA11y.stopSpeech();
    }

    var state = window.ODState.get();
    var targetKey = SCREENS[screenKey] ? screenKey : "home";
    state.currentScreen = targetKey;
    if (targetKey === "mission" && options && options.missionId) {
      state.activeMissionId = options.missionId;
    }
    window.ODState.save();

    Object.keys(SCREENS).forEach(function (k) {
      var el = document.getElementById(SCREENS[k].id);
      if (!el) return;
      if (k === targetKey) {
        el.classList.add("is-active");
        el.removeAttribute("hidden");
      } else {
        el.classList.remove("is-active");
        el.setAttribute("hidden", "");
      }
    });

    if (targetKey === "home") {
      updateHomeResumeUI();
    } else if (targetKey === "missions") {
      renderCentral();
    } else if (targetKey === "mission") {
      var mId = options && options.missionId ? options.missionId : state.activeMissionId || 1;
      window.ODMissions.renderMission(mId);
    } else if (targetKey === "conclusion") {
      renderConclusion();
    }

    refreshHeaderProgress();

    if (!(options && options.skipFocus)) {
      var headingEl = document.getElementById(SCREENS[targetKey].heading);
      if (headingEl) {
        headingEl.focus({ preventScroll: false });
      }
      if (window.ODA11y && window.ODA11y.announce) {
        window.ODA11y.announce("Tela exibida: " + SCREENS[targetKey].label + ".");
      }
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function updateHomeResumeUI() {
    var state = window.ODState.get();
    var hasProg = window.ODState.hasProgress();
    var lbl = document.getElementById("start-btn-label");
    var banner = document.getElementById("home-resume-banner");
    var bannerTitle = document.getElementById("home-resume-title");
    var bannerDetail = document.getElementById("home-resume-detail");
    var centralBtn = document.getElementById("btn-home-central");

    if (lbl) {
      lbl.textContent = hasProg ? "RETOMAR INVESTIGAÇÃO" : "INICIAR INVESTIGAÇÃO";
    }

    if (banner && bannerTitle && bannerDetail) {
      if (hasProg) {
        banner.removeAttribute("hidden");
        bannerTitle.textContent = state.paused ? "Investigação pausada com segurança" : "Progresso salvo neste dispositivo";
        var loc = window.ODState.getProgressLocationLabel();
        var doneCount = [1, 2, 3, 4].filter(function (id) { return Boolean(state.completedMissions[id]); }).length;
        bannerDetail.textContent =
          "Último ponto: " + loc + " · " + doneCount + " de 4 missões concluídas" +
          (state.paused && state.pausedAt ? " (pausada às " + state.pausedAt + ")" : "") + ".";
      } else {
        banner.setAttribute("hidden", "");
      }
    }

    if (centralBtn) {
      if (hasProg) centralBtn.removeAttribute("hidden");
      else centralBtn.setAttribute("hidden", "");
    }
  }

  function refreshHeaderProgress() {
    var state = window.ODState.get();
    var doneCount = [1, 2, 3, 4].filter(function (id) {
      return Boolean(state.completedMissions[id]);
    }).length;

    var pct = Math.round((doneCount / 4) * 100);
    var txt = document.getElementById("global-progress-text");
    var bar = document.getElementById("global-progress-bar");
    var fill = document.getElementById("global-progress-fill");

    if (txt) txt.textContent = doneCount + " de 4 missões";
    if (bar) {
      bar.setAttribute("aria-valuenow", String(doneCount));
      bar.setAttribute("aria-valuetext", doneCount + " de 4 missões concluídas");
    }
    if (fill) fill.style.width = pct + "%";
  }

  function renderCentral() {
    var data = window.DOSSIE_DATA;
    var state = window.ODState.get();
    var grid = document.getElementById("missions-cards-grid");
    var missionsList = [data.missao1, data.missao2, data.missao3, data.missao4];

    [1, 2, 3, 4].forEach(function (id) {
      var stepEl = document.getElementById("journey-step-" + id);
      if (!stepEl) return;
      stepEl.classList.remove("is-done", "is-unlocked");
      if (state.completedMissions[id]) stepEl.classList.add("is-done");
      else if (id <= state.unlockedMission) stepEl.classList.add("is-unlocked");
    });

    grid.innerHTML = missionsList
      .map(function (m) {
        var isDone = Boolean(state.completedMissions[m.id]);
        var isUnlocked = m.id <= state.unlockedMission || isDone;
        var cardCls = "mission-card " + (isDone ? "is-done" : isUnlocked ? "is-unlocked" : "is-locked");
        var badgeCls = isDone ? "badge-verde" : isUnlocked ? "badge-turquesa" : "badge-laranja";
        var badgeText = isDone ? "Concluída" : isUnlocked ? "Disponível agora" : "Bloqueada (conclua a anterior)";

        return (
          '<article class="' + cardCls + '" role="listitem">' +
          '<div class="mission-card-img-wrap">' +
          '<img src="' + m.capa + '" alt="Ilustração da ' + m.titulo + '" loading="lazy">' +
          '<span class="badge ' + badgeCls + ' mission-card-status-tag">' +
          (isDone ? '<span aria-hidden="true">✓ </span>' : isUnlocked ? "" : '<span aria-hidden="true">🔒 </span>') +
          badgeText +
          "</span>" +
          "</div>" +
          '<div class="mission-card-body">' +
          "<h2>" + m.id + ". " + m.tituloCurto + "</h2>" +
          "<p>" + m.objetivo + "</p>" +
          '<button type="button" class="btn ' + (isDone ? "btn-success" : isUnlocked ? "btn-primary" : "btn-secondary") + '" data-open-mission="' + m.id + '"' + (isUnlocked ? "" : " disabled") + ">" +
          (isDone ? "Rever Missão " + m.id : isUnlocked ? "Abrir Missão " + m.id : "Bloqueada") +
          "</button>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    grid.querySelectorAll("[data-open-mission]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mId = Number(btn.getAttribute("data-open-mission"));
        window.ODState.resumeGame();
        navigate("mission", { missionId: mId });
      });
    });

    var allDone = [1, 2, 3, 4].every(function (id) { return Boolean(state.completedMissions[id]); });
    var finishBanner = document.getElementById("missions-finish-banner");
    if (finishBanner) {
      if (allDone) finishBanner.removeAttribute("hidden");
      else finishBanner.setAttribute("hidden", "");
    }
  }

  function renderConclusion() {
    var data = window.DOSSIE_DATA;
    var state = window.ODState.get();
    var conc = data.conclusao;

    document.getElementById("conclusion-subtitle").textContent = conc.subtitulo;
    document.getElementById("conclusion-final-message").textContent = conc.mensagemFinal;

    var listEl = document.getElementById("conclusion-missions-list");
    listEl.innerHTML = [data.missao1, data.missao2, data.missao3, data.missao4]
      .map(function (m) {
        var done = state.completedMissions[m.id];
        return (
          '<div class="completed-badge-card">' +
          "<strong>" + (done ? "✓ Concluída" : "Em andamento") + "</strong>" +
          "<span>" + m.id + ". " + m.tituloCurto + "</span>" +
          "</div>"
        );
      })
      .join("");

    var kEl = document.getElementById("conclusion-knowledge-list");
    kEl.innerHTML = conc.conhecimentosTrabalhados.map(function (item) {
      return "<li>" + item + "</li>";
    }).join("");

    var prevEl = document.getElementById("conclusion-card-preview");
    prevEl.innerHTML = window.ODMissions.buildCardPreviewMarkup(state.mission4.card);
  }

  /* =========================================================
     DEMONSTRAÇÃO INTERATIVA DA TELA 2 (COMO JOGAR)
     ========================================================= */
  function initHowToPlayDemo() {
    var cardBtn = document.getElementById("demo-card-btn");
    var catBtn = document.getElementById("demo-cat-btn");
    var sortStatus = document.getElementById("demo-sort-status");
    var choiceStatus = document.getElementById("demo-choice-status");
    var hintBtn = document.getElementById("demo-hint-btn");
    var hintBox = document.getElementById("demo-hint-box");
    var demoOptionsWrap = document.querySelector(".demo-options");
    var selected = false;

    if (cardBtn && catBtn) {
      cardBtn.addEventListener("click", function () {
        selected = !selected;
        cardBtn.setAttribute("aria-pressed", String(selected));
        sortStatus.textContent = selected
          ? "Carta selecionada! Agora pressione Enter ou clique em “Eletroeletrônicos e acessórios”."
          : "";
      });

      catBtn.addEventListener("click", function () {
        if (!selected) {
          sortStatus.textContent = "Dica: primeiro selecione “Mouse USB com defeito”.";
          return;
        }
        selected = false;
        cardBtn.setAttribute("aria-pressed", "false");
        sortStatus.textContent = "Isso mesmo! Mouse USB foi classificado por seleção sem precisar arrastar.";
      });
    }

    if (demoOptionsWrap && window.ODA11y && window.ODA11y.enableArrowNavigation) {
      window.ODA11y.enableArrowNavigation(demoOptionsWrap, '[role="radio"]');
    }

    document.querySelectorAll(".demo-opt").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".demo-opt").forEach(function (x) {
          x.classList.remove("is-selected");
          x.setAttribute("aria-checked", "false");
        });
        btn.classList.add("is-selected");
        btn.setAttribute("aria-checked", "true");
        var choice = btn.getAttribute("data-demo-choice");
        choiceStatus.textContent =
          choice === "certo"
            ? "Correto! Na investigação real vocês receberão explicações educativas como esta."
            : "Opa! No jogo, quando uma resposta precisa ser revista, vocês recebem uma pista e podem tentar novamente.";
      });
    });

    if (hintBtn && hintBox) {
      hintBtn.addEventListener("click", function () {
        var isHidden = hintBox.hasAttribute("hidden");
        if (isHidden) {
          hintBox.removeAttribute("hidden");
          hintBtn.setAttribute("aria-expanded", "true");
        } else {
          hintBox.setAttribute("hidden", "");
          hintBtn.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  /* =========================================================
     MODAL DE PAUSA / RETOMADA & MODAL DE REINÍCIO
     ========================================================= */
  function openPauseModal(fromResumeOnLoad) {
    var modal = document.getElementById("pause-modal");
    var resumeBtn = document.getElementById("btn-pause-resume");
    var locEl = document.getElementById("pause-location-text");
    var progEl = document.getElementById("pause-progress-text");
    var timeEl = document.getElementById("pause-time-text");
    if (!modal) return;

    if (!fromResumeOnLoad) {
      window.ODState.pauseGame();
    }
    var state = window.ODState.get();
    var doneCount = [1, 2, 3, 4].filter(function (id) { return Boolean(state.completedMissions[id]); }).length;

    if (locEl) locEl.textContent = window.ODState.getProgressLocationLabel();
    if (progEl) progEl.textContent = doneCount + " de 4 missões";
    if (timeEl) timeEl.textContent = state.pausedAt || "Agora";

    if (window.ODA11y && window.ODA11y.stopSpeech) {
      window.ODA11y.stopSpeech();
    }

    window.ODA11y.openModal(modal, resumeBtn, function () {
      window.ODState.resumeGame();
      updateHomeResumeUI();
    });
    window.ODA11y.announce("Investigação pausada. Todo o progresso foi salvo.");
  }

  function initPauseModal() {
    var openBtn = document.getElementById("btn-pause-open");
    var resumeBtn = document.getElementById("btn-pause-resume");
    var centralBtn = document.getElementById("btn-pause-central");
    var homeBtn = document.getElementById("btn-pause-home");

    if (openBtn) {
      openBtn.addEventListener("click", function () {
        openPauseModal(false);
      });
    }

    if (resumeBtn) {
      resumeBtn.addEventListener("click", function () {
        var state = window.ODState.get();
        var wasHome = state.currentScreen === "home";
        window.ODA11y.closeActiveModal();
        window.ODState.resumeGame();
        if (wasHome && window.ODState.hasProgress()) {
          resumeSavedProgress();
        } else {
          window.ODA11y.announce("Investigação retomada.");
        }
      });
    }

    if (centralBtn) {
      centralBtn.addEventListener("click", function () {
        window.ODA11y.closeActiveModal();
        window.ODState.resumeGame();
        navigate("missions");
      });
    }

    if (homeBtn) {
      homeBtn.addEventListener("click", function () {
        window.ODA11y.closeActiveModal();
        window.ODState.pauseGame();
        navigate("home");
      });
    }
  }

  function resumeSavedProgress() {
    var state = window.ODState.get();
    window.ODState.resumeGame();
    var allDone = [1, 2, 3, 4].every(function (id) { return Boolean(state.completedMissions[id]); });
    if (allDone && state.currentScreen === "conclusion") {
      navigate("conclusion");
      return;
    }
    var targetMission = Math.min(4, state.activeMissionId || state.unlockedMission || 1);
    navigate("mission", { missionId: targetMission });
  }

  function initResetModal() {
    var modal = document.getElementById("reset-modal");
    var openBtns = [document.getElementById("btn-reset-open"), document.getElementById("btn-conclusion-reset")];
    var cancelBtn = document.getElementById("btn-reset-cancel");
    var confirmBtn = document.getElementById("btn-reset-confirm");

    openBtns.forEach(function (b) {
      if (b) {
        b.addEventListener("click", function () {
          window.ODA11y.openModal(modal, cancelBtn);
        });
      }
    });

    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        window.ODA11y.closeActiveModal();
      });
    }

    if (confirmBtn) {
      confirmBtn.addEventListener("click", function () {
        window.ODA11y.closeActiveModal();
        window.ODState.resetAll();
        navigate("home");
        window.ODA11y.announce("Partida reiniciada e dados temporários apagados com sucesso.");
      });
    }
  }

  function registerOfflinePWA() {
    var badgeText = document.getElementById("offline-status-text");
    var swReady = false;

    function updateOnlineLabel() {
      if (!badgeText) return;
      if (window.location.protocol === "file:") {
        badgeText.textContent = "Modo Local Offline";
      } else if (!navigator.onLine) {
        badgeText.textContent = "Offline ativo";
      } else if (swReady) {
        badgeText.textContent = "Offline pronto (PWA)";
      } else if ("serviceWorker" in navigator) {
        badgeText.textContent = "Preparando offline...";
      } else {
        badgeText.textContent = "Modo Web";
      }
    }

    window.addEventListener("online", updateOnlineLabel);
    window.addEventListener("offline", updateOnlineLabel);
    updateOnlineLabel();

    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      navigator.serviceWorker.register("./sw.js").then(function () {
        return navigator.serviceWorker.ready;
      }).then(function () {
        swReady = true;
        updateOnlineLabel();
      }).catch(function () {
        /* Falha silenciosa em navegadores restritos */
      });
    }
  }

  function initNavigation() {
    document.getElementById("btn-home").addEventListener("click", function () { navigate("home"); });
    document.getElementById("btn-start-investigation").addEventListener("click", function () {
      if (window.ODState.hasProgress()) {
        resumeSavedProgress();
      } else {
        navigate("missions");
      }
    });
    var homeCentralBtn = document.getElementById("btn-home-central");
    if (homeCentralBtn) {
      homeCentralBtn.addEventListener("click", function () {
        window.ODState.resumeGame();
        navigate("missions");
      });
    }
    document.getElementById("btn-home-how").addEventListener("click", function () { navigate("how"); });
    document.getElementById("btn-nav-how").addEventListener("click", function () { navigate("how"); });
    document.getElementById("btn-how-back-home").addEventListener("click", function () { navigate("home"); });
    document.getElementById("btn-how-to-missions").addEventListener("click", function () { navigate("missions"); });
    document.getElementById("btn-missions-how").addEventListener("click", function () { navigate("how"); });
    document.getElementById("btn-back-to-central").addEventListener("click", function () { navigate("missions"); });
    document.getElementById("btn-go-conclusion").addEventListener("click", function () { navigate("conclusion"); });
    document.getElementById("btn-conclusion-central").addEventListener("click", function () { navigate("missions"); });

    document.getElementById("btn-conclusion-download-png").addEventListener("click", function () {
      window.ODCardExporter.exportPng(window.ODState.get().mission4.card);
    });
    document.getElementById("btn-conclusion-print").addEventListener("click", function () {
      window.print();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    window.ODA11y.init();
    initNavigation();
    initHowToPlayDemo();
    initPauseModal();
    initResetModal();
    registerOfflinePWA();

    var state = window.ODState.get();
    var initialScreen = state.currentScreen || "home";
    if (!SCREENS[initialScreen]) initialScreen = "home";
    navigate(initialScreen, { skipFocus: Boolean(state.paused && initialScreen !== "home") });

    if (state.paused && initialScreen !== "home") {
      openPauseModal(true);
    }
  });

  window.ODApp = {
    navigate: navigate,
    refreshHeaderProgress: refreshHeaderProgress,
    openPauseModal: openPauseModal
  };
})();
