# Relatório de Testes — Operação Desconecta: O Mistério do Lixo Eletrônico

Este relatório registra exclusivamente os testes executados e os resultados diretamente observados após o desenvolvimento do projeto.

---

## 1. Validação Estática e Integridade Offline (`scripts/validar_projeto.py`)
- **Comando executado:** `python scripts/validar_projeto.py`
- **Resultado:** `VALIDACAO_OK | manifest_icons=3 | sw_precache=28 | external_urls=0`
- **Verificações confirmadas:**
  - Todos os 3 ícones declarados em `manifest.webmanifest` (`icon-192.png`, `icon-512.png`, `icon.svg`) existem em disco.
  - Todas as 28 entradas de `PRECACHE_URLS` em `sw.js` correspondem a arquivos reais no projeto.
  - Todas as imagens referenciadas em `index.html` e `js/data/dossie.js` existem em `assets/`.
  - **0 URLs externas** (`http://` ou `https://`) encontradas em arquivos `.html`, `.css`, `.js` ou `.webmanifest` (sem dependências externas, sem rastreadores e sem coleta de dados).
- **Empacotamento offline (`scripts/empacotar_offline.py`):** pacote `dist/operacao-desconecta-offline.zip` gerado com sucesso.

---

## 2. Testes Interativos em Computador (`1280×800`) via `http://127.0.0.1:8080/index.html`
- **Tela 1 – Abertura:** Carregada com HTTP 200, título, frase `"Uma investigação. Quatro missões. Uma decisão para o futuro."`, ilustração `hero-investigacao.jpg` visível (`484.6 x 272.6 px`), botão `"INICIAR INVESTIGAÇÃO"`, 0 requisições com falha e 0 erros no console.
- **Tela 2 – Como jogar:** Demonstração interativa validada nos 3 comandos:
  - Seleção de carta (`"Mouse USB com defeito"`) → categoria (`"Eletroeletrônicos e acessórios"`).
  - Seleção de resposta (`"Enviar para logística reversa"`).
  - Consulta de pista (`"Solicitar pista de exemplo"`).
- **Tela 3 – Central de missões:** Desbloqueio sequencial confirmado (`0 de 4 missões` inicialmente; Missão 1 disponível e Missões 2, 3 e 4 bloqueadas com `disabled`).
- **Missão 1 – O descarte misterioso:**
  - *Etapa 1.1:* Erro proposital e clique em `"Solicitar pista"` exibiram aviso de revisão (`"⚠ Revisar categoria"`), pista progressiva e permissão de nova tentativa sem eliminação. Todas as 9 imagens das cartas renderizaram visíveis (`158.4 x 158.4 px`). Classificação correta das 9 cartas nas 4 categorias desbloqueou a Etapa 1.2.
  - *Etapa 1.2:* Escolha de reparo/reutilização/doação do notebook em Pinheiro (MA) + justificativa validadas.
  - *Etapa 1.3:* Comparação entre `@DicasRapidas_Casa` e Lei nº 12.305/2010 com 2 perguntas respondidas corretamente concluiu a Missão 1 (`1 de 4 missões`) e desbloqueou a Missão 2.
- **Missão 2 – Verdade ou desinformação?:** Todos os 3 casos resolvidos com classificação e seleção dos 2 critérios de justificativa corretos (`Contradiz evidências científicas`, `Sem comprovação suficiente` e `Informação confiável`), concluindo a Missão 2 (`2 de 4 missões`) e desbloqueando a Missão 3.
- **Missão 3 – Decisão sustentável:** Todos os 3 casos resolvidos com alternativa e justificativa socioambiental corretas, exibindo feedback com consequências ambientais e sociais e desbloqueando a Missão 4 (`3 de 4 missões`).
- **Missão 4 – O futuro está em nossas mãos:** Inserção pelo Banco de Evidências Verificadas, preenchimento dos 4 campos do Cartão Educativo, pré-visualização em tempo real, download de `cartao-operacao-desconecta.png` (`335.5 kB`) sem erros e conclusão (`4 de 4 missões`).
- **Tela 5 – Conclusão e Reinício:** Exibição das 4 missões concluídas e do cartão produzido; acionamento de `"Reiniciar partida e limpar dados temporários"` com confirmação no modal retornou à Tela 1 com `"0 de 4 missões"`, mantido após recarregamento da página (`page.reload()`).

