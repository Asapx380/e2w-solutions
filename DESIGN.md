---
name: E2W Solutions
description: Papel quente, grafite e detalhes champanhe em uma apresentação de estúdio.
colors:
  paper: "#f6f3ee"
  white: "#fffdf8"
  ink: "#232527"
  muted: "#625d55"
  metal: "#a68554"
  metal-dark: "#76582d"
  line: "#dcd5cb"
  dark: "#222427"
  surface: "#fffdf9"
  selected: "#f4eee4"
  field: "#faf8f4"
  placeholder: "#716759"
  focus-light: "#dec49d"
  whatsapp: "#25d366"
  map-pin: "#ea4335"
  map-route: "#4285f4"
  map-water: "#b6d6ed"
  map-park: "#cce4bd"
  map-arterial: "#ffe3a1"
typography:
  display:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(3.4rem, 5.5vw, 5.4rem)"
    fontWeight: 550
    lineHeight: 1.12
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "clamp(2.5rem, 4.1vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  body:
    fontFamily: "DM Sans, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  field: "7px"
  control: "8px"
  surface: "16px"
  maps-experience: "18px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  section: "120px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "16px 24px"
  button-small:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  field:
    backgroundColor: "{colors.field}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 13px"
  contact-form:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.surface}"
    padding: "37px 40px"
---

# Design System: E2W Solutions

## Overview

**Creative North Star: "Uma apresentação de estúdio"**

Papel quente, grafite e detalhes em metal champanhe evoluem a identidade aprovada. A tipografia ampla e o espaço entre blocos sustentam uma presença cuidadosa; a logo real fornecida permanece a referência da marca.

A profundidade expressiva concentra-se no painel demonstrativo de busca local. As demais áreas usam planos tonais, linhas finas e controles explícitos. Fotos de escritório geradas por IA foram rejeitadas; os fundadores aparecem em uma composição tipográfica.

**Key Characteristics:**
- Papel quente e grafite com detalhes champanhe.
- DM Sans local e hierarquia ampla.
- Mapa esquemático e jornada Encontrar, Conhecer e Conversar como assinatura.
- Teclado, foco visível e movimento reduzido.

## Colors

O frontmatter registra os tokens normativos. Os nomes descrevem o uso, preservando os valores do CSS.

### Primary

Metal champanhe em linhas e detalhes; metal-dark em ênfase textual e foco sobre papel. Focus-light é o contorno de teclado nas superfícies escuras e a seleção de texto.

### Neutral

Paper é o fundo principal; white registra o branco quente da identidade; surface é a superfície em uso nos serviços e formulário. Ink sustenta texto e botões; dark, fundadores. Muted organiza texto secundário e line, separadores. Selected indica abas ativas. Field e placeholder pertencem aos controles.

O verde whatsapp identifica exclusivamente o canal de contato. Hover do botão principal usa #4c4233 e o estado pressionado usa metal-dark; o atalho usa #1ebe5d no hover. Guia e contato usam respectivamente #eae1d4 e #ebe4da.

## Typography

DM Sans variável servida localmente por `assets/fonts/dm-sans-variable.ttf`, pesos 100–1000, com `font-display: swap` e fallback sans-serif.

Display corresponde ao hero no desktop. Até 1100px passa a `clamp(48px, 5.4vw, 68px)`; até 800px, `clamp(44px, 8.9vw, 70px)`; até 420px, 43px. Headline corresponde ao h2 base; h3 base usa `clamp(1.7rem, 2.6vw, 2.5rem)`, peso 500, entrelinha 1.12 e tracking -0.035em. Seções ajustam essa escala conforme a composição.

Corpo de 16px e entrelinha 1.7; abertura de 18px e entrelinha 1.8, com largura máxima de 440px. Rótulos e navegação de 14px. Botões usam 14px, peso 600 e entrelinha 1.5. Notas e miniaturas têm escala menor própria; não são modelos para texto corrido.

## Layout

Contêiner central de até 1280px com largura `calc(100% - 96px)`. Até 1100px, margens laterais de 32px; até 800px, 20px. Abertura em colunas 1.1:1, serviços em 0.8:1.6; demais pares próximos de 1:1, com lacunas específicas à composição.

Seções principais têm respiro vertical de 120px, reduzido para 90px até 1100px e 70px até 800px. Guia e fundadores têm seus próprios respiros. A escala registra medidas recorrentes, sem impor múltiplos exatos aos ajustes ópticos existentes.

Até 800px, blocos tornam-se uma coluna, abas de serviços ficam em linha com quebra permitida e a navegação vira menu explícito. Até 420px, mapa, demonstração e formulário se compactam. A partir de 1500px, a abertura ganha altura e respiro. Cabeçalho sticky; âncoras reservam 110px, ou 96px no móvel. Seletor de serviços e introdução do processo são sticky apenas no desktop. WhatsApp respeita a área segura inferior.

## Elevation & Depth

Planos tonais e linhas finas formam a base. O mapa é um esquema SVG, sem geolocalização ou APIs externas. O painel de perfil se apresenta sobre esse mapa por transformação e opacidade, com sombra curta.

- Painel de busca: `0 26px 55px -25px #3b312d35`.
- Formulário: `0 18px 45px -30px #3d2d1a24`.
- Botão em hover: `0 6px 15px #32271912`.
- Cabeçalho após rolagem: `0 6px 20px #2d251e06`.
- Miniatura de site: `0 8px 15px #362a1e0b`.
- WhatsApp: `0 5px 18px #183b2833`.

