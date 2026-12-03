(function () {
  "use strict";

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function focusAfterRender(selector) {
    window.requestAnimationFrame(function () {
      var stageRoot = document.getElementById("mission-stage-container");
      var target = (stageRoot && stageRoot.querySelector(selector)) || document.querySelector(selector);
      if (target && target.focus) {
        target.focus({ preventScroll: false });
      }
    });
  }

  function renderAndFocus(renderFn, selector) {
    renderFn();
    if (selector) focusAfterRender(selector);
  }

  function renderHintsMarkup(hintsList, shownCount) {
    var html = "";
    if (shownCount > 0) {
      var lastIdx = Math.min(shownCount, hintsList.length) - 1;
      html += '<div class="hint-stack" aria-live="polite">';
      for (var i = 0; i <= lastIdx; i++) {
        var idAttr = i === lastIdx ? ' id="latest-hint-callout"' : "";
        html += '<div' + idAttr + ' class="hint-callout" tabindex="-1" style="margin-bottom:0.6rem;">' + esc(hintsList[i]) + "</div>";
      }
      html += "</div>";
    }
    return html;
  }

  function renderConceptCallout(c) {
    if (!c) return "";
    return '<div class="concept-callout"><strong>' + esc(c.titulo) + "</strong><p>" + esc(c.texto) + "</p></div>";
  }

  function renderStageTitleRow(titleText, extraActionHtml) {
    return (
      '<div class="stage-title-row">' +
      '<h2 id="stage-heading" tabindex="-1">' + esc(titleText) + "</h2>" +
      '<div class="stage-title-actions">' +
      (extraActionHtml || "") +
      '<button type="button" class="btn btn-ghost btn-xs" id="btn-listen-stage" title="Ouvir leitura desta etapa em voz alta">' +
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
      "<span>Ouvir etapa</span>" +
      "</button>" +
      "</div>" +
      "</div>"
    );
  }

  function bindStageListenButton() {
    var btn = document.getElementById("btn-listen-stage");
    var stageCard = document.querySelector("#mission-stage-container .stage-card");
    if (btn && stageCard) {
      btn.addEventListener("click", function () {
        window.ODA11y.speakText(stageCard.innerText || stageCard.textContent);
      });
    }
  }

  function renderPills(steps, currentIndex, completedMap, onSelectStep) {
    var el = document.getElementById("mission-step-pills");
    if (!el) return;
    var highestAllowed = currentIndex;
    Object.keys(completedMap || {}).forEach(function (k) {
      var idx = Number(k);
      if (completedMap[k] && idx + 1 > highestAllowed) {
        highestAllowed = Math.min(steps.length - 1, idx + 1);
      }
    });

    el.innerHTML = steps
      .map(function (st, idx) {
        var isDone = Boolean(completedMap[idx]);
        var isCurrent = idx === currentIndex;
        var canVisit = idx <= highestAllowed || isDone;
        var cls = "step-pill";
        if (isDone) cls += " is-done";
        else if (isCurrent) cls += " is-current";
        return (
          '<button type="button" class="' + cls + '" data-step-idx="' + idx + '"' +
          (isCurrent ? ' aria-current="step"' : "") +
          (canVisit ? "" : " disabled") + ">" +
          (isDone ? '<span aria-hidden="true">✓ </span>' : "") +
          esc(st) +
          "</button>"
        );
      })
      .join("");

    if (typeof onSelectStep === "function") {
      el.querySelectorAll("[data-step-idx]").forEach(function (btn) {
        btn.addEventListener("click", function () {
          var targetIdx = Number(btn.getAttribute("data-step-idx"));
          if (targetIdx !== currentIndex) {
            onSelectStep(targetIdx);
          }
        });
      });
    }
  }

  /* =========================================================
     RENDERIZADOR PRINCIPAL DE MISSÃO
     ========================================================= */
  function renderMission(missionId) {
    var data = window.DOSSIE_DATA;
    var state = window.ODState.get();
    state.activeMissionId = missionId;

    var missionObj =
      missionId === 1
        ? data.missao1
        : missionId === 2
        ? data.missao2
        : missionId === 3
        ? data.missao3
        : data.missao4;

    document.getElementById("mission-badge-num").textContent = "Missão " + missionId + " de 4";
    document.getElementById("mission-env-title").textContent = missionObj.titulo;
    document.getElementById("mission-env-objective").textContent = missionObj.objetivo;
    document.getElementById("mission-env-context").textContent = missionObj.contexto;

    var listenBtn = document.getElementById("btn-listen-mission");
    if (listenBtn) {
      listenBtn.onclick = function () {
        var stageText = document.getElementById("mission-stage-container").innerText;
        window.ODA11y.speakText(
          missionObj.titulo + ". Objetivo: " + missionObj.objetivo + ". " + missionObj.contexto + ". " + stageText
        );
      };
    }

    if (missionId === 1) renderMission1();
    else if (missionId === 2) renderMission2();
    else if (missionId === 3) renderMission3();
    else renderMission4();
  }

  /* =========================================================
     MISSÃO 1 – O DESCARTE MISTERIOSO
     ========================================================= */
  function renderMission1() {
    var m1 = window.DOSSIE_DATA.missao1;
    var s1 = window.ODState.get().mission1;
    var container = document.getElementById("mission-stage-container");

    renderPills(
      ["Etapa 1.1: 9 Cartas", "Etapa 1.2: Composição e Baterias", "Etapa 1.3: Ciência e Logística Reversa"],
      s1.stage - 1,
      { 0: s1.stage1Validated, 1: s1.stage2Validated, 2: s1.stage3Validated },
      function (idx) {
        s1.stage = idx + 1;
        window.ODState.save();
        renderMission1();
        focusAfterRender("#stage-heading");
      }
    );

    if (s1.stage === 1) renderMission1Stage1(m1, s1, container);
    else if (s1.stage === 2) renderMission1Stage2(m1, s1, container);
    else renderMission1Stage3(m1, s1, container);
  }

  function renderMission1Stage1(m1, s1, container) {
    var st = m1.etapa1;
    var selectedItem = st.itens.find(function (it) { return it.id === s1.selectedCardId; });
    var assignedCount = Object.keys(s1.assignments).length;

    var poolHtml = st.itens
      .map(function (item) {
        var assignedCat = s1.assignments[item.id];
        var isSel = s1.selectedCardId === item.id;
        var statusCls = "";
        var statusPrefix = "";
        var statusText = assignedCat
          ? "Em: " + st.categorias.find(function (c) { return c.id === assignedCat; }).nome
          : "Aguardando classificação";

        if (s1.stage1Feedback && assignedCat) {
          if (assignedCat === item.categoriaCorreta) {
            statusCls = " is-correct";
            statusPrefix = "✓ ";
            statusText = "Correto";
          } else {
            statusCls = " is-wrong";
            statusPrefix = "⚠ ";
            statusText = "Revisar categoria";
          }
        }

        return (
          '<button type="button" class="waste-card' + statusCls + '" data-card-id="' + esc(item.id) + '" aria-pressed="' + String(isSel) + '" aria-label="' + esc(item.nome + ", " + statusText) + '">' +
          '<img src="' + esc(item.imagem) + '" alt="" loading="lazy">' +
          '<span class="waste-card-name">' + esc(item.nome) + "</span>" +
          '<span class="waste-card-state">' +
          (statusPrefix ? '<span aria-hidden="true">' + statusPrefix + "</span>" : "") +
          esc(statusText) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    var binsHtml = st.categorias
      .map(function (cat) {
        var itemsInBin = st.itens.filter(function (it) { return s1.assignments[it.id] === cat.id; });
        var chipsHtml = itemsInBin.length
          ? itemsInBin
              .map(function (it) {
                var chipCls = "assigned-chip";
                if (s1.stage1Feedback) {
                  chipCls += it.categoriaCorreta === cat.id ? " is-correct" : " is-wrong";
                }
                return (
                  '<button type="button" class="' + chipCls + '" data-remove-card="' + esc(it.id) + '" aria-label="Remover ou mover ' + esc(it.nome) + " de " + esc(cat.nome) + '">' +
                  '<img src="' + esc(it.imagem) + '" alt="">' +
                  "<span>" + esc(it.nome) + ' <span aria-hidden="true">✕</span></span>' +
                  "</button>"
                );
              })
              .join("")
          : '<span class="small-note">Nenhum item colocado aqui ainda.</span>';

        return (
          '<div class="category-bin' + (selectedItem ? " is-targetable" : "") + '" data-bin-id="' + esc(cat.id) + '">' +
          '<div class="category-bin-header">' +
          "<div>" +
          "<h3>" + esc(cat.nome) + "</h3>" +
          "<p>" + esc(cat.descricao) + "</p>" +
          "</div>" +
          '<button type="button" class="btn btn-secondary btn-sm" data-assign-cat="' + esc(cat.id) + '"' + (selectedItem ? "" : " disabled") + ' aria-label="' + (selectedItem ? "Colocar " + esc(selectedItem.nome) + " em " + esc(cat.nome) : "Selecione uma carta primeiro para colocar em " + esc(cat.nome)) + '">' +
          (selectedItem ? "Colocar aqui" : "Selecione 1 carta") +
          "</button>" +
          "</div>" +
          '<div class="bin-items">' + chipsHtml + "</div>" +
          "</div>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (s1.stage1Feedback) {
      if (s1.stage1Validated) {
        feedbackHtml =
          '<div class="feedback-box is-success" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">✓ </span>Classificação completa e correta!</h3>' +
          "<p>Todos os 9 itens da escola de Pinheiro (MA) foram separados corretamente: 6 eletroeletrônicos e acessórios (mistura de metais como cobre/ouro/prata, plásticos, vidro e cerâmicas), 1 grupo de pilhas (dispositivos eletroquímicos), 1 lâmpada fluorescente (que pode conter mercúrio) e 1 caderno de papel em outros resíduos.</p>" +
          '<div class="screen-footer-actions" style="margin-top:0.4rem;">' +
          '<button type="button" class="btn btn-success btn-lg" id="btn-m1-next-2">Continuar para Etapa 1.2 <span aria-hidden="true">→</span></button>' +
          "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="feedback-box is-review" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">⚠ </span>Analisem novamente as evidências</h3>' +
          "<p>" + esc(s1.stage1FeedbackMsg) + "</p>" +
          "</div>";
      }
    }

    container.innerHTML =
      '<div class="stage-card">' +
      renderStageTitleRow(st.titulo, '<span class="badge badge-turquesa">' + assignedCount + " de 9 classificadas</span>") +
      "<p>" + esc(st.instrucao) + "</p>" +
      renderConceptCallout(st.conceitoCientifico) +
      '<div class="selected-banner" aria-live="polite">' +
      (selectedItem
        ? '<span>Carta selecionada: <strong>' + esc(selectedItem.nome) + "</strong> (" + esc(selectedItem.dicaCurta) + ") — agora use Tab ou clique em <em>“Colocar aqui”</em> na categoria desejada.</span>"
        : "<span><strong>Passo 1:</strong> Selecione uma das 9 cartas abaixo (com clique, toque ou teclado) para ver pistas de sua composição.</span>") +
      "</div>" +
      '<div class="cards-pool" role="group" aria-label="Cartas de resíduos da caixa">' + poolHtml + "</div>" +
      '<div class="categories-grid" role="group" aria-label="Painel de categorias de destinação">' + binsHtml + "</div>" +
      renderHintsMarkup(st.pistas, s1.hintsShown[1] || 0) +
      '<div class="stage-actions">' +
      '<button type="button" class="btn btn-hint" id="btn-m1-hint-1">Solicitar pista (' + Math.min(s1.hintsShown[1] || 0, st.pistas.length) + "/" + st.pistas.length + ")</button>" +
      '<button type="button" class="btn btn-primary btn-lg" id="btn-m1-confirm-1">Confirmar resposta</button>' +
      "</div>" +
      feedbackHtml +
      "</div>";

    bindStageListenButton();
    window.ODA11y.enableArrowNavigation(container.querySelector(".cards-pool"), ".waste-card");
    window.ODA11y.enableArrowNavigation(container.querySelector(".categories-grid"), "[data-assign-cat]");

    container.querySelectorAll("[data-card-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cid = btn.getAttribute("data-card-id");
        s1.selectedCardId = s1.selectedCardId === cid ? null : cid;
        window.ODState.save();
        var item = st.itens.find(function (x) { return x.id === cid; });
        renderAndFocus(function () {
          renderMission1Stage1(m1, s1, container);
        }, s1.selectedCardId ? '[data-assign-cat]:not([disabled])' : '[data-card-id="' + cid + '"]');
        window.ODA11y.announce(
          s1.selectedCardId && item
            ? "Carta selecionada: " + item.nome + ". Escolha uma categoria para colocar."
            : "Seleção de carta cancelada."
        );
      });
    });

    container.querySelectorAll("[data-assign-cat]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (!s1.selectedCardId) return;
        var cardId = s1.selectedCardId;
        var catId = btn.getAttribute("data-assign-cat");
        var catObj = st.categorias.find(function (c) { return c.id === catId; });
        var itemObj = st.itens.find(function (it) { return it.id === cardId; });
        s1.assignments[cardId] = catId;
        s1.selectedCardId = null;
        s1.stage1Feedback = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage1(m1, s1, container);
        }, '[data-card-id="' + cardId + '"]');
        if (itemObj && catObj) {
          window.ODA11y.announce(itemObj.nome + " colocado em " + catObj.nome + ".");
        }
      });
    });

    container.querySelectorAll("[data-remove-card]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cid = btn.getAttribute("data-remove-card");
        var itemObj = st.itens.find(function (it) { return it.id === cid; });
        delete s1.assignments[cid];
        s1.selectedCardId = cid;
        s1.stage1Feedback = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage1(m1, s1, container);
        }, '[data-card-id="' + cid + '"]');
        if (itemObj) {
          window.ODA11y.announce(itemObj.nome + " devolvido para seleção.");
        }
      });
    });

    document.getElementById("btn-m1-hint-1").addEventListener("click", function () {
      if ((s1.hintsShown[1] || 0) < st.pistas.length) {
        s1.hintsShown[1] = (s1.hintsShown[1] || 0) + 1;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage1(m1, s1, container);
        }, "#latest-hint-callout");
        window.ODA11y.announce(st.pistas[s1.hintsShown[1] - 1]);
      }
    });

    document.getElementById("btn-m1-confirm-1").addEventListener("click", function () {
      var missing = st.itens.filter(function (it) { return !s1.assignments[it.id]; });
      if (missing.length > 0) {
        s1.stage1Feedback = true;
        s1.stage1Validated = false;
        s1.stage1FeedbackMsg = "Ainda faltam " + missing.length + " carta(s) para classificar antes de confirmar.";
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage1(m1, s1, container);
        }, ".feedback-box");
        window.ODA11y.announceAlert(s1.stage1FeedbackMsg);
        return;
      }

      var wrong = st.itens.filter(function (it) { return s1.assignments[it.id] !== it.categoriaCorreta; });
      s1.stage1Feedback = true;
      if (wrong.length === 0) {
        s1.stage1Validated = true;
        s1.stage1FeedbackMsg = "";
        window.ODA11y.announce("Parabéns! Todas as 9 cartas foram classificadas corretamente.");
      } else {
        s1.stage1Validated = false;
        s1.stage1FeedbackMsg =
          wrong.length + " item(ns) precisam ser revistos. Selecione o item para movê-lo e use uma pista se precisar.";
        window.ODA11y.announceAlert(s1.stage1FeedbackMsg);
      }
      window.ODState.save();
      renderAndFocus(function () {
        renderMission1Stage1(m1, s1, container);
      }, ".feedback-box");
    });

    var nextBtn = document.getElementById("btn-m1-next-2");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        s1.stage = 2;
        window.ODState.save();
        renderMission1();
        focusAfterRender("#stage-heading");
        window.ODA11y.announce("Avançou para Etapa 1.2.");
      });
    }
  }

  function renderMission1Stage2(m1, s1, container) {
    var st = m1.etapa2;

    var optsHtml = st.opcoes
      .map(function (op, idx) {
        var sel = s1.stage2Choice === op.id;
        return (
          '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m1s2-opt="' + esc(op.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + String.fromCharCode(65 + idx) + "</span>" +
          "<span>" + esc(op.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var justHtml = st.justificativas
      .map(function (j, idx) {
        var sel = s1.stage2Just === j.id;
        return (
          '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m1s2-just="' + esc(j.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + (idx + 1) + "</span>" +
          "<span>" + esc(j.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (s1.stage2Feedback) {
      if (s1.stage2Validated) {
        var okOp = st.opcoes.find(function (o) { return o.correta; });
        feedbackHtml =
          '<div class="feedback-box is-success" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">✓ </span>Decisão responsável confirmada!</h3>' +
          "<p>" + esc(okOp.feedbackAcerto) + "</p>" +
          '<div class="screen-footer-actions" style="margin-top:0.4rem;">' +
          '<button type="button" class="btn btn-success btn-lg" id="btn-m1-next-3">Continuar para Etapa 1.3 <span aria-hidden="true">→</span></button>' +
          "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="feedback-box is-review" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">⚠ </span>Vamos revisar essa decisão</h3>' +
          "<p>" + esc(s1.stage2FeedbackMsg) + "</p>" +
          "</div>";
      }
    }

    container.innerHTML =
      '<div class="stage-card">' +
      renderStageTitleRow(st.titulo, '<button type="button" class="btn btn-secondary btn-xs" id="btn-m1-back-1"><span aria-hidden="true">← </span>Rever Etapa 1.1</button>') +
      renderConceptCallout(st.conceitoCientifico) +
      '<div class="post-card is-investigation"><strong>Situação encontrada em Pinheiro (MA):</strong><p style="margin:0;">' + esc(st.situacao) + "</p></div>" +
      '<div class="question-block"><h3 id="m1s2-q1-label">' + esc(st.perguntaPrincipal) + '</h3><div class="options-stack" id="m1s2-opt-group" role="radiogroup" aria-labelledby="m1s2-q1-label">' + optsHtml + "</div></div>" +
      '<div class="question-block"><h3 id="m1s2-q2-label">Justificativa da equipe (selecione o argumento científico):</h3><div class="options-stack" id="m1s2-just-group" role="radiogroup" aria-labelledby="m1s2-q2-label">' + justHtml + "</div></div>" +
      '<div class="field-group"><label for="m1s2-notes">Registro opcional da conversa da equipe:</label>' +
      '<textarea id="m1s2-notes" class="team-notes-field" placeholder="Escrevam em poucas palavras por que escolheram essa opção...">' + esc(s1.stage2Notes || "") + "</textarea></div>" +
      renderHintsMarkup(st.pistas, s1.hintsShown[2] || 0) +
      '<div class="stage-actions">' +
      '<button type="button" class="btn btn-hint" id="btn-m1-hint-2">Solicitar pista (' + Math.min(s1.hintsShown[2] || 0, st.pistas.length) + "/" + st.pistas.length + ")</button>" +
      '<button type="button" class="btn btn-primary btn-lg" id="btn-m1-confirm-2">Confirmar resposta</button>' +
      "</div>" +
      feedbackHtml +
      "</div>";

    bindStageListenButton();
    window.ODA11y.enableArrowNavigation(document.getElementById("m1s2-opt-group"), '[role="radio"]');
    window.ODA11y.enableArrowNavigation(document.getElementById("m1s2-just-group"), '[role="radio"]');

    document.getElementById("btn-m1-back-1").addEventListener("click", function () {
      s1.stage = 1;
      window.ODState.save();
      renderMission1();
      focusAfterRender("#stage-heading");
    });

    container.querySelectorAll("[data-m1s2-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-m1s2-opt");
        s1.stage2Choice = val;
        s1.stage2Feedback = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage2(m1, s1, container);
        }, '[data-m1s2-opt="' + val + '"]');
      });
    });

    container.querySelectorAll("[data-m1s2-just]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-m1s2-just");
        s1.stage2Just = val;
        s1.stage2Feedback = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage2(m1, s1, container);
        }, '[data-m1s2-just="' + val + '"]');
      });
    });

    document.getElementById("m1s2-notes").addEventListener("input", function (ev) {
      s1.stage2Notes = ev.target.value;
      window.ODState.save();
    });

    document.getElementById("btn-m1-hint-2").addEventListener("click", function () {
      if ((s1.hintsShown[2] || 0) < st.pistas.length) {
        s1.hintsShown[2] = (s1.hintsShown[2] || 0) + 1;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage2(m1, s1, container);
        }, "#latest-hint-callout");
        window.ODA11y.announce(st.pistas[s1.hintsShown[2] - 1]);
      }
    });

    document.getElementById("btn-m1-confirm-2").addEventListener("click", function () {
      if (!s1.stage2Choice || !s1.stage2Just) {
        s1.stage2Feedback = true;
        s1.stage2Validated = false;
        s1.stage2FeedbackMsg = "Selecionem uma alternativa de decisão e uma justificativa antes de confirmar.";
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage2(m1, s1, container);
        }, ".feedback-box");
        window.ODA11y.announceAlert(s1.stage2FeedbackMsg);
        return;
      }
      var chosenOp = st.opcoes.find(function (o) { return o.id === s1.stage2Choice; });
      var chosenJust = st.justificativas.find(function (j) { return j.id === s1.stage2Just; });
      s1.stage2Feedback = true;
      if (chosenOp.correta && chosenJust.correta) {
        s1.stage2Validated = true;
        s1.stage2FeedbackMsg = "";
        window.ODA11y.announce("Decisão responsável confirmada!");
      } else {
        s1.stage2Validated = false;
        s1.stage2FeedbackMsg = !chosenOp.correta
          ? chosenOp.feedbackErro
          : "A decisão está no caminho certo, mas revisem a justificativa selecionada usando a pista.";
        window.ODA11y.announceAlert(s1.stage2FeedbackMsg);
      }
      window.ODState.save();
      renderAndFocus(function () {
        renderMission1Stage2(m1, s1, container);
      }, ".feedback-box");
    });

    var nextBtn = document.getElementById("btn-m1-next-3");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        s1.stage = 3;
        window.ODState.save();
        renderMission1();
        focusAfterRender("#stage-heading");
        window.ODA11y.announce("Avançou para Etapa 1.3.");
      });
    }
  }

  function renderMission1Stage3(m1, s1, container) {
    var st = m1.etapa3;
    var pub = st.publicacaoFicticia;
    var src = st.fonteInstitucional;

    var q1 = st.perguntas[0];
    var q2 = st.perguntas[1];

    var q1Html = q1.opcoes
      .map(function (op, idx) {
        var sel = s1.stage3Q1 === op.id;
        return (
          '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m1q1="' + esc(op.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + String.fromCharCode(65 + idx) + "</span>" +
          "<span>" + esc(op.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var q2Html = q2.opcoes
      .map(function (op, idx) {
        var sel = s1.stage3Q2 === op.id;
        return (
          '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m1q2="' + esc(op.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + String.fromCharCode(65 + idx) + "</span>" +
          "<span>" + esc(op.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (s1.stage3Feedback) {
      if (s1.stage3Validated) {
        feedbackHtml =
          '<div class="feedback-box is-success" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">✓ </span>' + esc(m1.conclusaoMissao.titulo) + "</h3>" +
          "<p>" + esc(m1.conclusaoMissao.resumo) + "</p>" +
          '<div class="screen-footer-actions" style="margin-top:0.5rem;">' +
          '<button type="button" class="btn btn-success btn-lg" id="btn-m1-finish">Concluir Missão 1 e abrir Missão 2 <span aria-hidden="true">→</span></button>' +
          "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="feedback-box is-review" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">⚠ </span>Analisem os detalhes das duas fontes</h3>' +
          "<p>" + esc(s1.stage3FeedbackMsg) + "</p>" +
          "</div>";
      }
    }

    container.innerHTML =
      '<div class="stage-card">' +
      renderStageTitleRow(st.titulo, '<button type="button" class="btn btn-secondary btn-xs" id="btn-m1-back-2"><span aria-hidden="true">← </span>Rever Etapa 1.2</button>') +
      "<p>" + esc(st.contexto) + "</p>" +
      renderConceptCallout(st.conceitoCientifico) +
      '<div class="evidence-compare-grid">' +
      '<div class="post-card is-suspect">' +
      '<span class="badge badge-coral">Orientação informal recebida</span>' +
      '<div class="meta-table">' +
      '<div class="meta-row"><span class="meta-key">Origem:</span><span>' + esc(pub.perfil) + "</span></div>" +
      '<div class="meta-row"><span class="meta-key">Tipo:</span><span>' + esc(pub.data) + "</span></div>" +
      "</div>" +
      '<div class="quote-box">' + esc(pub.afirmacao) + "</div>" +
      "</div>" +
      '<div class="post-card is-official">' +
      '<span class="badge badge-verde">Base científica e Logística Reversa</span>' +
      '<div class="meta-table">' +
      '<div class="meta-row"><span class="meta-key">Referência:</span><span>' + esc(src.orgao) + "</span></div>" +
      '<div class="meta-row"><span class="meta-key">Área:</span><span>' + esc(src.data) + "</span></div>" +
      "</div>" +
      "<p style='margin:0;'>" + esc(src.resumo) + "</p>" +
      "</div>" +
      "</div>" +
      '<div class="question-block"><h3 id="m1s3-q1-label">' + esc(q1.enunciado) + '</h3><div class="options-stack" id="m1s3-q1-group" role="radiogroup" aria-labelledby="m1s3-q1-label">' + q1Html + "</div></div>" +
      '<div class="question-block"><h3 id="m1s3-q2-label">' + esc(q2.enunciado) + '</h3><div class="options-stack" id="m1s3-q2-group" role="radiogroup" aria-labelledby="m1s3-q2-label">' + q2Html + "</div></div>" +
      renderHintsMarkup(st.pistas, s1.hintsShown[3] || 0) +
      '<div class="stage-actions">' +
      '<button type="button" class="btn btn-hint" id="btn-m1-hint-3">Solicitar pista (' + Math.min(s1.hintsShown[3] || 0, st.pistas.length) + "/" + st.pistas.length + ")</button>" +
      '<button type="button" class="btn btn-primary btn-lg" id="btn-m1-confirm-3">Confirmar resposta</button>' +
      "</div>" +
      feedbackHtml +
      "</div>";

    bindStageListenButton();
    window.ODA11y.enableArrowNavigation(document.getElementById("m1s3-q1-group"), '[role="radio"]');
    window.ODA11y.enableArrowNavigation(document.getElementById("m1s3-q2-group"), '[role="radio"]');

    document.getElementById("btn-m1-back-2").addEventListener("click", function () {
      s1.stage = 2;
      window.ODState.save();
      renderMission1();
      focusAfterRender("#stage-heading");
    });

    container.querySelectorAll("[data-m1q1]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-m1q1");
        s1.stage3Q1 = val;
        s1.stage3Feedback = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage3(m1, s1, container);
        }, '[data-m1q1="' + val + '"]');
      });
    });

    container.querySelectorAll("[data-m1q2]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-m1q2");
        s1.stage3Q2 = val;
        s1.stage3Feedback = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage3(m1, s1, container);
        }, '[data-m1q2="' + val + '"]');
      });
    });

    document.getElementById("btn-m1-hint-3").addEventListener("click", function () {
      if ((s1.hintsShown[3] || 0) < st.pistas.length) {
        s1.hintsShown[3] = (s1.hintsShown[3] || 0) + 1;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage3(m1, s1, container);
        }, "#latest-hint-callout");
        window.ODA11y.announce(st.pistas[s1.hintsShown[3] - 1]);
      }
    });

    document.getElementById("btn-m1-confirm-3").addEventListener("click", function () {
      if (!s1.stage3Q1 || !s1.stage3Q2) {
        s1.stage3Feedback = true;
        s1.stage3Validated = false;
        s1.stage3FeedbackMsg = "Respondam às duas perguntas de análise antes de confirmar.";
        window.ODState.save();
        renderAndFocus(function () {
          renderMission1Stage3(m1, s1, container);
        }, ".feedback-box");
        window.ODA11y.announceAlert(s1.stage3FeedbackMsg);
        return;
      }
      var ok1 = q1.opcoes.find(function (o) { return o.id === s1.stage3Q1; }).correta;
      var ok2 = q2.opcoes.find(function (o) { return o.id === s1.stage3Q2; }).correta;
      s1.stage3Feedback = true;
      if (ok1 && ok2) {
        s1.stage3Validated = true;
        s1.stage3FeedbackMsg = "";
        window.ODState.completeMission(1);
        window.ODApp.refreshHeaderProgress();
        window.ODA11y.announce("Missão 1 concluída! Missão 2 desbloqueada.");
      } else {
        s1.stage3Validated = false;
        s1.stage3FeedbackMsg = !ok1 && !ok2
          ? "Revisem as duas respostas observando a composição diversa dos materiais e as condições que favorecem a contaminação ambiental."
          : !ok1
          ? "A Pergunta 2 está correta, mas revisem a Pergunta 1 sobre composição dos REEE, químicas das baterias e mercúrio em lâmpadas."
          : "A Pergunta 1 está correta, mas revisem a Pergunta 2 sobre integridade física, quebra e exposição ao ambiente.";
        window.ODA11y.announceAlert(s1.stage3FeedbackMsg);
      }
      window.ODState.save();
      renderAndFocus(function () {
        renderMission1Stage3(m1, s1, container);
      }, ".feedback-box");
    });

    var finishBtn = document.getElementById("btn-m1-finish");
    if (finishBtn) {
      finishBtn.addEventListener("click", function () {
        window.ODApp.navigate("missions");
      });
    }
  }

  /* =========================================================
     MISSÃO 2 – VERDADE OU DESINFORMAÇÃO?
     ========================================================= */
  function renderMission2() {
    var m2 = window.DOSSIE_DATA.missao2;
    var s2 = window.ODState.get().mission2;
    var container = document.getElementById("mission-stage-container");
    var idx = s2.caseIndex;
    var caso = m2.casos[idx];
    var ans = s2.answers[caso.id];

    renderPills(
      m2.casos.map(function (c, i) { return "Caso " + (i + 1) + " de " + m2.casos.length; }),
      idx,
      {
        0: s2.answers.pub1.validated,
        1: s2.answers.pub2.validated,
        2: s2.answers.pub3.validated
      },
      function (targetIdx) {
        s2.caseIndex = targetIdx;
        window.ODState.save();
        renderMission2();
        focusAfterRender("#stage-heading");
      }
    );

    var classHtml = m2.categoriasClassificacao
      .map(function (cat, i) {
        var sel = ans.classification === cat.id;
        return (
          '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m2-class="' + esc(cat.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + (i + 1) + "</span>" +
          "<div><strong>" + esc(cat.label) + "</strong><br><small class='muted'>" + esc(cat.descricao) + "</small></div>" +
          "</button>"
        );
      })
      .join("");

    var critHtml = caso.criteriosJustificativa
      .map(function (cr) {
        var checked = ans.criteria.indexOf(cr.id) !== -1;
        return (
          '<button type="button" role="checkbox" aria-checked="' + String(checked) + '" class="choice-btn' + (checked ? " is-selected" : "") + '" data-m2-crit="' + esc(cr.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + (checked ? "✓" : "") + "</span>" +
          "<span>" + esc(cr.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (ans.feedbackShown) {
      if (ans.validated) {
        var isLast = idx === m2.casos.length - 1;
        feedbackHtml =
          '<div class="feedback-box is-success" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">✓ </span>Análise crítica verificada!</h3>' +
          "<p>" + esc(caso.explicacaoFinal) + "</p>" +
          '<div class="screen-footer-actions" style="margin-top:0.4rem;">' +
          '<button type="button" class="btn btn-success btn-lg" id="btn-m2-next">' +
          (isLast ? 'Concluir Missão 2 e liberar Missão 3 <span aria-hidden="true">→</span>' : 'Continuar para próxima publicação <span aria-hidden="true">→</span>') +
          "</button>" +
          "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="feedback-box is-review" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">⚠ </span>Revisem as pistas da publicação</h3>' +
          "<p>" + esc(ans.feedbackMsg) + "</p>" +
          "</div>";
      }
    }

    container.innerHTML =
      '<div class="stage-card">' +
      renderStageTitleRow(caso.tituloCaso, idx > 0 ? '<button type="button" class="btn btn-secondary btn-xs" id="btn-m2-prev"><span aria-hidden="true">← </span>Publicação anterior</button>' : "") +
      '<div class="post-card is-investigation">' +
      '<span class="badge badge-roxo">Evidência digital em análise</span>' +
      '<div class="meta-table">' +
      '<div class="meta-row"><span class="meta-key">Autor ou perfil:</span><span>' + esc(caso.publicacao.autor) + "</span></div>" +
      '<div class="meta-row"><span class="meta-key">Data:</span><span>' + esc(caso.publicacao.data) + "</span></div>" +
      '<div class="meta-row"><span class="meta-key">Fonte citada:</span><span>' + esc(caso.publicacao.fonte) + "</span></div>" +
      "</div>" +
      '<div class="quote-box">' + esc(caso.publicacao.afirmacao) + "</div>" +
      '<p style="margin:0;"><strong>Evidências disponíveis:</strong> ' + esc(caso.publicacao.evidenciaDisponivel) + "</p>" +
      "</div>" +
      '<div class="question-block"><h3 id="m2-q1-label">1. Como a equipe classifica esta publicação?</h3><div class="options-stack" id="m2-class-group" role="radiogroup" aria-labelledby="m2-q1-label">' + classHtml + "</div></div>" +
      '<div class="question-block"><h3 id="m2-q2-label">2. Quais critérios justificam a decisão? (Marquem os 2 critérios corretos)</h3><div class="options-stack" id="m2-crit-group" role="group" aria-labelledby="m2-q2-label">' + critHtml + "</div></div>" +
      '<div class="field-group"><label for="m2-notes">Justificativa complementar da equipe (opcional):</label>' +
      '<textarea id="m2-notes" class="team-notes-field" placeholder="Anotem os sinais que chamaram atenção na publicação...">' + esc(ans.notes || "") + "</textarea></div>" +
      renderHintsMarkup(caso.pistas, ans.hintsShown || 0) +
      '<div class="stage-actions">' +
      '<button type="button" class="btn btn-hint" id="btn-m2-hint">Solicitar pista (' + Math.min(ans.hintsShown || 0, caso.pistas.length) + "/" + caso.pistas.length + ")</button>" +
      '<button type="button" class="btn btn-primary btn-lg" id="btn-m2-confirm">Confirmar resposta</button>' +
      "</div>" +
      feedbackHtml +
      "</div>";

    bindStageListenButton();
    window.ODA11y.enableArrowNavigation(document.getElementById("m2-class-group"), '[role="radio"]');
    window.ODA11y.enableArrowNavigation(document.getElementById("m2-crit-group"), '[role="checkbox"]');

    var prevBtn = document.getElementById("btn-m2-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        s2.caseIndex = Math.max(0, idx - 1);
        window.ODState.save();
        renderMission2();
        focusAfterRender("#stage-heading");
      });
    }

    container.querySelectorAll("[data-m2-class]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-m2-class");
        ans.classification = val;
        ans.feedbackShown = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission2();
        }, '[data-m2-class="' + val + '"]');
      });
    });

    container.querySelectorAll("[data-m2-crit]").forEach(function (b) {
      b.addEventListener("click", function () {
        var cid = b.getAttribute("data-m2-crit");
        var pos = ans.criteria.indexOf(cid);
        if (pos === -1) ans.criteria.push(cid);
        else ans.criteria.splice(pos, 1);
        ans.feedbackShown = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission2();
        }, '[data-m2-crit="' + cid + '"]');
      });
    });

    document.getElementById("m2-notes").addEventListener("input", function (ev) {
      ans.notes = ev.target.value;
      window.ODState.save();
    });

    document.getElementById("btn-m2-hint").addEventListener("click", function () {
      if ((ans.hintsShown || 0) < caso.pistas.length) {
        ans.hintsShown = (ans.hintsShown || 0) + 1;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission2();
        }, "#latest-hint-callout");
        window.ODA11y.announce(caso.pistas[ans.hintsShown - 1]);
      }
    });

    document.getElementById("btn-m2-confirm").addEventListener("click", function () {
      if (!ans.classification || ans.criteria.length === 0) {
        ans.feedbackShown = true;
        ans.validated = false;
        ans.feedbackMsg = "Escolham a classificação da publicação e marquem os critérios de justificativa antes de confirmar.";
        window.ODState.save();
        renderAndFocus(function () {
          renderMission2();
        }, ".feedback-box");
        window.ODA11y.announceAlert(ans.feedbackMsg);
        return;
      }

      var expectedCriteria = caso.criteriosJustificativa
        .filter(function (c) { return c.correta; })
        .map(function (c) { return c.id; })
        .sort()
        .join(",");
      var givenCriteria = ans.criteria.slice().sort().join(",");
      var classOk = ans.classification === caso.classificacaoCorreta;
      var critOk = givenCriteria === expectedCriteria;

      ans.feedbackShown = true;
      if (classOk && critOk) {
        ans.validated = true;
        ans.feedbackMsg = "";
        if (idx === m2.casos.length - 1) {
          window.ODState.completeMission(2);
          window.ODApp.refreshHeaderProgress();
          window.ODA11y.announce("Missão 2 concluída! Missão 3 desbloqueada.");
        } else {
          window.ODA11y.announce("Análise crítica verificada!");
        }
      } else {
        ans.validated = false;
        ans.feedbackMsg = !classOk
          ? "Reavaliem se há fonte verificável ou contradição com a ciência dos materiais e consultem uma pista."
          : "A classificação está correta! Agora ajustem os critérios marcados para corresponder aos dois fundamentos científicos.";
        window.ODA11y.announceAlert(ans.feedbackMsg);
      }
      window.ODState.save();
      renderAndFocus(function () {
        renderMission2();
      }, ".feedback-box");
    });

    var nextBtn = document.getElementById("btn-m2-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (idx < m2.casos.length - 1) {
          s2.caseIndex = idx + 1;
          window.ODState.save();
          renderMission2();
          focusAfterRender("#stage-heading");
        } else {
          window.ODApp.navigate("missions");
        }
      });
    }
  }

  /* =========================================================
     MISSÃO 3 – DECISÃO SUSTENTÁVEL
     ========================================================= */
  function renderMission3() {
    var m3 = window.DOSSIE_DATA.missao3;
    var s3 = window.ODState.get().mission3;
    var container = document.getElementById("mission-stage-container");
    var idx = s3.caseIndex;
    var caso = m3.casos[idx];
    var ans = s3.answers[caso.id];

    renderPills(
      m3.casos.map(function (c, i) { return "Situação " + (i + 1) + " de " + m3.casos.length; }),
      idx,
      {
        0: s3.answers.dec1.validated,
        1: s3.answers.dec2.validated,
        2: s3.answers.dec3.validated
      },
      function (targetIdx) {
        s3.caseIndex = targetIdx;
        window.ODState.save();
        renderMission3();
        focusAfterRender("#stage-heading");
      }
    );

    var optsHtml = caso.opcoes
      .map(function (op, i) {
        var sel = ans.choice === op.id;
        return (
          '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m3-opt="' + esc(op.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + String.fromCharCode(65 + i) + "</span>" +
          "<span>" + esc(op.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var justHtml = caso.justificativas
      .map(function (j, i) {
        var sel = ans.just === j.id;
        return (
          '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m3-just="' + esc(j.id) + '">' +
          '<span class="choice-marker" aria-hidden="true">' + (i + 1) + "</span>" +
          "<span>" + esc(j.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (ans.feedbackShown) {
      if (ans.validated) {
        var okOp = caso.opcoes.find(function (o) { return o.correta; });
        var isLast = idx === m3.casos.length - 1;
        feedbackHtml =
          '<div class="feedback-box is-success" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">✓ </span>Decisão sustentável aprovada!</h3>' +
          "<p>" + esc(okOp.consequencia) + "</p>" +
          "<p><strong>Consequências ambientais e sociais:</strong> " + esc(caso.explicacaoCompleta) + "</p>" +
          '<div class="screen-footer-actions" style="margin-top:0.4rem;">' +
          '<button type="button" class="btn btn-success btn-lg" id="btn-m3-next">' +
          (isLast ? 'Concluir Missão 3 e liberar Missão 4 <span aria-hidden="true">→</span>' : 'Continuar para próxima situação <span aria-hidden="true">→</span>') +
          "</button>" +
          "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="feedback-box is-review" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">⚠ </span>Pensem nas consequências dessa escolha</h3>' +
          "<p>" + esc(ans.feedbackMsg) + "</p>" +
          "</div>";
      }
    }

    container.innerHTML =
      '<div class="stage-card">' +
      renderStageTitleRow(caso.titulo, idx > 0 ? '<button type="button" class="btn btn-secondary btn-xs" id="btn-m3-prev"><span aria-hidden="true">← </span>Situação anterior</button>' : "") +
      '<div class="post-card is-official">' +
      '<span class="badge badge-verde">Tema: ' + esc(caso.tema) + "</span>" +
      '<p style="margin:0;">' + esc(caso.situacao) + "</p>" +
      "</div>" +
      renderConceptCallout(caso.conceitoCientifico) +
      '<div class="question-block"><h3 id="m3-q1-label">1. Qual decisão a equipe recomenda?</h3><div class="options-stack" id="m3-opt-group" role="radiogroup" aria-labelledby="m3-q1-label">' + optsHtml + "</div></div>" +
      '<div class="question-block"><h3 id="m3-q2-label">2. Qual justificativa socioambiental explica essa escolha?</h3><div class="options-stack" id="m3-just-group" role="radiogroup" aria-labelledby="m3-q2-label">' + justHtml + "</div></div>" +
      '<div class="field-group"><label for="m3-notes">Comentário da equipe sobre impactos em Pinheiro (MA) (opcional):</label>' +
      '<textarea id="m3-notes" class="team-notes-field" placeholder="Como essa atitude ajuda estudantes e o meio ambiente na nossa cidade?">' + esc(ans.notes || "") + "</textarea></div>" +
      renderHintsMarkup(caso.pistas, ans.hintsShown || 0) +
      '<div class="stage-actions">' +
      '<button type="button" class="btn btn-hint" id="btn-m3-hint">Solicitar pista (' + Math.min(ans.hintsShown || 0, caso.pistas.length) + "/" + caso.pistas.length + ")</button>" +
      '<button type="button" class="btn btn-primary btn-lg" id="btn-m3-confirm">Confirmar resposta</button>' +
      "</div>" +
      feedbackHtml +
      "</div>";

    bindStageListenButton();
    window.ODA11y.enableArrowNavigation(document.getElementById("m3-opt-group"), '[role="radio"]');
    window.ODA11y.enableArrowNavigation(document.getElementById("m3-just-group"), '[role="radio"]');

    var prevBtn = document.getElementById("btn-m3-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        s3.caseIndex = Math.max(0, idx - 1);
        window.ODState.save();
        renderMission3();
        focusAfterRender("#stage-heading");
      });
    }

    container.querySelectorAll("[data-m3-opt]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-m3-opt");
        ans.choice = val;
        ans.feedbackShown = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission3();
        }, '[data-m3-opt="' + val + '"]');
      });
    });

    container.querySelectorAll("[data-m3-just]").forEach(function (b) {
      b.addEventListener("click", function () {
        var val = b.getAttribute("data-m3-just");
        ans.just = val;
        ans.feedbackShown = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission3();
        }, '[data-m3-just="' + val + '"]');
      });
    });

    document.getElementById("m3-notes").addEventListener("input", function (ev) {
      ans.notes = ev.target.value;
      window.ODState.save();
    });

    document.getElementById("btn-m3-hint").addEventListener("click", function () {
      if ((ans.hintsShown || 0) < caso.pistas.length) {
        ans.hintsShown = (ans.hintsShown || 0) + 1;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission3();
        }, "#latest-hint-callout");
        window.ODA11y.announce(caso.pistas[ans.hintsShown - 1]);
      }
    });

    document.getElementById("btn-m3-confirm").addEventListener("click", function () {
      if (!ans.choice || !ans.just) {
        ans.feedbackShown = true;
        ans.validated = false;
        ans.feedbackMsg = "Selecionem uma alternativa e uma justificativa antes de confirmar.";
        window.ODState.save();
        renderAndFocus(function () {
          renderMission3();
        }, ".feedback-box");
        window.ODA11y.announceAlert(ans.feedbackMsg);
        return;
      }

      var op = caso.opcoes.find(function (o) { return o.id === ans.choice; });
      var j = caso.justificativas.find(function (item) { return item.id === ans.just; });
      ans.feedbackShown = true;
      if (op.correta && j.correta) {
        ans.validated = true;
        ans.feedbackMsg = "";
        if (idx === m3.casos.length - 1) {
          window.ODState.completeMission(3);
          window.ODApp.refreshHeaderProgress();
          window.ODA11y.announce("Missão 3 concluída! Missão 4 desbloqueada.");
        } else {
          window.ODA11y.announce("Decisão sustentável aprovada!");
        }
      } else {
        ans.validated = false;
        ans.feedbackMsg = !op.correta ? op.consequencia : "Boa decisão! Agora revisem a justificativa socioambiental correta.";
        window.ODA11y.announceAlert(ans.feedbackMsg);
      }
      window.ODState.save();
      renderAndFocus(function () {
        renderMission3();
      }, ".feedback-box");
    });

    var nextBtn = document.getElementById("btn-m3-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (idx < m3.casos.length - 1) {
          s3.caseIndex = idx + 1;
          window.ODState.save();
          renderMission3();
          focusAfterRender("#stage-heading");
        } else {
          window.ODApp.navigate("missions");
        }
      });
    }
  }

  /* =========================================================
     MISSÃO 4 – O FUTURO ESTÁ EM NOSSAS MÃOS (2 ETAPAS)
     ========================================================= */
  function buildCardPreviewMarkup(card) {
    return (
      '<div class="edu-card-preview" data-theme="' + esc(card.tema || "turquesa") + '">' +
      '<span class="edu-card-kicker">O mistério do lixo eletrônico · Cartão Educativo</span>' +
      "<h3>" + esc(card.tituloCampanha || "Título da campanha da equipe") + "</h3>" +
      '<div class="edu-card-block"><small>Mensagem principal</small><p>' +
      esc(card.mensagemPrincipal || "Escrevam aqui a mensagem principal para a escola...") +
      "</p></div>" +
      '<div class="edu-card-block"><small>Orientação ambiental</small><p>' +
      esc(card.orientacaoAmbiental || "Qual atitude prática os colegas devem tomar?") +
      "</p></div>" +
      '<div class="edu-card-block is-science"><small>Informação científica verificada</small><p>' +
      esc(card.informacaoCientifica || "Selecionem ou escrevam uma evidência comprovada nas missões.") +
      "</p></div>" +
      '<div class="edu-card-footer">O mistério do lixo eletrônico · Pinheiro (MA)</div>' +
      "</div>"
    );
  }

  function renderMission4() {
    var m4 = window.DOSSIE_DATA.missao4;
    var s4 = window.ODState.get().mission4;
    if (!s4.shareChallenge) {
      s4.shareChallenge = {
        q1: null,
        q2: null,
        q3: null,
        q4Decisao: null,
        q4Porque: "",
        q5Reescrita: "",
        hintsShown: 0,
        validated: false
      };
    }
    var container = document.getElementById("mission-stage-container");

    renderPills(
      ["Etapa 4.1: Compartilhar ou não?", "Etapa 4.2: Cartão Educativo"],
      (s4.stage || 1) - 1,
      { 0: Boolean(s4.shareChallenge && s4.shareChallenge.validated), 1: Boolean(s4.validated) },
      function (targetIdx) {
        s4.stage = targetIdx + 1;
        window.ODState.save();
        renderMission4();
        focusAfterRender("#stage-heading");
      }
    );

    if ((s4.stage || 1) === 1) {
      renderMission4Stage1(m4, s4, container);
    } else {
      renderMission4Stage2(m4, s4, container);
    }
  }

  function renderMission4Stage1(m4, s4, container) {
    var st = m4.etapa1;
    var sc = s4.shareChallenge;
    var pub = st.publicacao;

    function renderRadioGroup(qKey, qObj) {
      var labelId = "m4-" + qKey + "-label";
      var opts = qObj.opcoes
        .map(function (op, idx) {
          var sel = sc[qKey] === op.id;
          return (
            '<button type="button" role="radio" aria-checked="' + String(sel) + '" class="choice-btn' + (sel ? " is-selected" : "") + '" data-m4q="' + esc(qKey) + '" data-m4v="' + esc(op.id) + '">' +
            '<span class="choice-marker" aria-hidden="true">' + String.fromCharCode(65 + idx) + "</span>" +
            "<span>" + esc(op.texto) + "</span>" +
            "</button>"
          );
        })
        .join("");
      return '<div class="question-block"><h3 id="' + labelId + '">' + esc(qObj.enunciado) + '</h3><div class="options-stack m4-rg" role="radiogroup" aria-labelledby="' + labelId + '">' + opts + "</div></div>";
    }

    var feedbackHtml = "";
    if (sc.feedbackShown) {
      if (sc.validated) {
        feedbackHtml =
          '<div class="feedback-box is-success" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">✓ </span>Decisão de cidadania digital confirmada!</h3>' +
          "<p>" + esc(st.feedbackSucesso) + "</p>" +
          '<div class="screen-footer-actions" style="margin-top:0.4rem;">' +
          '<button type="button" class="btn btn-success btn-lg" id="btn-m4-next-2">Continuar para Etapa 4.2 – Cartão Educativo <span aria-hidden="true">→</span></button>' +
          "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="feedback-box is-review" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">⚠ </span>Revisem a análise de compartilhamento</h3>' +
          "<p>" + esc(sc.feedbackMsg) + "</p>" +
          "</div>";
      }
    }

    container.innerHTML =
      '<div class="stage-card">' +
      renderStageTitleRow(st.titulo, '<span class="badge badge-roxo">Comunicação e Cidadania Digital</span>') +
      renderConceptCallout(st.conceitoCientifico) +
      '<div class="post-card is-suspect">' +
      '<span class="badge badge-coral">Publicação recebida para análise</span>' +
      '<div class="meta-table">' +
      '<div class="meta-row"><span class="meta-key">Autor ou perfil:</span><span>' + esc(pub.perfil) + "</span></div>" +
      '<div class="meta-row"><span class="meta-key">Data:</span><span>' + esc(pub.data) + "</span></div>" +
      '<div class="meta-row"><span class="meta-key">Fonte citada:</span><span>' + esc(pub.fonte) + "</span></div>" +
      "</div>" +
      '<div class="quote-box">' + esc(pub.afirmacao) + "</div>" +
      "</div>" +
      renderRadioGroup("q1", st.perguntas.q1) +
      renderRadioGroup("q2", st.perguntas.q2) +
      renderRadioGroup("q3", st.perguntas.q3) +
      renderRadioGroup("q4Decisao", st.perguntas.q4) +
      '<div class="field-group">' +
      '<label for="m4s1-q4porque">Por quê? (Justifiquem a decisão de compartilhar ou não) *</label>' +
      '<textarea id="m4s1-q4porque" class="team-notes-field" maxlength="300" placeholder="Expliquem por que não devemos (ou deveríamos) repassar essa mensagem do jeito que ela está...">' + esc(sc.q4Porque || "") + "</textarea>" +
      "</div>" +
      '<div class="field-group">' +
      '<div class="stage-title-row">' +
      '<label for="m4s1-q5reescrita" style="font-weight:700;">5. Como ela poderia ser reescrita de maneira responsável? *</label>' +
      '<button type="button" class="btn btn-secondary btn-xs" id="btn-m4s1-sample">Ver modelo de apoio</button>' +
      "</div>" +
      '<textarea id="m4s1-q5reescrita" class="team-notes-field" maxlength="360" placeholder="Reescrevam a orientação com linguagem calma, precisa e baseada em evidências...">' + esc(sc.q5Reescrita || "") + "</textarea>" +
      "</div>" +
      renderHintsMarkup(st.pistas, sc.hintsShown || 0) +
      '<div class="stage-actions">' +
      '<button type="button" class="btn btn-hint" id="btn-m4s1-hint">Solicitar pista (' + Math.min(sc.hintsShown || 0, st.pistas.length) + "/" + st.pistas.length + ")</button>" +
      '<button type="button" class="btn btn-primary btn-lg" id="btn-m4s1-confirm">Confirmar resposta</button>' +
      "</div>" +
      feedbackHtml +
      "</div>";

    bindStageListenButton();
    container.querySelectorAll(".m4-rg").forEach(function (rg) {
      window.ODA11y.enableArrowNavigation(rg, '[role="radio"]');
    });

    container.querySelectorAll("[data-m4q]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var qk = btn.getAttribute("data-m4q");
        var qv = btn.getAttribute("data-m4v");
        sc[qk] = qv;
        sc.feedbackShown = false;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission4Stage1(m4, s4, container);
        }, '[data-m4q="' + qk + '"][data-m4v="' + qv + '"]');
      });
    });

    document.getElementById("m4s1-q4porque").addEventListener("input", function (ev) {
      sc.q4Porque = ev.target.value;
      window.ODState.save();
    });

    document.getElementById("m4s1-q5reescrita").addEventListener("input", function (ev) {
      sc.q5Reescrita = ev.target.value;
      window.ODState.save();
    });

    document.getElementById("btn-m4s1-sample").addEventListener("click", function () {
      sc.q5Reescrita = st.modeloReescrita;
      sc.feedbackShown = false;
      window.ODState.save();
      renderAndFocus(function () {
        renderMission4Stage1(m4, s4, container);
      }, "#m4s1-q5reescrita");
      window.ODA11y.announce("Modelo de reescrita responsável inserido no campo 5.");
    });

    document.getElementById("btn-m4s1-hint").addEventListener("click", function () {
      if ((sc.hintsShown || 0) < st.pistas.length) {
        sc.hintsShown = (sc.hintsShown || 0) + 1;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission4Stage1(m4, s4, container);
        }, "#latest-hint-callout");
        window.ODA11y.announce(st.pistas[sc.hintsShown - 1]);
      }
    });

    document.getElementById("btn-m4s1-confirm").addEventListener("click", function () {
      if (!sc.q1 || !sc.q2 || !sc.q3 || !sc.q4Decisao) {
        sc.feedbackShown = true;
        sc.validated = false;
        sc.feedbackMsg = "Respondam às perguntas 1, 2, 3 e 4 antes de confirmar.";
        window.ODState.save();
        renderAndFocus(function () {
          renderMission4Stage1(m4, s4, container);
        }, ".feedback-box");
        window.ODA11y.announceAlert(sc.feedbackMsg);
        return;
      }

      var ok1 = st.perguntas.q1.opcoes.find(function (o) { return o.id === sc.q1; }).correta;
      var ok2 = st.perguntas.q2.opcoes.find(function (o) { return o.id === sc.q2; }).correta;
      var ok3 = st.perguntas.q3.opcoes.find(function (o) { return o.id === sc.q3; }).correta;
      var ok4 = st.perguntas.q4.opcoes.find(function (o) { return o.id === sc.q4Decisao; }).correta;
      var okPorque = (sc.q4Porque || "").trim().length >= 8;
      var okReescrita = (sc.q5Reescrita || "").trim().length >= 20;

      sc.feedbackShown = true;
      if (ok1 && ok2 && ok3 && ok4 && okPorque && okReescrita) {
        sc.validated = true;
        sc.feedbackMsg = "";
        window.ODA11y.announce("Decisão de cidadania digital confirmada!");
      } else {
        sc.validated = false;
        var issues = [];
        if (!ok1) issues.push("Pergunta 1 (fonte verificável)");
        if (!ok2) issues.push("Pergunta 2 (contextualização)");
        if (!ok3) issues.push("Pergunta 3 (exagero/distorção)");
        if (!ok4) issues.push("Pergunta 4 (decisão de compartilhamento)");
        if (!okPorque) issues.push("justificativa 'Por quê?' da pergunta 4");
        if (!okReescrita) issues.push("reescrita responsável da pergunta 5 (mín. 20 caracteres)");
        sc.feedbackMsg = "Revisem os seguintes pontos: " + issues.join(", ") + ".";
        window.ODA11y.announceAlert(sc.feedbackMsg);
      }
      window.ODState.save();
      renderAndFocus(function () {
        renderMission4Stage1(m4, s4, container);
      }, ".feedback-box");
    });

    var next2 = document.getElementById("btn-m4-next-2");
    if (next2) {
      next2.addEventListener("click", function () {
        s4.stage = 2;
        window.ODState.save();
        renderMission4();
        focusAfterRender("#stage-heading");
        window.ODA11y.announce("Avançou para Etapa 4.2, produção do Cartão Educativo.");
      });
    }
  }

  function renderMission4Stage2(m4, s4, container) {
    var card = s4.card;
    var hasReescrita = Boolean(s4.shareChallenge && s4.shareChallenge.q5Reescrita && s4.shareChallenge.q5Reescrita.trim());

    var bankHtml = m4.bancoEvidenciasVerificadas
      .map(function (ev) {
        return (
          '<button type="button" class="evidence-pick-btn" data-pick-ev="' + esc(ev.id) + '">' +
          "<strong>+ Usar evidência: " + esc(ev.titulo) + "</strong>" +
          "<span>" + esc(ev.texto) + "</span>" +
          "</button>"
        );
      })
      .join("");

    var swatchesHtml = Object.keys(window.ODCardExporter.themes)
      .map(function (key) {
        var meta = window.ODCardExporter.themes[key];
        return (
          '<button type="button" role="radio" aria-checked="' + String(card.tema === key) + '" class="swatch-btn" data-theme-pick="' + esc(key) + '" aria-pressed="' + String(card.tema === key) + '">' +
          esc(meta.label) +
          "</button>"
        );
      })
      .join("");

    var feedbackHtml = "";
    if (s4.feedbackShown) {
      if (s4.validated) {
        feedbackHtml =
          '<div class="feedback-box is-success" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">✓ </span>Cartão Educativo validado e pronto para apresentação!</h3>' +
          "<p>A equipe reuniu os 4 elementos da campanha com base em informações científicas verificadas.</p>" +
          "<div><strong>Roteiro sugerido para apresentar à turma:</strong><ul>" +
          m4.roteiroApresentacao.map(function (r) { return "<li>" + esc(r) + "</li>"; }).join("") +
          "</ul></div>" +
          '<div class="screen-footer-actions" style="margin-top:0.4rem;">' +
          '<button type="button" class="btn btn-success btn-lg" id="btn-m4-go-conclusion">Ir para a Tela 5 – Conclusão <span aria-hidden="true">→</span></button>' +
          "</div>" +
          "</div>";
      } else {
        feedbackHtml =
          '<div class="feedback-box is-review" tabindex="-1" role="status">' +
          '<h3><span aria-hidden="true">⚠ </span>Completem os 4 blocos do Cartão Educativo</h3>' +
          "<p>" + esc(s4.feedbackMsg) + "</p>" +
          "</div>";
      }
    }

    container.innerHTML =
      '<div class="stage-card">' +
      renderStageTitleRow(
        "Etapa 4.2 – Produzir o Cartão Educativo da Escola",
        '<button type="button" class="btn btn-secondary btn-xs" id="btn-m4-back-1"><span aria-hidden="true">← </span>Rever Etapa 4.1</button>' +
        '<button type="button" class="btn btn-secondary btn-xs" id="btn-m4-sample">Preencher exemplo de apoio</button>'
      ) +
      "<p>Agora transformem a investigação e a reescrita responsável da Etapa 4.1 em um Cartão Educativo com base nas evidências verificadas.</p>" +
      '<div class="card-builder-grid">' +
      '<div class="form-stack">' +
      '<div class="field-group"><label for="m4-titulo">1. Título da campanha *</label>' +
      '<input id="m4-titulo" type="text" class="field-input" maxlength="90" placeholder="Ex.: Menos Desperdício, Mais Ciência!" value="' + esc(card.tituloCampanha) + '"></div>' +
      '<div class="field-group">' +
      '<div class="stage-title-row">' +
      '<label for="m4-mensagem" style="font-weight:700;">2. Mensagem principal *</label>' +
      (hasReescrita ? '<button type="button" class="btn btn-secondary btn-xs" id="btn-m4-use-rewrite">+ Usar reescrita da Etapa 4.1</button>' : "") +
      "</div>" +
      '<textarea id="m4-mensagem" class="field-textarea" maxlength="320" placeholder="Convide a escola para repensar o descarte e o consumo de tecnologia...">' + esc(card.mensagemPrincipal) + "</textarea></div>" +
      '<div class="field-group"><label for="m4-orientacao">3. Orientação ambiental *</label>' +
      '<textarea id="m4-orientacao" class="field-textarea" maxlength="260" placeholder="Indique onde separar pilhas, lâmpadas e eletrônicos ou como reparar/doar...">' + esc(card.orientacaoAmbiental) + "</textarea></div>" +
      '<div class="field-group"><label for="m4-cientifica">4. Informação científica verificada *</label>' +
      '<textarea id="m4-cientifica" class="field-textarea" maxlength="300" placeholder="Escreva ou clique abaixo em uma evidência verificada...">' + esc(card.informacaoCientifica) + "</textarea></div>" +
      '<div class="field-group"><label id="m4-bank-label">Banco de Evidências Verificadas (clique para inserir no campo 4):</label>' +
      '<div class="evidence-chips-bank" role="group" aria-labelledby="m4-bank-label">' + bankHtml + "</div></div>" +
      '<div class="field-group"><label id="m4-theme-label">Cor de destaque do cartão:</label><div class="theme-swatches" role="radiogroup" aria-labelledby="m4-theme-label">' + swatchesHtml + "</div></div>" +
      "</div>" +
      '<div>' +
      '<h3 style="margin-top:0;">Pré-visualização do Cartão</h3>' +
      '<div id="m4-live-preview" class="edu-card-preview-wrap" aria-live="polite">' + buildCardPreviewMarkup(card) + "</div>" +
      '<div class="card-export-actions">' +
      '<button type="button" class="btn btn-secondary" id="btn-m4-download-png">Baixar PNG</button>' +
      '<button type="button" class="btn btn-secondary" id="btn-m4-print">Imprimir / PDF</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      renderHintsMarkup(m4.pistas, s4.hintsShown || 0) +
      '<div class="stage-actions">' +
      '<button type="button" class="btn btn-hint" id="btn-m4-hint">Solicitar pista (' + Math.min(s4.hintsShown || 0, m4.pistas.length) + "/" + m4.pistas.length + ")</button>" +
      '<button type="button" class="btn btn-primary btn-lg" id="btn-m4-confirm">Confirmar resposta e concluir</button>' +
      "</div>" +
      feedbackHtml +
      "</div>";

    bindStageListenButton();
    window.ODA11y.enableArrowNavigation(container.querySelector(".theme-swatches"), '[role="radio"]');

    function syncPreview() {
      var preview = document.getElementById("m4-live-preview");
      if (preview) preview.innerHTML = buildCardPreviewMarkup(card);
      window.ODState.save();
    }

    document.getElementById("btn-m4-back-1").addEventListener("click", function () {
      s4.stage = 1;
      window.ODState.save();
      renderMission4();
      focusAfterRender("#stage-heading");
    });

    var useRewriteBtn = document.getElementById("btn-m4-use-rewrite");
    if (useRewriteBtn) {
      useRewriteBtn.addEventListener("click", function () {
        card.mensagemPrincipal = s4.shareChallenge.q5Reescrita.trim();
        var msgInput = document.getElementById("m4-mensagem");
        msgInput.value = card.mensagemPrincipal;
        syncPreview();
        msgInput.focus();
        window.ODA11y.announce("Texto da Etapa 4.1 inserido na mensagem principal.");
      });
    }

    document.getElementById("m4-titulo").addEventListener("input", function (e) {
      card.tituloCampanha = e.target.value;
      syncPreview();
    });
    document.getElementById("m4-mensagem").addEventListener("input", function (e) {
      card.mensagemPrincipal = e.target.value;
      syncPreview();
    });
    document.getElementById("m4-orientacao").addEventListener("input", function (e) {
      card.orientacaoAmbiental = e.target.value;
      syncPreview();
    });
    document.getElementById("m4-cientifica").addEventListener("input", function (e) {
      card.informacaoCientifica = e.target.value;
      syncPreview();
    });

    container.querySelectorAll("[data-pick-ev]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var evId = btn.getAttribute("data-pick-ev");
        var found = m4.bancoEvidenciasVerificadas.find(function (x) { return x.id === evId; });
        if (!found) return;
        card.informacaoCientifica = found.texto;
        var sciField = document.getElementById("m4-cientifica");
        sciField.value = found.texto;
        syncPreview();
        sciField.focus();
        window.ODA11y.announce("Evidência inserida no campo 4: " + found.titulo + ".");
      });
    });

    container.querySelectorAll("[data-theme-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tk = btn.getAttribute("data-theme-pick");
        card.tema = tk;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission4Stage2(m4, s4, container);
        }, '[data-theme-pick="' + tk + '"]');
      });
    });

    document.getElementById("btn-m4-sample").addEventListener("click", function () {
      var ex = m4.sugestoesExemplo;
      card.tituloCampanha = ex.tituloCampanha;
      card.mensagemPrincipal = ex.mensagemPrincipal;
      card.orientacaoAmbiental = ex.orientacaoAmbiental;
      card.informacaoCientifica = ex.informacaoCientifica;
      window.ODState.save();
      renderAndFocus(function () {
        renderMission4Stage2(m4, s4, container);
      }, "#m4-titulo");
      window.ODA11y.announce("Exemplo de apoio preenchido nos 4 campos do cartão.");
    });

    document.getElementById("btn-m4-download-png").addEventListener("click", function () {
      window.ODCardExporter.exportPng(card);
    });

    document.getElementById("btn-m4-print").addEventListener("click", function () {
      window.print();
    });

    document.getElementById("btn-m4-hint").addEventListener("click", function () {
      if ((s4.hintsShown || 0) < m4.pistas.length) {
        s4.hintsShown = (s4.hintsShown || 0) + 1;
        window.ODState.save();
        renderAndFocus(function () {
          renderMission4Stage2(m4, s4, container);
        }, "#latest-hint-callout");
        window.ODA11y.announce(m4.pistas[s4.hintsShown - 1]);
      }
    });

    document.getElementById("btn-m4-confirm").addEventListener("click", function () {
      var missingFields = [];
      if (card.tituloCampanha.trim().length < 4) missingFields.push("Título da campanha");
      if (card.mensagemPrincipal.trim().length < 10) missingFields.push("Mensagem principal");
      if (card.orientacaoAmbiental.trim().length < 10) missingFields.push("Orientação ambiental");
      if (card.informacaoCientifica.trim().length < 10) missingFields.push("Informação científica verificada");

      s4.feedbackShown = true;
      if (missingFields.length === 0) {
        s4.validated = true;
        s4.feedbackMsg = "";
        window.ODState.completeMission(4);
        window.ODApp.refreshHeaderProgress();
        window.ODA11y.announce("Cartão Educativo validado e Missão 4 concluída!");
      } else {
        s4.validated = false;
        s4.feedbackMsg = "Preencham com clareza os seguintes campos: " + missingFields.join(", ") + ".";
        window.ODA11y.announceAlert(s4.feedbackMsg);
      }
      window.ODState.save();
      renderAndFocus(function () {
        renderMission4Stage2(m4, s4, container);
      }, ".feedback-box");
    });

    var goConc = document.getElementById("btn-m4-go-conclusion");
    if (goConc) {
      goConc.addEventListener("click", function () {
        window.ODApp.navigate("conclusion");
      });
    }
  }

  window.ODMissions = {
    renderMission: renderMission,
    buildCardPreviewMarkup: buildCardPreviewMarkup
  };
})();
