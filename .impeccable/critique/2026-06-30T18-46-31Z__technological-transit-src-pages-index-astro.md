---
target: landing page
total_score: 28
p0_count: 0
p1_count: 3
p2_count: 2
timestamp: 2026-06-30T18-46-31Z
slug: technological-transit-src-pages-index-astro
---
#### Design Health Score

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3 | Scroll-spy and form validation work; no submit loading state; mobile drawer has no backdrop or open-state cue beyond slide |
| 2 | Match System / Real World | 4 | Portuguese institucional, linguagem de gestão pública, nav familiar |
| 3 | User Control and Freedom | 3 | Nav anchors and drawer close on tap; sem Escape, focus trap ou scroll lock no menu mobile |
| 4 | Consistency and Standards | 3 | Tokens coerentes; duas newsletters; hierarquia de headings quebrada (h3 "Sistemas Integrados." após h2) |
| 5 | Error Prevention | 3 | Validação inline nos formulários; WhatsApp obrigatório sem máscara/formato |
| 6 | Recognition Rather Than Recall | 3 | Nav sticky ajuda; 12 módulos exigem scroll longo sem agrupamento por área |
| 7 | Flexibility and Efficiency | 2 | Página longa, sem atalhos ou agrupamento para quem já conhece o ERP |
| 8 | Aesthetic and Minimalist Design | 2 | Quatro grids de cards idênticos + hero denso; repetição visual cansa antes de converter |
| 9 | Error Recovery | 3 | Mensagens de erro claras em PT-BR, campos preservados |
| 10 | Help and Documentation | 2 | Help Desk aponta para site legado; política de privacidade mínima |
| **Total** | | **28/40** | **Good — fundação sólida, personalidade e densidade precisam de trabalho** |

#### Anti-Patterns Verdict

**LLM assessment:** Não grita "AI slop" imediato — evitou cream/beige, eyebrows em caixa alta, gradient text, glassmorphism e hero-metric. Ainda assim lê como **template SaaS/govtech modernizado**: hero com Unsplash genérico, banner stock intermediário, grids repetidos icon+title+body, alternância branco/surface/surface-muted previsível. Falta a POV "A Praça Digital": nada aqui comunica parceria municipal de longo prazo além do copy legado.

**Deterministic scan:** 2 findings (exit 2):
- `design-system-radius` advisory — `border-radius: 1px` em SiteHeader.astro:90 (toggle bar; falso positivo funcional)
- `single-font` warning em Layout.astro — **falso positivo**; Bricolage Grotesque + Albert Sans estão carregadas e usadas

**Visual overlays:** Não disponíveis — injeção de `detect.js` bloqueada pelo ambiente; revisão manual + CLI apenas.

#### Overall Impression

Craft técnico acima da média para um site institucional: tokens OKLCH, tipografia distinta, motion com reduced-motion, header sticky funcional. O maior gap não é código — é **identidade e confiança**. Para um decisor municipal avaliando ERP de longo prazo, a página ainda parece "site de software genérico bem feito", não "Libre que conhece minha prefeitura". A oportunidade única: transformar os 12 módulos de catálogo em ecossistema narrativo e trocar stock por evidência real.

#### What's Working

1. **Sistema de design documentado e aplicado** — paleta Libre verde/azul preservada, sem cream AI-default; tipografia Bricolage + Albert Sans com hierarquia display/headline/body clara.
2. **Anti-slop consciente** — sem eyebrows decorativos, sem gradient text, radius contido (14px cards), sombra só no hover de módulos.
3. **Acessibilidade base sólida** — labels em formulários, `aria-live` em status, `aria-invalid` na validação, `prefers-reduced-motion` desliga reveal, focus ring verde global.

#### Priority Issues

**[P1] Contact section não usa grid no desktop**
- **Why it matters:** `.contact-grid` renderiza `display: block` — formulário e escritórios empilham verticalmente mesmo em telas largas, quebrando o layout previsto e alongando o caminho até o telefone.
- **Fix:** Adicionar `display: grid; grid-template-columns: 1.1fr 0.9fr; gap: var(--space-xl); align-items: start` em `.contact-grid` com breakpoint para 1 coluna ≤900px.
- **Suggested command:** `$impeccable layout contato`

