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

<!-- impeccable:design-map -->

Name: E2W Solutions
Colors: paper #f6f3ee, white #fffdf8, ink #232527, muted #625d55, metal #a68554, metal-dark #76582d, line #dcd5cb, dark #222427, surface #fffdf9, selected #f4eee4, field #faf8f4, placeholder #716759, focus-light #dec49d, whatsapp #25d366 (+5 more in the frontmatter)
Fonts: DM Sans (display, headline, body)
Type sizes: display clamp(3.4rem, 5.5vw, 5.4rem), headline clamp(2.5rem, 4.1vw, 4rem), body 16px
Spacing: sm 8px, md 16px, lg 24px, section 120px
Radius: field 7px, control 8px, surface 16px, maps-experience 18px
North Star: "Uma apresentação de estúdio"
Don't:

- Don't inventar clientes, resultados, avaliações ou vínculo com Google.
- Don't usar nomes pessoais públicos, fotos artificiais ou texto em metal claro.
- Don't adicionar rastreamento, dependências de produção, armazenamento, envio automático ou loops fora do fundo controlado.
  Do:
- Do preservar identidade real, acessibilidade e rótulo ilustrativo.
  Components (5): Primary Button, Small Button, Contact Field, Navigation, Contact Surface
  Map: assets/css/styles.css
  Map: assets/css/enhancements.css
  Map: .impeccable/design.json
  Full: .impeccable/design-full.md (read a section when you need its detail)
