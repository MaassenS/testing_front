---
name: Libre Soluções
description: Sistemas integrados para gestão pública — site institucional modernizado
colors:
  libre-green: "oklch(0.68 0.14 162)"
  libre-green-deep: "oklch(0.55 0.13 162)"
  libre-blue: "oklch(0.45 0.12 245)"
  libre-blue-bright: "oklch(0.58 0.14 245)"
  neutral-bg: "oklch(1 0 0)"
  surface: "oklch(0.97 0.008 245)"
  surface-muted: "oklch(0.94 0.01 245)"
  ink: "oklch(0.22 0.02 245)"
  muted: "oklch(0.48 0.015 245)"
  border: "oklch(0.88 0.01 245)"
  error: "oklch(0.55 0.2 25)"
  dark-bg: "oklch(0.12 0.02 245)"
  dark-surface: "oklch(0.18 0.025 245)"
  dark-ink: "oklch(0.95 0.01 245)"
  dark-muted: "oklch(0.72 0.02 245)"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw + 1rem, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3vw + 0.5rem, 2.5rem)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0"
  label:
    fontFamily: "Albert Sans, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "clamp(4rem, 8vw, 7rem)"
components:
  button-primary:
    backgroundColor: "{colors.libre-green}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.libre-green-deep}"
    textColor: "{colors.neutral-bg}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.libre-blue}"
    rounded: "{rounded.pill}"
    padding: "12px 24px"
  card-module:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "24px"
  input-field:
    backgroundColor: "{colors.neutral-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
---

# Design System: Libre Soluções

<!-- Extracted from technological-transit/src/styles/tokens.css, global.css, and components. Last scan: 2026-06-30. -->

## Overview

**Creative North Star: "A Praça Digital"**

A Libre opera onde a gestão pública encontra a cidade — salas de reunião de prefeitura sob luz diurna, telas com dados confiáveis, parceria de longo prazo. O visual evolui o site atual sem apagar o reconhecimento: verde institucional, azul de confiança, tipografia nítida, superfícies claras. Não é startup SaaS nem portal governamental datado; é uma empresa de software pública que se apresenta com solidez contemporânea.

Densidade moderada: respiro generoso entre seções (`--space-section`), container máximo de 1120px, hierarquia forte para decisores e equipes técnicas na mesma página. Motion responsivo — reveal no scroll via IntersectionObserver, feedback de hover em botões e cards, drawer mobile — tudo desligado ou instantâneo sob `prefers-reduced-motion`. Logo geométrica (ícone L + LIBRE/SOLUÇÕES) com variantes light e dark.

**Key Characteristics:**
- Tokens em `tokens.css`; estilos globais e utilitários em `global.css`
- Fundo branco puro em light mode; profundidade por tom de superfície, não por sombra larga
- Tipografia Bricolage Grotesque (display) + Albert Sans (corpo)
- Hero com foto + gradiente branco (não glassmorphism decorativo)
- 12 módulos em grid `auto-fit minmax(280px, 1fr)` com hover distinto
- Header sticky com blur único; drawer mobile em dark-surface
- WCAG 2.1 AA; `prefers-reduced-motion` respeitado

## Colors

Paleta **Committed-Restrained**: verde Libre carrega CTAs e destaques (~15–25% da tela); azul ancora marca e links; neutros frios levemente azulados evitam cream/beige de templates AI.

### Primary
- **Libre Green** (oklch(0.68 0.14 162)): CTAs (`.btn--primary`), destaque em headlines (`.text-accent-green`), ícone da logo, toggle mobile, hover de links no footer. Texto sobre preenchimento: sempre branco.
- **Libre Green Deep** (oklch(0.55 0.13 162)): hover de botões primários (`.btn--primary:hover`), mensagens de sucesso em formulários.

### Secondary
- **Libre Blue** (oklch(0.45 0.12 245)): wordmark "LIBRE", links (`a`), ícones de módulo (`.module-card__icon`), títulos de benefício (`.text-accent-blue`), telefone de contato.
- **Libre Blue Bright** (oklch(0.58 0.14 245)): hover em links (`a:hover`).

