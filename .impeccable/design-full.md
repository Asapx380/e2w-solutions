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
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: '-0.035em'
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

## Overview

**Creative North Star: "Uma apresentação de estúdio"**
Papel, grafite e champanhe preservam a identidade aprovada, com logo real e mapa demonstrativo.

**Key Characteristics:**

- DM Sans local; hierarquia ampla.
- Busca → Perfil → Contato; teclado e movimento reduzido.

Fontes: `assets/css/styles.css`, `assets/css/enhancements.css`.

## Colors

Metal escuro para texto, claro para detalhes; foco claro sobre grafite. Erro #9b3023, placeholder #716759. Verde WhatsApp e cartografia limitados às respectivas funções.

## Typography

DM Sans WOFF2; corpo 16px/1.7, títulos 500, hero 600/-0.035em e compacto 43px. Texto mínimo 12px.

## Layout

Container 1280px; margem móvel 20px, seção desktop 120px. Uma coluna abaixo de 800px. Segmentos: duas colunas móveis/três desktop. Toque 44px; contato móvel fixo.

## Elevation & Depth

Mapa: 0 26px 55px -25px #3b312d35. Formulário: 0 18px 45px -30px #3d2d1a24.

## Shapes

Campos 7px, botões 8px, superfícies 16px, mapa 18px; bordas finas.

## Components

Foco 2px/offset 6px. Menu/Escape; abas ARIA/setas/Home/End com altura reservada; range comparador; diagnóstico/aria-live; FAQ nativo pesquisável; formulário com erro, foco, prévia e recuperação, sem afirmar envio.

Transform/opacity e easing exponencial: feedback 200ms, mapa/processo 700ms, painel 340ms, pino 650ms; WhatsApp entra uma vez. Só fundo do hero repete, com pausa por controle/visibilidade/movimento reduzido. Ponteiro fino até 8px, sem RAF ocioso; foco/interação interrompem mapa.

Conteúdo visível, controles quando prontos, temporizador de recuperação. Sem JS: serviços/perfil/FAQ/contato e alternativas estáticas para formulários. Movimento reduzido mantém estados. Snippets: `.impeccable/design.json`.

## Do's and Don'ts

### Do:

- Do preservar identidade real, acessibilidade e rótulo ilustrativo.

### Don't:

- Don't inventar clientes, resultados, avaliações ou vínculo com Google.
- Don't usar nomes pessoais públicos, fotos artificiais ou texto em metal claro.
- Don't adicionar rastreamento, dependências de produção, armazenamento, envio automático ou loops fora do fundo controlado.
