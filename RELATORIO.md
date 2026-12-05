# Revisão da apresentação E2W

## Conteúdo e organização

A apresentação usa linguagem institucional, sem nomes pessoais, alegações de resultados ou clientes inventados. O hero explica a oferta para pequenos negócios; benefícios, seis segmentos e entregáveis tornam o escopo visível. A equipe se apresenta sem nomes ou composição de fundadores.

- `index.html`: conteúdo, seis segmentos conectados ao mapa, quatro serviços, diagnóstico, comparador, FAQ, contato e metadados.
- `assets/js/main.js` e `modules/`: inicialização independente e responsabilidades separadas; nenhum framework ou dependência de produção.
- `assets/css/styles.css`: base e seções identificadas por comentários. `enhancements.css`: novas interações e alternativa sem scripts.
- `assets/images/`: logo de exibição otimizada, original preservado e imagem de compartilhamento SVG/PNG de 1200 × 630.
- `privacidade.html`, `robots.txt`, `sitemap.xml`: fluxo de dados e descoberta das páginas.
- `scripts/`: verificação ampliada, versionamento de dependências e servidor local.
- `README.md`, `PRODUCT.md`, `DESIGN.md`: manutenção, fatos e direção visual.

## Comportamentos

Diagnóstico com seis respostas obrigatórias, resultado qualitativo e até três cuidados prioritários. O link do WhatsApp inclui o resumo completo; mudar uma resposta remove o resultado antigo. Não há consulta ao Google, armazenamento ou nota de ranking.

Comparador com range nativo, teclado e toque. Dois contêineres transformados revelam o perfil organizado sobre o incompleto, sem animação de largura ou recorte. Atributo acessível descreve os extremos.

Menu com Escape, abas com setas/Home/End e altura reservada pelo maior painel. Mapa com reprodução única ao entrar na tela; pausa, interação, foco, saída da tela e aba oculta interrompem a sequência. Movimento reduzido desativa reprodução automática e deslocamentos animados. WhatsApp com entrada única e discreta.

Formulário com erros próximos aos campos, foco no primeiro erro, contador, prévia e link de recuperação. O estado final confirma somente que a mensagem está pronta, nunca que foi enviada. A abertura permanece síncrona para evitar bloqueio de pop-up.

## Verificação funcional e responsiva

Revisão em navegador a 360, 768 e 1280px: sem rolagem horizontal nos estados conferidos. Segmento Restaurante atualiza o mapa. Diagnóstico com três respostas negativas retorna “Vale ajustar” e três cuidados. Slider responde à tecla End. Busca por “senha” retorna uma pergunta. Formulário vazio foca o nome e mostra orientação. Abas com Home, End e seta sincronizam seleção e foco.

Os comandos `format`, `version:assets`, `check`, `format:check` e `git diff --check` compõem a verificação de fonte. O verificador bloqueia nomes pessoais nas fontes públicas, valida a imagem OG, os dados estruturados, as âncoras, os IDs e as opções de serviço. Históricos privados e o CRM não fazem parte desta publicação.

## Desempenho e limites

Primeira medição Lighthouse mobile local: desempenho 86, acessibilidade 100, boas práticas 100 e SEO 100. A imagem da logo era muito maior que o tamanho de exibição; foi preparada uma cópia menor para reduzir a transferência. Medição após otimização e reserva dos espaços iniciais: desempenho 100, acessibilidade 100, boas práticas 100 e SEO 100; CLS 0. Movimento reduzido conferido em Chrome de teste com a preferência forçada: data-motion="reduced", mapa estático na etapa Encontrar e sem reprodução automática. A alternativa sem scripts foi conferida em navegador por uma variante local sem tags de script, com conteúdo noscript materializado: quatro serviços visíveis, WhatsApp direto e sem rolagem horizontal. O comando headless para desativar scripts não concluiu a captura; a verificação usa essa variante equivalente, sem alegar alteração da configuração do navegador. A medição local não garante os mesmos números em todos os aparelhos ou redes.

## Pendências do responsável

Faixa de investimento, e-mail e Instagram: preencher em `assets/js/modules/config.js`; permanecem ocultos. Fotos reais da equipe e portfólio real podem ser acrescentados quando existirem; não foram substituídos por material inventado. Domínio personalizado depende de registro separado.

## Como conferir

Execute `node scripts/serve.mjs`, abra a porta 8772 e percorra os componentes. Teste sem mouse, altere a preferência de movimento do sistema e desative JavaScript no navegador: serviços, FAQ nativo e contato direto devem continuar disponíveis. Nenhuma mensagem precisa ser enviada para conferir a prévia ou os links.

## Publicação

Hospedagem solicitada fora do GitHub Pages: Sites, com audiência pública. Repositório Git mantido como código-fonte e portfólio. Publicação confirmada em 5 de dezembro de 2026: https://e2w-solutions.workspace-de-5000.chatgpt.site/ . Deploy confirmado pelo serviço, com audiência pública. A página hospedada abriu sem login, inicializou mapa e formulário, apresentou o WhatsApp correto e não registrou erros de JavaScript na conferência.
