# E2W Solutions

**[Visitar o site](https://e2w-solutions.netlify.app/)**

## Desenvolvimento

HTML, CSS e JavaScript nativos. Sem framework, rastreamento, CDN ou dependências de produção. DM Sans é local e sua licença está em `assets/fonts/OFL.txt`. Prettier é uma ferramenta de desenvolvimento.

```sh
npm ci
node scripts/serve.mjs
```

Abra `http://127.0.0.1:8772`. Use um servidor estático: módulos JavaScript não funcionam por `file://`. O conteúdo e o contato direto permanecem disponíveis sem JavaScript.

## Estrutura

| Arquivo                           | Responsabilidade                                                      |
| --------------------------------- | --------------------------------------------------------------------- |
| `index.html`                      | Conteúdo completo, exemplos, formulário e dados estruturados          |
| `privacidade.html`                | Fluxo de dados no navegador, WhatsApp e hospedagem                    |
| `assets/css/styles.css`           | Base existente, seções comentadas e mapa                              |
| `assets/css/enhancements.css`     | Melhoria progressiva, novos componentes, movimento e responsividade   |
| `assets/js/main.js`               | Entrada gerada pelo versionador; inicialização independente           |
| `assets/js/modules/config.js`     | Contatos alternativos e campo de investimento                         |
| `assets/js/modules/navigation.js` | Menu e ano do rodapé                                                  |
| `assets/js/modules/map.js`        | Exemplos por segmento, jornada e reprodução finita                    |
| `assets/js/modules/tabs.js`       | Serviços, cuidados do perfil e demonstração responsiva                |
| `assets/js/modules/reveal.js`     | Revelações, seção ativa, processo e progresso de leitura              |
| `assets/js/modules/guide.js`      | Orientação por objetivo, conectada ao contato                         |
| `assets/js/modules/diagnostic.js` | Seis perguntas e resumo contextual para WhatsApp                      |
| `assets/js/modules/comparator.js` | Comparação ilustrativa com slider nativo                              |
| `assets/js/modules/faq.js`        | Busca sem acentos e abertura suave                                    |
| `assets/js/modules/contact.js`    | Validação, contador, prévia e link de conversa                        |
| `assets/js/modules/motion.js`     | Animação compartilhada com cancelamento e movimento reduzido          |
| `scripts/check-site.mjs`          | Sintaxe, conteúdo institucional, arquivos, IDs, âncoras, JSON-LD e OG |
| `scripts/version-assets.mjs`      | Hashes dos módulos, dependências e estilos nas duas páginas           |

## Editar informações comerciais

Em `assets/js/modules/config.js`, preencha `investment`, `contact.email` e `contact.instagram` apenas quando confirmados. Valores vazios mantêm os espaços ocultos. O telefone comercial já está configurado. Os links diretos no HTML são alternativas independentes do JavaScript; ao mudar o telefone, atualize também esses links e o JSON-LD.

Não há preços, depoimentos, clientes, avaliações ou posições inventadas. Os exemplos são demonstrativos. O Perfil da Empresa é gratuito; o serviço contratado remunera o trabalho da E2W. Empresas exclusivamente on-line não são elegíveis para esse perfil.

## Verificar e versionar

```sh
npm run format
npm run version:assets
npm run format
npm run check
npm run format:check
git diff --check
```

O versionador atualiza a entrada `main.js`; edite os módulos, não o manifesto gerado. O verificador examina apenas as fontes públicas e a documentação deste site. Históricos privados e o CRM são projetos separados, ignorados pelo Git e pela auditoria de conteúdo institucional.

Confira 360, 768 e 1280px, teclado, movimento reduzido e JavaScript desativado. Veja o escopo e os resultados da revisão em `RELATORIO.md`.

## Publicação e privacidade

A hospedagem pública usa o Netlify no plano Free, com domínio `e2w-solutions.netlify.app`. A branch de produção é `redesign-interativo`. Cada envio para essa branch inicia uma publicação automática. O GitHub mantém o código e o portfólio.

`netlify.toml` define o comando `node scripts/prepare-netlify.mjs` e a pasta pública `dist`. Esse script copia somente HTML, estilos, scripts do navegador, fonte e imagens; históricos privados, CRM e documentos de desenvolvimento ficam fora da hospedagem. Para gerar a pasta localmente, execute `npm run build`. O site continua sem exigir build para desenvolvimento em servidor estático.

O formulário e o diagnóstico não armazenam dados nem enviam mensagens. O visitante abre o WhatsApp com o texto preparado e confirma o envio por lá. Ao abrir o link, o WhatsApp já recebe os parâmetros da URL. A página de privacidade descreve esse fluxo e o papel da hospedagem.

## Identidade e autoria

Papel claro, grafite e champanhe. Logo fornecida pelo responsável pela E2W. O ícone do WhatsApp deriva do Simple Icons. O mapa é um esquema local sem APIs, geolocalização ou dados reais; não existe vínculo com o Google. A marca não recebe autorização de reutilização por estar neste repositório.

## Complementos desta rodada

- `404.html`: recuperação de caminhos inexistentes, inclusive aninhados.
- `assets/js/modules/hero-motion.js`: movimento do fundo com pausa e entrada breve.
- `scripts/optimize-assets.py`: regeneração opcional de WOFF2 e logos WebP; requer Pillow e fonttools[woff] apenas no ambiente de desenvolvimento.
- `tests/site.spec.mjs`: executar `npx playwright install chromium` uma vez e `npm test` para verificar desktop, celular, teclado, ausência de JavaScript e movimento reduzido.
- `config.js`: `realProject` fica `null` até existir projeto com autorização. Para ativar, fornecer `authorized: true`, `title`, `summary` e `url` HTTPS reais.

O versionador formata os módulos antes de calcular os hashes. O `check` também compara os hashes com o conteúdo final e o FAQ estruturado com as perguntas e respostas visíveis.

## Manutenção do Impeccable

`PRODUCT.md` registra os fatos confirmados no schema atual. `DESIGN.md` contém o mapa de consulta; `.impeccable/design-full.md` preserva as regras completas e `.impeccable/design.json` os exemplos e detalhes técnicos atualizados. A configuração compartilhada mantém a revisão habilitada, sem silenciar regras.

Os hooks são instalados por computador, fora do repositório. No Codex, execute `npx -y impeccable@4.13.8 hooks install-codex` e aprove o aviso `/hooks` para ativá-los. A instalação não ativa a confiança automaticamente. Nesta rodada os testes e a verificação do diagnóstico foram executados manualmente.