**[P1] 12 module cards idênticos não contam "ecossistema integrado"**
- **Why it matters:** Viola o princípio #4 do PRODUCT.md; gestor vê lista de produtos, não sistema coeso. Cognitive load alto (12 itens no mesmo peso visual).
- **Fix:** Agrupar módulos por domínio (Tributário/Fiscal, Administração, Social, Dados/Portais), usar uma seção de diagrama ou faixa conectiva, variar densidade (destaque para 3-4 módulos âncora).
- **Suggested command:** `$impeccable shape módulos` then `$impeccable layout soluções`

**[P1] Imagery genérica enfraquece credibilidade institucional**
- **Why it matters:** Unsplash de sala de reunião startup + mãos em laptop não diferencia de qualquer govtech; decisor público busca sinais de solidez (clientes, equipe, telas reais do ERP).
- **Fix:** Substituir por fotos reais Libre, screenshots do produto com contexto municipal, ou ao mínimo busca stock específica ("servidor público atendendo cidadão em balcão", não "startup pitch").
- **Suggested command:** `$impeccable delight hero`

**[P2] Duas newsletters competindo na mesma página**
- **Why it matters:** Seção inline (Nome/Email/WhatsApp) + footer (Email) confunde qual formulário usar; duplica esforço cognitivo no meio do funil.
- **Fix:** Manter uma — provavelmente footer compacto — e transformar a seção inline em CTA de contato ou prova social.
- **Suggested command:** `$impeccable distill newsletter`

**[P2] Footer "Redes Sociais" são texto morto**
- **Why it matters:** `@libresolucoes` e "Libre Soluções" não linkam; Casey no mobile e Jordan esperam tap targets.
- **Fix:** Envolver em `<a href="...">` com ícones ou labels explícitos; LinkedIn/Facebook/Instagram conforme presença real.
- **Suggested command:** `$impeccable harden footer`

#### Persona Red Flags

**Jordan (First-Timer):** Hero empilha três parágrafos antes do CTA — não fica claro em 5s se deve ligar, preencher formulário ou explorar módulos. "Help Desk" abre site externo sem aviso de que sai do novo site. Newsletter inline pede WhatsApp obrigatório sem explicar por quê.

**Riley (Stress Tester):** `.contact-grid` sem grid no desktop é bug de layout verificável. Methodology grid força 2 colunas fixas para 7 cards — último item órfão em viewport médio. Dois formulários `data-form="newsletter"` vs `newsletter-footer` — submit mock não diferencia destinos.

**Casey (Mobile):** Drawer mobile slide sem overlay escurecido — conteúdo da página ainda visível/scrollável atrás. CTA primário no header some no fluxo longo até contato. 12 module cards = scroll extenso one-handed.

**Marcos (Prefeito — persona do projeto):** Nenhum logo de município cliente, case, número de implantações ou citação de secretário — só copy autoreferencial. Stock photo no hero não evoca "parceria de longo prazo com minha administração".

**Ana (Coordenadora de TI — persona do projeto):** Cards de módulo têm uma linha de descrição; sem link para detalhe, documentação ou integrações. BIMACHINE e Geoprocessamento merecem mais peso técnico do que card igual a Portais.

#### Minor Observations

- Hero `<img>` com `alt=""` — decorativo OK, mas perde SEO/a11y descritivo.
- Heading "Completo." isolado em uma palavra — dramático demais sem suporte visual.
- `methodology-grid` tem regra CSS duplicada (auto-fit sobrescrito por 1.1fr/0.9fr).
- Detector `single-font` é falso positivo — ignorar.
- Astro dev toolbar polui snapshot de a11y em dev (não produção).

#### Questions to Consider

- E se o hero tivesse **uma** promessa + CTA + prova (ex.: "desde 2014" + telefone clicável), e o restante do copy movesse para Empresa?
- Os 12 módulos precisam **todos** estar above the fold da solução, ou 4 âncoras + "ver ecossistema completo" reduziriam carga?
- Existe foto real de equipe/cliente/tela Libre que possa substituir stock **esta semana**, ou isso bloqueia launch?
