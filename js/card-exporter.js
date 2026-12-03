(function () {
  "use strict";

  var THEMES = {
    turquesa: { accent: "#00D2C6", soft: "#0F2948", label: "Turquesa Tecnológico" },
    verde: { accent: "#22C55E", soft: "#0F2D3A", label: "Verde Sustentável" },
    roxo: { accent: "#9D6BFF", soft: "#1C214A", label: "Roxo Investigativo" },
    laranja: { accent: "#FF9F43", soft: "#232542", label: "Laranja Alerta" }
  };

  function wrapText(ctx, text, maxWidth) {
    var paragraphs = String(text || "").split(/\r?\n/);
    var lines = [];
    paragraphs.forEach(function (para) {
      var words = para.trim().split(/\s+/);
      if (!words[0]) {
        lines.push("");
        return;
      }
      var current = words[0];
      for (var i = 1; i < words.length; i++) {
        var testLine = current + " " + words[i];
        if (ctx.measureText(testLine).width <= maxWidth) {
          current = testLine;
        } else {
          lines.push(current);
          current = words[i];
        }
      }
      lines.push(current);
    });
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function exportCardPng(cardData) {
    var canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1350;
    var ctx = canvas.getContext("2d");
    var theme = THEMES[cardData.tema] || THEMES.turquesa;

    /* Fundo azul-marinho gradiente */
    var bgGrad = ctx.createLinearGradient(0, 0, 1080, 1350);
    bgGrad.addColorStop(0, "#0B162C");
    bgGrad.addColorStop(1, "#162B52");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1080, 1350);

    /* Moldura externa */
    drawRoundedRect(ctx, 48, 48, 984, 1254, 36);
    ctx.fillStyle = "#122240";
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();

    /* Selo superior */
    ctx.fillStyle = theme.accent;
    ctx.font = "bold 24px system-ui, -apple-system, sans-serif";
    ctx.fillText("O MISTÉRIO DO LIXO ELETRÔNICO · CAMPANHA ESCOLAR", 96, 122);

    /* Emblema vetorial decorativo no canto superior direito */
    ctx.save();
    ctx.beginPath();
    ctx.arc(935, 125, 42, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0, 210, 198, 0.14)";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = theme.accent;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(935, 96);
    ctx.bezierCurveTo(962, 100, 966, 132, 935, 152);
    ctx.bezierCurveTo(906, 136, 912, 104, 935, 96);
    ctx.fillStyle = "#22C55E";
    ctx.fill();
    ctx.restore();

    /* Título da campanha */
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "bold 46px system-ui, -apple-system, sans-serif";
    var titleLines = wrapText(ctx, cardData.tituloCampanha || "Campanha de Conscientização", 790);
    var y = 195;
    titleLines.slice(0, 3).forEach(function (line) {
      ctx.fillText(line, 96, y);
      y += 56;
    });

    y = Math.max(y + 18, 330);

    var blocks = [
      {
        label: "MENSAGEM PRINCIPAL",
        text: cardData.mensagemPrincipal || "",
        stripe: theme.accent
      },
      {
        label: "ORIENTAÇÃO AMBIENTAL",
        text: cardData.orientacaoAmbiental || "",
        stripe: "#22C55E"
      },
      {
        label: "INFORMAÇÃO CIENTÍFICA VERIFICADA",
        text: cardData.informacaoCientifica || "",
        stripe: "#9D6BFF"
      }
    ];

    blocks.forEach(function (block) {
      ctx.font = "28px system-ui, -apple-system, sans-serif";
      var lines = wrapText(ctx, block.text, 830);
      var boxHeight = Math.max(170, 92 + lines.length * 38);
      if (y + boxHeight > 1200) {
        boxHeight = 1200 - y;
      }

      drawRoundedRect(ctx, 88, y, 904, boxHeight, 22);
      ctx.fillStyle = "#0B162C";
      ctx.fill();

      drawRoundedRect(ctx, 88, y, 14, boxHeight, 7);
      ctx.fillStyle = block.stripe;
      ctx.fill();

      ctx.fillStyle = block.stripe;
      ctx.font = "bold 21px system-ui, -apple-system, sans-serif";
      ctx.fillText(block.label, 126, y + 48);

      ctx.fillStyle = "#E2E8F0";
      ctx.font = "27px system-ui, -apple-system, sans-serif";
      var lineY = y + 92;
      lines.forEach(function (line) {
        if (lineY < y + boxHeight - 20) {
          ctx.fillText(line, 126, lineY);
        }
        lineY += 38;
      });

      y += boxHeight + 28;
    });

    /* Rodapé */
    ctx.fillStyle = "#94A3B8";
    ctx.font = "22px system-ui, -apple-system, sans-serif";
    ctx.fillText("O mistério do lixo eletrônico · Pinheiro (MA)", 96, 1254);

    try {
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (!blob) return;
          var url = URL.createObjectURL(blob);
          triggerDownload(url);
          window.setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
        }, "image/png");
      } else {
        triggerDownload(canvas.toDataURL("image/png"));
      }
      return true;
    } catch (err) {
      return false;
    }
  }

  function triggerDownload(url) {
    var a = document.createElement("a");
    a.href = url;
    a.download = "cartao-misterio-lixo-eletronico.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  window.ODCardExporter = {
    exportPng: exportCardPng,
    themes: THEMES
  };
})();
