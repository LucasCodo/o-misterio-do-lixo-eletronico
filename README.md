# O mistério do lixo eletrônico

Jogo educativo digital, responsivo, acessível (DUA) e offline-first (PWA) para estudantes do **8º ano do Ensino Fundamental**, integrando **Ciências** e **BNCC Computação (Cultura Digital)**.

## Como executar rapidamente

- **Diretamente da pasta (offline, sem servidor):** abra [`index.html`](index.html) no navegador.
- **Como PWA instalável e offline em celulares/tablets (rede local):** execute [`scripts/iniciar_servidor_local.bat`](scripts/iniciar_servidor_local.bat) no Windows e acesse `http://localhost:8080` (ou o IP local exibido para os celulares na mesma rede).
- **Gerar pacote ZIP para pendrive:** execute `python scripts/empacotar_offline.py` para gerar `dist/operacao-desconecta-offline.zip`.

## Estrutura dos Entregáveis

1. **Jogo web finalizado e responsivo:** [`index.html`](index.html), [`css/styles.css`](css/styles.css), [`js/`](js/)
2. **Endereço de acesso ao jogo:** pronto para publicação estática via GitHub Pages ou Netlify Drop (caminhos relativos `./` configurados) + servidor local em [`scripts/iniciar_servidor_local.bat`](scripts/iniciar_servidor_local.bat)
3. **Arquivos-fonte do projeto:** código completo sem dependências externas
4. **Pacote/configuração offline:** [`manifest.webmanifest`](manifest.webmanifest), [`sw.js`](sw.js), [`scripts/empacotar_offline.py`](scripts/empacotar_offline.py) e `dist/operacao-desconecta-offline.zip`
5. **Imagens e recursos utilizados:** [`assets/images/`](assets/images/) e [`assets/icons/`](assets/icons/)
6. **Manual do professor:** [`docs/MANUAL_DO_PROFESSOR.md`](docs/MANUAL_DO_PROFESSOR.md) e equivalente físico em [`docs/DOSSIE_FISICO_EQUIVALENTE.md`](docs/DOSSIE_FISICO_EQUIVALENTE.md)
7. **Testes em celular e computador:** registrados em [`docs/RELATORIO_DE_TESTES.md`](docs/RELATORIO_DE_TESTES.md)
8. **Teste offline pós-cache (Service Worker):** registrado em [`docs/RELATORIO_DE_TESTES.md`](docs/RELATORIO_DE_TESTES.md)
