# E2W Solutions

Site institucional da E2W Solutions para apresentar serviços de presença digital e iniciar conversas com potenciais clientes pelo WhatsApp.

**Site:** https://asapx380.github.io/e2w-solutions/

## Tecnologias

HTML semântico, CSS responsivo e JavaScript nativo. O site funciona sem framework, banco de dados, etapas de compilação ou dependências em produção. O Prettier é usado somente no desenvolvimento para padronizar a formatação.

## Estrutura

```text
.
├── index.html                 # Conteúdo, metadados e estrutura da página
├── assets/
│   ├── css/styles.css         # Identidade visual e regras responsivas
│   ├── js/main.js             # Navegação e preparação do contato
│   └── images/                # Logo, favicon e imagens da marca
├── scripts/check-site.mjs     # Verificação de recursos e navegação interna
├── .editorconfig              # Convenções do editor
├── .prettierrc.json            # Formatação compartilhada
├── .nojekyll                   # Publicação estática no GitHub Pages
└── package.json               # Comandos de desenvolvimento
```

## Visualizar localmente

Abra `index.html` no navegador mantendo a estrutura de pastas. Para usar um servidor local, execute na raiz do projeto:

```sh
python -m http.server 8000
```

Acesse `http://localhost:8000`. Não é necessário instalar pacotes para visualizar o site.

## Desenvolvimento

Com Node.js e npm instalados:

```sh
npm install
npm run check
npm run format:check
```

Use `npm run format` para aplicar o padrão de formatação.

## Funcionalidades

- Apresentação dos serviços, etapas de trabalho e história da marca.
- Layout para computador, tablet e celular.
- Navegação móvel com estado acessível e fechamento por Escape.
- Perguntas frequentes com o elemento nativo `details`.
- Seleção do serviço a partir dos links de interesse.
- Formulário com validação e mensagem codificada para o WhatsApp.
- Link alternativo de contato caso o navegador bloqueie a abertura da nova aba.
- Foco visível, link para pular ao conteúdo e respeito à preferência por movimento reduzido.

## Fluxo de contato e privacidade

O formulário prepara uma mensagem e abre o WhatsApp comercial. O visitante revisa e confirma o envio no próprio WhatsApp. Nenhuma mensagem é enviada automaticamente e os dados do formulário não são armazenados pelo site. O processamento no WhatsApp segue as condições desse serviço externo.

## Personalização

- **Conteúdo e telefone:** `index.html` e `assets/js/main.js`.
- **Cores e layout:** variáveis no início de `assets/css/styles.css`.
- **Imagens:** `assets/images/`; mantenha os caminhos do HTML atualizados ao substituí-las.

As imagens foram fornecidas para a identidade da E2W. A cena de escritório é conceitual, produzida com IA, e está identificada como tal na página. A logo recebeu tratamento de transparência. O material visual não é apresentado como fotografia de uma sede ou de uma equipe reais.

## Publicação no GitHub Pages

O site está publicado a partir da branch `main`, na raiz do repositório. Os próximos envios para essa branch atualizam a página automaticamente.

Na configuração do repositório, abra **Settings → Pages**. Selecione **Deploy from a branch**, a branch `main` e a pasta `/ (root)`, e salve. O site usa caminhos relativos para funcionar também no endereço de um repositório de projeto.

Depois de a publicação terminar, utilize o endereço HTTPS informado pelo Pages. Esse é o endereço que deve ser cadastrado como site no perfil da empresa no Google.

## Verificação

`npm run check` verifica a sintaxe do JavaScript, os arquivos locais referenciados, a integridade das âncoras, IDs duplicados e a correspondência entre serviços e opções do formulário. A conferência no navegador foi realizada na página publicada, em computador e em uma largura móvel de 390 px. Foram conferidos o menu móvel, seu fechamento ao navegar e a apresentação do contato. Nenhuma mensagem de WhatsApp foi enviada.

## Autoria

Projeto da E2W Solutions, marca de Ellen e Wesley. Não há licença de reutilização dos elementos de marca ou das imagens neste repositório.