### Neutral
- **Pure White** (oklch(1 0 0)): `--neutral-bg`, fundo do body, cards em repouso, inputs.
- **Surface** (oklch(0.97 0.008 245)): `.section--surface`, hover de botão secundário, fundo de office-card.
- **Surface Muted** (oklch(0.94 0.01 245)): `.section--muted`.
- **Ink** (oklch(0.22 0.02 245)): corpo, headings, labels de formulário. Contraste ≥7:1 sobre branco.
- **Muted** (oklch(0.48 0.015 245)): parágrafos em `.prose p`, descrições de cards. Contraste ≥4.5:1 sobre branco.
- **Border** (oklch(0.88 0.01 245)): bordas de cards, inputs, header, divisores.

### Semantic
- **Error** (oklch(0.55 0.2 25)): borda e texto de campo inválido (`[aria-invalid="true"]`, `.field__error`, `.form-status--error`).

### Dark mode (footer, drawer mobile)
- **Dark BG** (oklch(0.12 0.02 245)): `.section--dark`, footer.
- **Dark Surface** (oklch(0.18 0.025 245)): drawer mobile (`@media max-width 768px`).
- **Dark Ink** (oklch(0.95 0.01 245)): texto principal em seções escuras.
- **Dark Muted** (oklch(0.72 0.02 245)): tagline e listas no footer.

### Named Rules
**The Partner Green Rule.** O verde aparece onde há ação ou promessa de parceria (CTA, destaque de headline, ícone da marca). Não espalhe verde em 40% da tela — isso vira template govtech genérico.

**The No-Cream Rule.** Fundos permanecem branco puro ou cinza-azulado frio. Calor da marca vem do verde, do azul e da tipografia — nunca de um body bg bege.

## Typography

**Display Font:** Bricolage Grotesque (system-ui fallback) — carregada via Google Fonts em `Layout.astro`
**Body Font:** Albert Sans (system-ui fallback)

**Character:** Institucional sem ser burocrático — grotesque com personalidade nos títulos, sans humanista legível no corpo. Substitui Roboto do site legado.

### Hierarchy
- **Display** (700, clamp 2.25–3.75rem, lh 1.1, ls -0.03em): classe `.display` no hero. `text-wrap: balance`. Palavras-chave em `.text-accent-green` ou `.text-accent-blue`, nunca gradiente.
- **Headline** (600, clamp 1.75–2.5rem, lh 1.2, ls -0.02em): classe `.headline` em títulos de seção.
- **Title** (600, 1.25rem, lh 1.35): classe `.title` em módulos, valores, metodologia, escritórios.
- **Body** (400, 1.0625rem, lh 1.65): `body` e `.prose`. Máx. 65ch (`.prose`). `text-wrap: pretty`.
- **Label** (600, 0.8125rem, ls 0.04em): `.field__label`, títulos de coluna no footer. Sem eyebrow em caixa alta em toda seção.

### Named Rules
**The No-Eyebrow Scaffold Rule.** Proibido repetir kickers "EMPRESA / SOLUÇÕES / CONTATO" em small-caps acima de cada bloco. Uma âncora de navegação basta.

**The Display Spacing Floor.** Letter-spacing em display nunca abaixo de -0.04em (implementado em -0.03em).

## Elevation

Sistema **flat-by-default** com camadas tonais. Profundidade vem de alternância surface/branco e bordas hairline — não de ghost-cards (1px border + sombra 16px+). Única exceção intencional: hero usa gradiente branco sobre foto para legibilidade, não glassmorphism.

### Shadow Vocabulary
- **Lift subtle** (`--shadow-lift`: `0 2px 8px oklch(0.22 0.02 245 / 0.06)`): hover em `.module-card` apenas — nunca em repouso.
- **Focus ring** (`--shadow-focus`: `0 0 0 3px oklch(0.68 0.14 162 / 0.35)`): `:focus-visible` global, inputs com borda verde adicional.

### Motion
- **Ease out** (`--ease-out`: `cubic-bezier(0.25, 1, 0.5, 1)`): transições de estado.
- **Fast** (`--duration-fast`: 200ms): hover em botões, cards, nav.
- **Reveal** (`--duration-reveal`: 500ms): `.reveal` → `.reveal.is-visible` (opacity + translateY 16px); desabilitado em `prefers-reduced-motion`.
- **Scroll spy**: links `.site-header__link.is-active` via IntersectionObserver.

### Named Rules
**The One-Surface Rule.** Cards usam OU borda sólida OU sombra leve no hover — nunca os dois como decoração em repouso. Module cards: borda em repouso; no hover, borda verde + shadow-lift (sombra só responde ao estado).

## Components