Easing expressivo `cubic-bezier(0.16, 1, 0.3, 1)`; estados simples de 180–200ms. Movimento reduzido cancela animações, torna transições praticamente imediatas e remove deslocamentos espaciais, preservando todos os estados funcionais.

## Shapes

Controles suavemente arredondados, campos ligeiramente menores e superfícies maiores, conforme tokens. Painel de busca com raio de 18px; abas móveis de 10px, miniaturas de 4–5px. WhatsApp e indicadores são circulares. Separadores de 1px estruturam conteúdo sem caixas pesadas.

## Components

### Buttons and links

Botão principal com altura mínima de 54px e variação pequena de 46px. Hover muda tom e adiciona sombra. Links discretos usam peso 600 e sublinhado champanhe que encurta no hover. Foco geral de 2px em metal-dark, afastado 6px; links nos fundadores usam focus-light.

### Navigation

Cabeçalho claro com logo real; após 24px de rolagem, linha e sombra. Sublinhado no hover e seção atual indicada por `aria-current="location"`. Menu móvel com `aria-expanded`; links, Escape, clique externo e retorno ao desktop fecham o menu. Escape devolve o foco ao botão.

### Business card

Mapa esquemático com seletor de atividade, marcador acionável, perfil e contato. Três etapas controladas por botões. Reprodução iniciada pelo visitante, finita e pausável. Interação direta ou foco no painel cancela os temporizadores. Sair da tela, ocultar a aba ou ativar movimento reduzido também cancela a reprodução. Avanço explícito para contato transfere o foco ao link. Sem loop de renderização, tilt ou imagens de terceiros.

### Service explorer and demonstrations

Abas ARIA com um tab stop; clique, setas, Home e End sincronizam foco, seleção e painel. Painéis inativos usam `hidden`; entrada de 340ms com deslocamento de 8px. Abas selecionadas têm plano selected e ponto champanhe no desktop; no móvel, contorno arredondado e disposição horizontal.

Demonstração de site alterna Computador/Celular com `aria-pressed`, largura máxima de 640px para 250px em 500ms e mudanças internas de tipografia/navegação. Exemplos de site, perfil e rotina permanecem identificados como demonstração ou ilustração.

### Guide and process

Guia com escolhas `aria-pressed`, resposta `aria-live="polite"` e opacidade de 240ms. Ação leva ao contato com serviço selecionado. Processo mantém texto visível desde o início; observer com threshold 0.65 ativa a linha uma vez em 700ms. Ausência do observer não bloqueia conteúdo.

### Founders and FAQ

Fundadores em grafite com wordmark tipográfico e texto quente claro. FAQ com `details`/`summary` nativos agrupados por nome, divisores finos e sinal de mais que gira 45 graus ao abrir. Leitura não depende de script.

### Contact form

Campos com borda #d9d0c3; foco em metal-dark sobre surface, mantendo o contorno visível. Placeholder tem cor própria e não substitui rótulos. Nome e atividade obrigatórios com validação nativa; contexto opcional. Não há estado visual de erro customizado.

Prévia e destino usam a mesma função `composeMessage`. Alterar dados limpa o link anterior. Envio abre WhatsApp e mostra um link alternativo. A pessoa revisa e envia no WhatsApp; formulário não armazena dados nem envia mensagens automaticamente.

### WhatsApp shortcut

Círculo fixo com SVG, 58px no desktop e 54px no móvel. Duas pulsações de 2.4s, atraso de 1s. Hover fino eleva 3px e revela dica; foco revela a mesma dica. Pressionado reduz escala; movimento reduzido remove deslocamentos e pulsos.

## Do's and Don'ts

### Do:
- Do preservar a logo real e a identidade champanhe/grafite.
- Do manter teclado, foco visível e estados ARIA sincronizados.
- Do identificar demonstrações e preservar revisão da mensagem.
- Do respeitar movimento reduzido sem esconder conteúdo essencial.

### Don't:
- Don't usar fotos de escritório geradas por IA.
- Don't fabricar clientes, resultados, avaliações, certificações ou parceria com Google.
- Don't aplicar metal claro como texto de leitura sobre papel.
- Don't tornar o pulso do WhatsApp infinito.
- Don't armazenar dados do formulário ou enviar mensagens automaticamente.

## Atualização da referência Google Maps

Foco da abertura e dos serviços: presença na Busca, no Google Maps e no Perfil da Empresa (antigo Google Meu Negócio). Google é a primeira aba; Diagnóstico é a quarta oferta. A seção de visibilidade oferece quatro controles: Informações, Serviços, Fotos, Avaliações. Os exemplos são identificados como ilustrativos e não representam ranking, rota geográfica real, cliente ou resultado garantido. O link para orientações oficiais fica disponível nessa seção.

Movimento do mapa: entrada do marcador em 650ms, rota em 900ms, painel em 340ms e conteúdo de cuidados em 260ms. Reprodução opcional leva uma vez da busca ao contato, com botão de pausa e cancelamento de ciclo de vida. A preferência por movimento reduzido remove os deslocamentos e troca os estados imediatamente.

### Cores cartográficas

Somente a cartografia usa o vocabulário de cores inspirado em mapas: marcador principal vermelho #ea4335, trajeto e ponto de origem azuis #4285f4, água #b6d6ed, parques #cce4bd, vias principais #ffe3a1 e ruas brancas sobre quadras neutras. Pequenos marcadores secundários usam laranja, verde e violeta. Moldura, abas e ações continuam champanhe/grafite da E2W. O conteúdo segue explicitamente demonstrativo, sem dados de geolocalização ou posições reais.
