---
name: E2W Solutions
description: Papel quente, grafite e detalhes champanhe em uma apresentação de estúdio.
colors:
  paper: '#f6f3ee'
  white: '#fffdf8'
  ink: '#232527'
  muted: '#625d55'
  metal: '#a68554'
  metal-dark: '#76582d'
  line: '#dcd5cb'
  dark: '#222427'
  surface: '#fffdf9'
  selected: '#f4eee4'
  field: '#faf8f4'
  placeholder: '#716759'
  focus-light: '#dec49d'
  whatsapp: '#25d366'
  map-pin: '#ea4335'
  map-route: '#4285f4'
  map-water: '#b6d6ed'
  map-park: '#cce4bd'
  map-arterial: '#ffe3a1'
typography:
  display:
    fontFamily: 'DM Sans, sans-serif'
    fontSize: 'clamp(3.4rem, 5.5vw, 5.4rem)'
    fontWeight: 550
    lineHeight: 1.12
    letterSpacing: '-0.04em'
  headline:
    fontFamily: 'DM Sans, sans-serif'
    fontSize: 'clamp(2.5rem, 4.1vw, 4rem)'
    fontWeight: 500
    lineHeight: 1.12
    letterSpacing: '-0.035em'
  body:
    fontFamily: 'DM Sans, sans-serif'
    fontSize: '16px'
    fontWeight: 400
    lineHeight: 1.7
rounded:
  field: '7px'
  control: '8px'
  surface: '16px'
  maps-experience: '18px'
spacing:
  sm: '8px'
  md: '16px'
  lg: '24px'
  section: '120px'
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '#ffffff'
    rounded: '{rounded.control}'
    padding: '16px 24px'
  button-small:
    backgroundColor: '{colors.ink}'
    textColor: '#ffffff'
    rounded: '{rounded.control}'
    padding: '12px 20px'
  field:
    backgroundColor: '{colors.field}'
    textColor: '{colors.ink}'
    rounded: '{rounded.field}'
    padding: '12px 13px'
  contact-form:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.surface}'
    padding: '37px 40px'
---

# Design System: E2W Solutions

## Direção

Modo Persuade: papel quente, grafite e champanhe, com tipografia DM Sans local. O mapa esquemático é o momento principal; nenhum escritório artificial ou resultado inventado. A marca é institucional, sem nomes pessoais.

## Estrutura e hierarquia

Hero com uma frase de oferta, duas ações e três benefícios. Segmentos conectam a atividade ao mapa. Quatro serviços mostram entregáveis. Diagnóstico e comparação explicam o cuidado com o perfil; guia e quatro etapas do processo levam à conversa. Sobre, FAQ pesquisável e formulário fecham a apresentação.

Corpo 16px, títulos com peso 500 e destaques com 600. Layout central de até 1280px, margens de 20px no celular. Componentes em uma coluna abaixo de 800px; segmentos em duas colunas móveis e três no desktop. Alvos acionáveis de no mínimo 44px.

## Movimento

Somente transformações e opacidade. Variáveis em enhancements.css: --motion-fast, --motion-duration, --motion-scene, --reveal-distance e --ease. Entrada única no WhatsApp. Revelações por IntersectionObserver não ocultam o conteúdo no estado inicial. O único loop decorativo fica no fundo do topo; usa CSS transform/opacity e pausa por botão, fora da tela, em aba oculta e com movimento reduzido. Não há requestAnimationFrame ocioso. A rota usa uma máscara SVG transformada; a linha do processo e o progresso usam escala.

O mapa reproduz uma jornada curta uma vez ao entrar na tela. Pausa, interação direta, foco no painel, aba oculta e saída da tela interrompem os temporizadores. Movimento reduzido elimina reprodução automática, deslocamentos e transições; as ações continuam disponíveis.

## Componentes e acessibilidade

Menu com Escape e devolução de foco. Abas ARIA com setas, Home e End. Painéis sobrepostos na mesma célula de grid reservam a maior altura; painéis inativos são hidden e invisíveis. Alternância celular/computador usa transformações FLIP em vez de animar largura.

Diagnóstico usa fieldsets, legends e rádios nativos; resultado qualitativo em aria-live. Comparador usa range nativo e duas camadas transformadas para revelar o perfil. Sem scripts, os dois exemplos aparecem completos. FAQ continua sendo details/summary nativo, com filtro progressivo e abertura por opacidade.

Formulário com rótulos, erro associado a cada campo, foco no primeiro inválido, contador e prévia. O site monta uma URL; somente o visitante envia a mensagem no WhatsApp. O resultado nunca afirma envio concluído.

## Melhoria progressiva

A classe js é adicionada pela entrada. Cada componente ganha sua classe pronta somente depois de inicializar. Não há ocultação global baseada apenas em js: o conteúdo continua legível se um módulo falhar. Sem JavaScript: serviços completos, informações do perfil, FAQ e contato direto permanecem disponíveis. O formulário e a autoavaliação interativos dão lugar a alternativas estáticas.

## Cores e foco

Metal escuro sustenta texto sobre papel; champanhe claro aparece como detalhe. Foco metal-dark em superfícies claras e focus-light sobre grafite. Campos com placeholder #716759. Erros #9b3023. WhatsApp #25d366 com símbolo branco. Mapa: marcador vermelho #ea4335, rota azul #4285f4, água #b6d6ed, parques #cce4bd e avenidas #ffe3a1; controles permanecem E2W.

## Evitar

Não inventar avaliações, clientes, endereço, selo ou vínculo com o Google. Não prometer ranking. Não usar nomes pessoais na fonte pública. Não adicionar rastreamento, dependências de produção, fotografias geradas de escritório ou animação contínua fora do fundo controlado do topo.