---

## 3. Testes em Celular (`390×844`) e Acessibilidade (DUA)
- **Responsividade mobile (`390×844`):** `html` e `body` mediram `375.2 px` de largura (`<= 390 px`) na Tela 1, Tela 3 e Missão 1, sem rolagem horizontal indevida da página.
- **Controles DUA:** Ativação de `"Alto contraste"` (`data-contrast="high"`) e ampliação de fonte (`"A+"` → `"Grande"`, `data-font-scale="lg"`) confirmadas no menu `"Acessibilidade"`.

---

## 4. Testes Offline e PWA (Modo Local `file://` e Service Worker)
- **Abertura direta sem servidor (`file:///.../index.html` no Microsoft Edge headless):**
  - `FILE_MODE_OK: True` — Página carregada integralmente sem servidor web, exibindo o selo `"Modo Local Offline"` e permitindo uso completo offline em pasta local ou pendrive.
- **Service Worker (`sw.js`) e modo offline pós-cache via HTTP:**
  - `manifest.webmanifest` e `sw.js` servidos com HTTP 200.
  - Em execução headless do Microsoft Edge (`--headless=new`) e no ambiente sandbox de `webview_browser`, o download inicial da página requisitou `sw.js` (HTTP 200), porém o processo headless não concluiu o pré-cache em segundo plano de `PRECACHE_URLS` dentro da janela de teste (`OFFLINE_ROOT_ROUTE_OK: False`, enquanto `/index.html` reabriu a partir do cache HTTP local).
  - **Recomendação de conferência final no dispositivo escolar antes da aula (1 minuto):** ao rodar `scripts/iniciar_servidor_local.bat` e abrir `http://localhost:8080` no Chrome/Edge normal, aguarde o selo superior mudar para **"Offline pronto (PWA)"** (ou confirme em *DevTools → Application → Service Workers → Offline* e recarregue a página).

---

## 5. Revalidação Após Revisão Pedagógica e Rigor Científico
- **Busca por termos removidos (`Select-String`):** **0 ocorrências** de `"metais pesados"` e `"séculos para se fragmentar"` em `index.html`, `js/*.js`, `js/data/dossie.js`, `docs/DOSSIE_FISICO_EQUIVALENTE.md` e `docs/MANUAL_DO_PROFESSOR.md`.
- **Validação estática (`scripts/validar_projeto.py`):** `VALIDACAO_OK | manifest_icons=3 | sw_precache=28 | external_urls=0`.
- **Teste completo em navegador (`http://127.0.0.1:8080/index.html`, 1280×800, 0 erros de console):**
  - **Missão 1:** Painel `"Conceitos científicos de apoio"` com os 4 blocos (*Composição dos REEE*, *Eletroquímica e baterias*, *Substâncias perigosas e toxicidade*, *Contaminação ambiental*), diferenciação entre pilhas alcalinas e baterias de íons de lítio (Etapa 1.2) e análise de composição/condições de contaminação (Etapa 1.3, sem repetir checagem de autoria/data da Missão 2).
  - **Missão 2:** Caso 1 atualizado com composição realista e risco condicionado a quebra e exposição ambiental; todos os 3 casos validados.
  - **Missão 3:** Destaques *"Conceito em foco: Ciclo de vida dos produtos"* (Caso 1), *"Economia circular"* (Caso 2) e *"Substâncias perigosas e toxicidade diferenciada"* (Caso 3) validados até conclusão.
  - **Missão 4 e Tela 5:** Banco de evidências atualizado, preenchimento dos 4 campos e conclusão completa (`4 de 4 missões`).

---

