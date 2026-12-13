# Revisão da apresentação E2W — presença

## Entrega

Rodada de 13/12/2026 no site institucional `e2w-solutions`. A base publicada já continha boa parte das interações solicitadas. Foram preservadas e completadas sem alterar o CRM ou publicar conversas e backups.

| Arquivo                                                        | Mudança                                                                                                                                                                              |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `index.html`                                                   | Linguagem institucional, nome demonstrativo sem heading, progresso do diagnóstico, seis nichos incluindo salão, contato contextual, escopo explícito e espaço de projeto real oculto |
| `assets/css/`                                                  | Textos a partir de 12px, contraste, abertura sem deslocamento, luz controlada no topo, brilho discreto no botão, contato fixo móvel e estados sem módulos                            |
| `assets/js/modules/hero-motion.js`                             | Entrada curta, profundidade até 8px com ponteiro fino e pausa do fundo por controle, visibilidade e preferência reduzida                                                             |
| `diagnostic.js`, `guide.js`, `map.js`, `config.js`, `tabs.js`  | Progresso e resultados qualitativos, resumo completo, WhatsApp por objetivo, salão, configuração de prova real e controles visíveis apenas quando prontos                            |
| `assets/fonts/`, `assets/images/`                              | WOFF2 latino local, logos WebP responsivos e ícone Apple; originais e licenças preservados                                                                                           |
| `404.html`, `privacidade.html`                                 | Página de recuperação com recursos funcionando em caminhos aninhados e identidade consistente                                                                                        |
| `scripts/`                                                     | Servidor compatível com worktrees ocultos, 404 real, otimização reproduzível opcional, hashes formatados antes do cálculo e validações ampliadas                                     |
| `tests/site.spec.mjs`, `playwright.config.mjs`, `package.json` | Testes de navegador reproduzíveis; ferramentas apenas de desenvolvimento                                                                                                             |

## Verificação

11 testes Playwright aprovados: larguras de 360, 768 e 1280px; troca de nicho e fases do mapa; abas e formato do site; comparador; progresso e invalidação do diagnóstico; guia e serviço selecionado; validação, prévia e URL do formulário; teclado, FAQ e menu; pausa e saída da tela; movimento reduzido; falha da entrada JavaScript; privacidade e 404 aninhado.

JavaScript foi **realmente desativado** em contextos separados de navegador a 360 e 1280px. Os quatro serviços ficam visíveis, o FAQ nativo abre e o WhatsApp direto continua disponível. Nenhuma mensagem foi enviada: a abertura do formulário foi interceptada no teste e a URL preparada foi validada.

`format`, `version:assets`, `format`, `check`, `format:check`, `test`, `build` e `git diff --check` aprovados. O verificador confere nomes proibidos nas fontes públicas, sintaxe/imports, recursos/srcset/fontes, IDs/âncoras, serviços, OG 1200×630, JSON-LD, conteúdo exato do FAQ, arquivos de descoberta e hashes de cache. A publicação usa uma lista explícita de arquivos públicos em `dist/`.

## Desempenho medido

Lighthouse 13.8.0, Chrome de teste, perfil mobile em localhost. Antes: desempenho 98, acessibilidade 100, boas práticas 100, SEO 100; CLS 0,000288. Após os ajustes finais: **100 / 100 / 100 / 100**, **CLS 0**, LCP aproximadamente **1,35s**. São medições de laboratório desta execução, não garantias em todo aparelho ou conexão. A auditoria ainda recomenda cache, minificação e redução de bloqueio de renderização; as metas solicitadas foram atingidas sem dependências de produção.

A fonte de uso caiu de 240.164 para 82.320 bytes. Logo anteriormente exibido em PNG: 39.613 bytes; versões WebP: 10.560 bytes (260px) e 26.026 bytes (520px). O PNG original de 536.102 bytes permanece como fonte, sem ser solicitado pela página.

## Movimento e revisão visual

Capturas e inspeção em 360/768/1280px. A transição busca → perfil teve revisão independente com disposição **ship**, limitada à região do mapa em 1000×760: pino preserva o contexto, rota e reenquadramento em 700ms, painel em 340ms. Os apontamentos automáticos de salto inicial foram avaliados como aparição intencional de conteúdo antes oculto, sem falha visível de continuidade nas amostras.

A captura da ferramenta em movimento reduzido falhou repetidamente na espera por repouso. A alternativa foi uma sequência de capturas Playwright com a preferência nativa ativada, mesma URL, ação e região: troca direta de estado e zero animações em execução. Essa alternativa e a revisão de quadros não medem compositor, cadência de frames nem desempenho em aparelhos físicos. Pausa, repetição e saída da tela têm cobertura funcional de navegador.

A análise visual automática foi executada uma vez. O contraste do texto do exemplo foi corrigido. Papel/champanhe seguem o pedido explícito; o perfil dentro do mapa é conteúdo demonstrativo, não decoração de cartões. Os avisos de espaçamento foram confrontados com o layout renderizado; escalas de tamanho/cor do sistema legado não motivaram uma migração de identidade nesta rodada.

## Decisões e informações pendentes

A regra de animar somente transform/opacity prevalece sobre o pedido conflitante de animar altura do FAQ: a abertura continua nativa e usa opacidade, sem animação de altura. A linha do processo usa escala e o comparador máscaras transformadas. O único loop decorativo fica no fundo do topo, com pausa; não há loop JavaScript ocioso.

`assets/js/modules/config.js` concentra investimento, e-mail, Instagram e `realProject`. Permanecem vazios/ocultos até confirmação e autorização do material real. Não foram inventados preços, resultados, avaliações, equipe fotografada ou clientes. Domínio próprio fica fora desta entrega gratuita; o endereço continua `https://e2w-solutions.netlify.app/`.

## Como reproduzir

```sh
npm ci
npx playwright install chromium
node scripts/serve.mjs
# em outro terminal
npm run check
npm run format:check
npm test
npm run build
```

Para regenerar somente os derivados de imagem/fonte, instale Pillow e fonttools[woff] em ambiente Python de desenvolvimento e execute `python scripts/optimize-assets.py`. Isso não é necessário para publicar; os derivados já estão versionados.

## Publicação

Código preparado na branch `site-presenca`, incorporando a versão de produção e a alteração existente de `main`. Hospedagem Netlify existente, branch de produção `redesign-interativo`, comando `node scripts/prepare-netlify.mjs`, diretório público `dist`. O envio e a conferência de produção são registrados na entrega desta rodada.

## Manutenção da configuração Impeccable

O contexto do produto foi migrado ao schema atual, usando somente fatos já confirmados. O registro visual foi revisto contra CSS e módulos: peso do hero, entrada única do WhatsApp, rota de 700ms, limites do ponteiro e fundo com pausa. O mapa `DESIGN.md` aponta para o registro completo em `.impeccable/design-full.md`; snippets e narrativa ficam sincronizados no sidecar.

A revisão automática está configurada sem ignorar regras. O instalador oficial da versão 4.13.8 registrou os hooks no Codex local, fora dos arquivos enviados ao GitHub/Netlify. Sua execução automática depende de aprovação/recarregamento do aviso `/hooks` pelo usuário; não foi alegado disparo automático nesta sessão. Os testes de navegador continuam reproduzíveis e não dependem desses hooks.

Nenhum HTML, CSS, JavaScript ou arquivo público do site foi alterado nesta manutenção. A publicação usa novamente o mesmo pacote estático; a validação local cobre regressões e o diagnóstico final é conferido separadamente. O CRM e os dados privados não foram acessados.