### Buttons (`.btn`)
- **Shape:** pill (`--radius-pill` / 9999px)
- **Primary** (`.btn--primary`): Libre Green fill, texto branco, padding 14×28px
- **Hover:** Libre Green Deep + `translateY(-1px)`
- **Secondary** (`.btn--secondary`): outline 1.5px Libre Blue, padding 12×24px; hover com `--surface` fill

### Cards / Containers
- **Value / Benefit / Methodology** (`.value-card`, `.benefit-card`, `.methodology-card`): padding `--space-lg`, radius `--radius-lg`, fundo branco, borda 1px `--border`, flat em repouso
- **Module** (`.module-card`): mesmo base; hover com borda verde, shadow-lift, `translateY(-2px)`; ícone em `--libre-blue`
- **Office** (`.office-card`): fundo `--surface`, borda `--border`; telefone em 1.5rem bold azul
- **Corner Style:** 14px (`--radius-lg`) — máximo para cards
- **Internal Padding:** 24px (`--space-lg`) em cards; 40px (`--space-xl`) em section headers

### Inputs / Fields (`.field`)
- **Style:** fundo branco, borda 1px `--border`, radius `--radius-md` (10px), padding 12×16px
- **Label:** `.field__label` — 0.8125rem, weight 600, ls 0.04em
- **Focus:** borda `--libre-green` + focus ring global
- **Error:** borda e texto `--error`; `aria-invalid="true"` no input

### Navigation (`.site-header`)
- **Style:** sticky, `z-index: 100`, altura `--header-height` (72px), fundo `oklch(1 0 0 / 0.95)` + `backdrop-filter: blur(8px)` — único uso de blur
- **Links:** Albert Sans 500, 0.9375rem; ink → libre-blue no hover/active; underline 2px verde no ativo
- **CTA:** `.btn--primary` inline no nav
- **Mobile (≤768px):** toggle verde 44×44px; drawer full-height em `--dark-surface`, slide `translateX`

### Hero
- **Layout:** min-height clamp(520px, 85vh, 720px); foto full-bleed com overlay gradiente branco 94%→55%
- **Content:** max-width 38rem; display + prose + CTA primário

### Logo (`.logo`)
- **Variants:** `geometric` (header/footer), `rounded`, `stacked` — SVG inline em `Logo.astro`
- **Light:** LIBRE em `--libre-blue`, SOLUÇÕES em `--libre-green`
- **Dark:** LIBRE em `--dark-ink`, SOLUÇÕES em `--libre-green`
- **Assets:** `/logo-geometric-light.svg`, `/logo-geometric-dark.svg` em `public/`

### Module Grid (signature)
- **Layout:** `.modules-grid` — `repeat(auto-fit, minmax(280px, 1fr))`, gap `--space-lg`
- **Icons:** `ModuleIcon.astro` — monocromático, cor herdada de `.module-card__icon`

### Forms
- **Contact:** `.contact-form` — grid vertical; row cidade/UF em 2 colunas (100px para UF)
- **Newsletter:** inline (3 campos + botão) e footer (email único)
- **Validation:** `main.ts` — required, email regex, `aria-invalid`, `.form-status` success/error

## Do's and Don'ts

### Do:
- **Do** preservar todo o copy do site atual; mudanças são visuais e estruturais de layout.
- **Do** usar verde Libre em CTAs e um termo-chave por headline (`.text-accent-green` / `.text-accent-blue`).
- **Do** entregar logo em SVG com variantes light e dark documentadas acima.
- **Do** testar contraste de muted text ≥4.5:1 e body ≥7:1 contra o fundo.
- **Do** respeitar `prefers-reduced-motion`: reveal visível por padrão, transições instantâneas.
- **Do** usar tokens de `tokens.css` — não hardcodar valores fora de exceções documentadas (ex.: overlay do hero).

### Don't:
- **Don't** usar landing SaaS genérica: gradientes decorativos, hero-metric, "AI-powered", cards idênticos em grid infinito.
- **Don't** cair no govtech clichê: azul-marinho + dourado, brasões, bandeiras.
- **Don't** reproduzir template WordPress/Elementor óbvio: foto stock borrada no hero, Roboto, sombra larga + borda 1px.
- **Don't** usar eyebrows em caixa alta em toda seção, texto gradiente, glassmorphism decorativo.
- **Don't** abandonar o reconhecimento verde/azul da marca Libre.
- **Don't** usar `border-left` colorido >1px em cards ou alertas.
- **Don't** aplicar `border-radius` 32px+ em cards ou inputs.