## 6. Revalidação da Distribuição dos Conceitos e da Missão 4 (Cidadania Digital)
- **Busca por termos removidos (`Select-String`):** **0 ocorrências** de `"metais pesados"` e `"séculos para se fragmentar"` confirmadas.
- **Validação estática (`scripts/validar_projeto.py`):** `VALIDACAO_OK | manifest_icons=3 | sw_precache=28 | external_urls=0`.
- **Teste completo no navegador (`http://127.0.0.1:8080/index.html`, 1280×800, 0 erros de console):**
  - **Missão 1 (conceitos distribuídos):** bloco `"Conceito em foco"` validado individualmente nas Etapas 1.1 (*Composição dos REEE e substâncias específicas*), 1.2 (*Eletroquímica e diferentes tecnologias de baterias*) e 1.3 (*Contaminação ambiental e condições de exposição*), sem agrupamento fechado (`<details>` removido).
  - **Missão 4 – Etapa 4.1 (*"Essa informação merece ser compartilhada?"*):** validada exibição do conceito de comunicação científica e da publicação `@AlertaEcoUrgente`, solicitação de pista (`1/2`), validação de revisão ao faltar justificativa/reescrita, preenchimento das 5 questões (Q1–Q4 + "Por quê?" + reescrita responsável Q5) e avanço para a Etapa 4.2.
  - **Missão 4 – Etapa 4.2 (*Cartão Educativo*) e Tela 5:** validado uso do botão `"+ Usar reescrita da Etapa 4.1"` no campo 2, inserção de evidência científica no campo 4, pré-visualização em tempo real, conclusão (`4 de 4 missões`) e carregamento da Tela 5 com 0 erros de console.

---

## 7. Validação de Acessibilidade Avançada, Pausa/Retomada e Nome Padronizado
- **Padronização do título ("O mistério do lixo eletrônico"):** Confirmada remoção integral de `"Operação Desconecta"` na Tela 1, cabeçalho, `<title>`, `manifest.webmanifest`, `icon.svg`, pré-visualização do cartão, PNG baixado (`cartao-misterio-lixo-eletronico.png`, `375.3 kB`) e Tela 5 (`hasOldNameOnTela5: false`).
- **Leitura em voz alta e leitores de tela:** Controles `"Ouvir tela"`, `"Ouvir missão"`, `"Ouvir etapa"`, `"Pausar áudio"`/`"Retomar áudio"`, controle de `"Velocidade da voz"` (`Lenta`/`Normal`/`Rápida`), regiões `#sr-announcer` / `#sr-alert`, `aria-valuetext`, `aria-current="step"`, `role="radiogroup"`, `role="radio"`, `role="checkbox"` e `aria-checked` validados com **0 erros de console**.
- **Teclado e preservação de foco:**
  - Navegação por setas (`ArrowRight` + `Space`) em `role="radiogroup"` / `role="radio"`.
  - Preservação de foco ao classificar cartas na Etapa 1.1 e foco direto em `#latest-hint-callout` ao clicar em `"Solicitar pista"`.
  - Focus trap dentro do modal de pausa e fechamento do menu `"Acessibilidade"` via `Escape` mesmo com foco no botão `#btn-a11y-menu`, devolvendo foco a ele.
- **Pausa e retomada sem perda de progresso (`page.reload()`):**
  - Pausa na Etapa 1.1 com 2 cartas classificadas (`Celular`, `Pilhas`) e 1 pista aberta → após `page.reload()` e `"Retomar investigação"`, preservou `"2 de 9 classificadas"`, ambas as cartas e a pista.
  - Pausa na Etapa 4.1 com 4 seleções e 2 textos digitados → após `page.reload()` e `"Retomar investigação"`, preservou todas as seleções e textos.
- **Celular (`390×844`) com Alto Contraste + fonte `Extra` (`xl`):**
  - `#a11y-panel` contido dentro da largura da tela (`x = 10.63`, `right = 364.58 <= 390`).
  - `.topbar` estático no celular (sem sobrepor controles abaixo ao rolar).
  - **0 rolagem horizontal** (`html`/`body` = `375.2px`, `body.x = 0` após rolagem lateral) na Tela 1, Tela 3, Missão 1 (Etapa 1.1 em 1 coluna) e Missão 4 (Etapa 4.2).
- **Modo local (`file://`) após versionamento `?v=5`:** Testado no Microsoft Edge headless (`FILE_V5_LOCAL_OFFLINE: True`).
