# E2W Solutions

Site institucional de Ellen e Wesley: criação de sites, configuração e gestão do Perfil da Empresa no Google para negócios qualificados.

**[Visitar o site](https://asapx380.github.io/e2w-solutions/)**

## A apresentação

A identidade combina papel claro, grafite e metal champanhe. A abertura mostra uma demonstração de busca local e perfil, feita em HTML/CSS/SVG. O visitante escolhe um exemplo e percorre Encontrar, Conhecer e Conversar. A reprodução é opcional, tem pausa e para fora da tela. Não há fotografias de escritório ou resultados de clientes inventados.

O visitante pode explorar os três serviços por abas, ver uma demonstração de layout em computador ou celular, escolher seu objetivo e preparar uma mensagem para o WhatsApp. O conteúdo explica o escopo, o processo de trabalho, a história da marca e as dúvidas mais frequentes.

## Tecnologias

HTML semântico, CSS e JavaScript nativos. Sem framework, banco de dados, rastreamento ou dependências de produção. A fonte DM Sans é servida pelo próprio site; a licença está em `assets/fonts/OFL.txt`. O Prettier é usado somente no desenvolvimento.

## Estrutura

```text
index.html                  Conteúdo, metadados e estrutura
assets/css/styles.css       Tokens, composição, componentes e responsividade
assets/js/main.js           Navegação e preparação da conversa
assets/js/interactions.js   Mapa demonstrativo, abas, cuidados do perfil e movimento
assets/fonts/               Fonte local e licença
assets/images/              Logo, favicon e símbolo do WhatsApp
scripts/check-site.mjs      Recursos, âncoras, IDs e opções de serviço
scripts/version-assets.mjs  Versões de CSS e JavaScript para atualização de cache
PRODUCT.md                  Fatos e limites do produto
DESIGN.md                   Direção visual e de movimento
```

## Executar

Abra `index.html` mantendo a estrutura de pastas, ou use um servidor estático na raiz:

```sh
# Windows com o Python Launcher
py -3 -m http.server 8000

# Outros ambientes com Python
python -m http.server 8000
```

Acesse `http://localhost:8000`. Nenhuma instalação de pacote é necessária para visualizar o site.

Para desenvolvimento com Node.js:

```sh
npm ci
npm run check
npm run format:check
```

Antes de publicar uma alteração nos arquivos de estilo ou scripts:

```sh
npm run format
npm run version:assets
npm run format
npm run check
```

## Interações e acessibilidade

- Mapa esquemático com três etapas, exemplos por atividade e perfil demonstrativo.
- Reprodução opcional e finita, com pausa, cancelamento por interação, foco, aba oculta e saída da tela.
- Configuração do perfil, gestão mensal, criação de sites e diagnóstico em quatro abas.
- Explorador de cuidados com informações, serviços, fotos e avaliações.
- Abas com foco móvel, teclas de direção, Home e End.
- Demonstração responsiva controlada por botões, sem reprodução automática.
- Escolha do objetivo conectada ao serviço no formulário.
- Linha do processo ativada durante a leitura, sem bloquear a rolagem.
- Menu móvel operável por teclado e fechamento com Escape.
- Foco visível, link para pular ao conteúdo e preferência por movimento reduzido.
- Conteúdo visível como padrão; nenhuma entrada animada oculta a apresentação se o JavaScript falhar.

## Contato e privacidade

O formulário monta a mensagem e mostra uma prévia com os mesmos dados usados no link. O visitante revisa e confirma o envio no WhatsApp. Nada é armazenado pelo site e nenhuma mensagem é enviada automaticamente.

O botão flutuante abre diretamente o contato comercial **+55 19 99715-3630**. Faz duas pulsações discretas na entrada e depois permanece parado. A animação é desativada com movimento reduzido ou interação. O [símbolo vetorial é do Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/whatsapp.svg), com preenchimento branco sobre verde `#25D366`.

## Publicação

GitHub Pages usa a branch `main`, na raiz do repositório. Cada envio para essa branch inicia uma publicação automática. Os caminhos relativos mantêm o site compatível com o endereço do repositório.

Uma aba já aberta precisa ser recarregada para receber o novo HTML. As versões de CSS e scripts evitam misturar recursos antigos com uma nova versão da página.

## Verificação

Os comandos verificam sintaxe dos scripts, arquivos referenciados, âncoras, IDs e serviços. A revisão em navegador inclui desktop, tela intermediária e celular, mapa, reprodução, pausa, abas, teclado, diagnóstico, seleção do serviço e prévia de contato. Não foram enviadas mensagens durante a conferência.

## Autoria

Projeto da E2W Solutions. Os elementos de marca não possuem autorização de reutilização concedida por este repositório. As demonstrações não representam trabalhos de clientes ou resultados reais.

### Demonstração de busca local

O mapa é um esquema vetorial, não um mapa real ou uma previsão de ranking. Não realiza buscas, geolocalização, carregamento de mapas externos ou pedidos a APIs. Os exemplos não têm avaliações ou resultados inventados. As informações sobre presença local são apresentadas com link para as [orientações oficiais do Google](https://support.google.com/business/answer/7091?hl=pt-BR).

As transições usam transformações, opacidade e o traçado de uma rota curta. Não há motor 3D, loop de renderização contínuo ou biblioteca de animação. A reprodução só começa por ação do visitante. A revisão de fluidez cobre as interações realizadas no navegador e não representa garantia de desempenho em todos os aparelhos.
