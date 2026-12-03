# Manual do Professor — O Mistério do Lixo Eletrônico

## 1. Apresentação Pedagógica e Alinhamento Curricular
- **Público-alvo:** Estudantes do **8º ano do Ensino Fundamental**.
- **Componentes integrados:** **Ciências** (impactos ambientais, materiais tóxicos, consumo consciente e gestão de resíduos) e **BNCC Computação – eixo Cultura Digital** (análise crítica de fontes digitais, checagem de fatos, segurança na doação de equipamentos e produção de comunicação educativa responsável).
- **Contexto:** Investigação em estilo *escape room* educativo ambientada em uma escola municipal de **Pinheiro (MA)**.
- **Duração sugerida:** 2 aulas de 50 minutos (ou 1 bloco de 90–100 minutos), incluindo o momento de apresentação dos cartões criados na Missão 4.

---

## 2. Dinâmica da Aula em Equipes
1. Organize a turma em **equipes de 3 a 5 estudantes**, com **1 dispositivo por equipe** (celular, tablet ou notebook) ou computador compartilhado.
2. **Sem eliminação e sem cronômetro:** O jogo não penaliza erros nem mede velocidade. Quando uma resposta precisa ser revista, a equipe recebe orientações e pode solicitar **pistas** para dialogar e tentar novamente.
3. As **4 missões são liberadas em sequência**, com progressão investigativa e científica:
   - **Missão 1 – O descarte misterioso** *(Reconhecimento e classificação)*: REEE, composição dos equipamentos (cobre, ouro, prata, plásticos, vidro e cerâmicas), eletroquímica de pilhas alcalinas vs. baterias de íons de lítio, lâmpadas fluorescentes (que podem conter mercúrio), condições de contaminação ambiental e logística reversa.
   - **Missão 2 – Verdade ou desinformação?** *(Investigação científica e midiática)*: Evidências, fontes, confiabilidade, dados e desinformação científica em 3 publicações digitais.
   - **Missão 3 – Decisão sustentável** *(Aplicação dos conhecimentos)*: Ciclo de vida dos produtos, obsolescência, economia circular (manutenção, reparo, reutilização e doação segura) e toxicidade diferenciada no descarte sem quebra.
   - **Missão 4 – O futuro está em nossas mãos** *(Produção e cidadania digital)*: Etapa 4.1 (*"Desafio: Essa informação merece ser compartilhada?"* com 5 decisões e reescrita responsável) + Etapa 4.2 (produção do **Cartão Educativo** com Título da campanha, Mensagem principal, Orientação ambiental e Informação científica verificada).
4. **Encerramento:** Reserve os últimos 15–20 minutos para que cada equipe apresente seu Cartão Educativo aos colegas usando o roteiro exibido na Missão 4 (também é possível baixar em PNG ou imprimir/salvar em PDF).

---

## 3. Como Usar Offline e Como Publicar um Endereço Web

### Opção A — Uso 100% Offline via Pendrive ou Pasta Local (sem internet e sem instalação)
1. Copie a pasta completa do jogo (ou extraia `dist/operacao-desconecta-offline.zip`) para os computadores da escola.
2. Dê um clique duplo no arquivo **`index.html`**.
3. O jogo abrirá normalmente no navegador (Chrome, Edge ou Firefox), sem depender de internet.

### Opção B — Rede Local da Escola com PWA Offline para Celulares e Tablets
1. Em um computador ligado ao Wi-Fi da escola (com Python instalado), abra a pasta `scripts` e dê um clique duplo em **`iniciar_servidor_local.bat`**.
2. A janela mostrará o endereço local (ex.: `http://192.168.x.x:8080`).
3. Abra esse endereço nos celulares ou tablets da sala enquanto o Wi-Fi estiver ativo.
4. Assim que o jogo abrir, o **Service Worker** armazena todas as páginas, scripts e ilustrações no aparelho (**"Offline pronto"**). Depois disso, os estudantes podem até desligar o Wi-Fi ou usar o atalho **"Adicionar à tela inicial"** (PWA).

### Opção C — Publicação Gratuita para Gerar um Endereço Permanente na Web (Entregável #2)
Para que qualquer pessoa acesse pelo link público (e ainda assim funcione offline após o primeiro acesso):
- **Netlify Drop (mais rápido, sem terminal):** Acesse `app.netlify.com/drop` e arraste a pasta raiz do projeto (contendo `index.html`, `sw.js`, `manifest.webmanifest`, `css/`, `js/`, `assets/`). Um endereço HTTPS será gerado na hora.
- **GitHub Pages:** Envie os arquivos para um repositório no GitHub e ative *Settings → Pages → Deploy from a branch (main / root)*. O jogo já usa caminhos relativos (`./`), funcionando em subpastas sem ajustes.

---

## 4. Acessibilidade (DUA), Pausa/Retomada e Privacidade
- **Leitura em voz alta e leitores de tela:** Os botões **"Ouvir tela"** (no topo), **"Ouvir missão"** e **"Ouvir etapa"** leem o conteúdo em `pt-BR` por frases sequenciais (offline), com opção de **Pausar/Retomar áudio** e **Velocidade da voz** (`Lenta`, `Normal`, `Rápida`) no menu **Acessibilidade**. Toda a interface conta com semântica ARIA (`radiogroup`, `radio`, `checkbox`, `aria-live`) para leitores de tela como NVDA, TalkBack e VoiceOver.
- **Navegação 100% por teclado:** Todos os controles, cartas, etapas e modais funcionam via `Tab`/`Shift+Tab`, `Setas` (entre cartas e alternativas), `Enter`/`Espaço` (seleção) e `Esc` (fechar painéis e modais com retorno do foco).
- **Controles visuais:** O menu **"Acessibilidade"** oferece 4 escalas de texto (`Compacto`, `Padrão`, `Grande`, `Extra`), **Alto contraste** e **Reduzir animações**.
- **Pausa e retomada sem perda de progresso:** O botão **"Pausar"** no cabeçalho salva imediatamente a missão, etapa, cartas e textos digitados neste dispositivo. Ao reabrir o jogo ou clicar em **"RETOMAR INVESTIGAÇÃO"**, a equipe volta exatamente de onde parou.
- **Sem mouse ou arrastar:** Na Missão 1, os estudantes clicam/tocam ou usam teclado na carta e depois na categoria.
- **Privacidade absoluta:** Não pede nome, e-mail, senha, localização nem usa cookies ou rastreadores.

---

## 5. Reiniciando o Jogo Entre Turmas
Ao final da aula (ou na Tela 5 – Conclusão), clique em **"Reiniciar"** (no topo) ou **"Reiniciar partida e limpar dados temporários"** e confirme. Todo o progresso local (`localStorage`) será apagado, deixando o dispositivo pronto para a próxima turma.

Consulte também o arquivo [`DOSSIE_FISICO_EQUIVALENTE.md`](./DOSSIE_FISICO_EQUIVALENTE.md) para o gabarito completo e versão imprimível.
