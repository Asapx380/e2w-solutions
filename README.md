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
│   ├── js/
│   │   ├── main.js            # Navegação e preparação do contato
│   │   └── interactions.js    # Demonstração, recomendações e movimento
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
- Demonstração interativa de site e perfil, com abas operadas também pelo teclado.
- Sugestão de serviço conforme o objetivo selecionado, conectada ao formulário.
- Animação de abertura, transições de estado e indicação da seção na navegação, sem reprodução em loop.
- Layout para computador, tablet e celular.
- Navegação móvel com estado acessível e fechamento por Escape.
- Perguntas frequentes com o elemento nativo `details`.
- Entregas dos serviços em detalhes expansíveis e perguntas frequentes com uma resposta aberta por vez.
- Seleção do serviço a partir dos links de interesse.
- Prévia da mensagem atualizada conforme os campos são preenchidos.
- Botão flutuante de WhatsApp em computador e celular, com abertura direta da conversa em nova aba.
- Formulário com validação e mensagem codificada para o WhatsApp.
- Link alternativo de contato caso o navegador bloqueie a abertura da nova aba.
- Foco visível, link para pular ao conteúdo e respeito à preferência por movimento reduzido.

## Fluxo de contato e privacidade

O formulário prepara uma mensagem e abre o WhatsApp comercial. O visitante revisa e confirma o envio no próprio WhatsApp. Nenhuma mensagem é enviada automaticamente e os dados do formulário não são armazenados pelo site. O processamento no WhatsApp segue as condições desse serviço externo.

## Personalização

- **Conteúdo e telefone:** `index.html` e `assets/js/main.js`.
- **Cores e layout:** variáveis no início de `assets/css/styles.css`.
- **Imagens:** `assets/images/`; mantenha os caminhos do HTML atualizados ao substituí-las.

A abertura e a recomendação de serviços são construídas em HTML e CSS. Não utilizam fotos de escritório ou ilustrações produzidas por IA. As prévias são identificadas como demonstrações e não representam resultados ou avaliações de clientes. A logo, fornecida para a identidade da E2W, recebeu tratamento de transparência.

## Publicação no GitHub Pages

O site está publicado a partir da branch `main`, na raiz do repositório. Os próximos envios para essa branch atualizam a página automaticamente. Antes de enviar alterações em CSS ou JavaScript, execute `npm run version:assets` e `npm run format`. Isso atualiza a identificação dos arquivos no HTML e evita a reutilização de estilos e scripts antigos pelo cache do navegador. Uma aba já aberta precisa ser recarregada para receber o HTML novo.

Na configuração do repositório, abra **Settings → Pages**. Selecione **Deploy from a branch**, a branch `main` e a pasta `/ (root)`, e salve. O site usa caminhos relativos para funcionar também no endereço de um repositório de projeto.

Depois de a publicação terminar, utilize o endereço HTTPS informado pelo Pages. Esse é o endereço que deve ser cadastrado como site no perfil da empresa no Google.

## Verificação

`npm run check` verifica a sintaxe do JavaScript, os arquivos locais referenciados, a integridade das âncoras, IDs duplicados e a correspondência entre serviços e opções do formulário. A conferência no navegador foi realizada na página publicada, em computador e em uma largura móvel de 390 px. Foram conferidos o menu móvel, seu fechamento ao navegar, a apresentação do contato, a troca de abas por clique e teclado e o preenchimento do serviço escolhido no seletor de objetivos. Não houve overflow horizontal nas larguras conferidas. As animações consultam a preferência de movimento reduzido e podem ser interrompidas ao alternar entre estados. Também foram verificadas as entregas expansíveis, a abertura única das dúvidas, a validação de nome em branco, a prévia com acentos e caracteres especiais e a visibilidade contextual do contato móvel. Nenhuma mensagem de WhatsApp foi enviada.

## Autoria

Projeto da E2W Solutions, marca de Ellen e Wesley. Não há licença de reutilização dos elementos de marca ou das imagens neste repositório.

### Botão do WhatsApp

Símbolo vetorial: [Simple Icons — WhatsApp](https://github.com/simple-icons/simple-icons/blob/develop/icons/whatsapp.svg), com preenchimento branco sobre fundo verde `#25D366`. O botão faz duas pulsações discretas na entrada e depois permanece parado. A animação é desativada com movimento reduzido, foco ou interação.
