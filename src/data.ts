export type Focus = 'frontend' | 'product' | 'platform'

export const focusAreas: Array<{ id: Focus; title: string; blurb: string }> = [
  {
    id: 'frontend',
    title: 'Frontend craft',
    blurb: 'Interfaces with nuance: design systems, accessibility, and shipping polish quickly.',
  },
  {
    id: 'product',
    title: 'Product outcomes',
    blurb: 'Hypothesis to launch: tight loops with PM/design, instrumentation, and experiment velocity.',
  },
  {
    id: 'platform',
    title: 'Platform & quality',
    blurb: 'Guardrails that free teams: performance budgets, DX automation, and resilient releases.',
  },
]

export const projects = [
  {
    title: 'Design System Accelerator',
    focus: 'frontend' as Focus,
    summary:
      'Unified a fragmented UI kit into a composable system with theme tokens, live playgrounds, and story-driven docs.',
    tags: ['React 19', 'Vite', 'Storybook', 'Design tokens'],
    metrics: ['98+ Lighthouse UI perf', 'Cut build time by 22%', 'Zero a11y blockers in audits'],
    link: 'https://example.com/design-system',
  },
  {
    title: 'Performance Sprint Kit',
    focus: 'frontend' as Focus,
    summary:
      'A lightweight toolkit for performance triage: RUM dashboards, perf budgets, and guardrails wired into CI.',
    tags: ['Web vitals', 'Perf budgets', 'CI automation', 'Edge'],
    metrics: ['28% lighter initial payload', 'TTI under 2s globally', 'Perf regressions blocked pre-merge'],
    link: 'https://example.com/performance',
  },
  {
    title: 'Experiment Platform',
    focus: 'product' as Focus,
    summary:
      'Built an experimentation layer with feature flags, guardrail metrics, and opinionated launch templates for PMs.',
    tags: ['TypeScript', 'Feature flags', 'Analytics', 'Growth'],
    metrics: ['3x faster launch cadence', 'Lifted activation by 11%', 'Single config for rollouts'],
    link: 'https://example.com/experiments',
  },
  {
    title: 'Reliability Command Center',
    focus: 'platform' as Focus,
    summary:
      'Shipped an SLO and release health dashboard with alert routing, runbooks, and on-call ready views.',
    tags: ['Observability', 'SLOs', 'Dashboards', 'Playbooks'],
    metrics: ['Reduced noisy alerts by 40%', 'MTTR down to <30m', 'One-click incident briefs'],
    link: 'https://example.com/reliability',
  },
  {
    title: 'Release Confidence Rail',
    focus: 'platform' as Focus,
    summary:
      'Progressive delivery lane with feature flags, canaries, and post-release snapshots sent to the right owners.',
    tags: ['Progressive delivery', 'DX', 'Observability', 'Playwright'],
    metrics: ['Rollback time to 2m', 'Canary coverage to 70%', 'Release notes auto-generated'],
    link: 'https://example.com/release-rail',
  },
  {
    title: 'Job Market Uplift Kit',
    focus: 'product' as Focus,
    summary:
      'A personal marketing tool: portfolio CMS, tailored outreach snippets, and auto-generated interview prep packs.',
    tags: ['Next steps', 'Automation', 'Content', 'Personal brand'],
    metrics: ['Saved 5h/week on outreach', 'Consistent tailored profiles', 'SEO-ready content'],
    link: 'https://example.com/uplift',
  },
]

export const experiences = [
  {
    company: 'Northwind Labs',
    role: 'Senior Frontend Engineer',
    period: '2022 — Present',
    impact: [
      'Led the design system rebuild; partnered with design to create tokens, archetype templates, and a governance model.',
      'Implemented performance budgets and bundle diagnostics in CI, trimming initial payloads by 28%.',
      'Mentored 4 engineers; set up pairing sessions, review checklists, and a promotion-ready work log habit.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Playwright'],
  },
  {
    company: 'Acme Growth',
    role: 'Product Engineer',
    period: '2020 — 2022',
    impact: [
      'Delivered growth experiments with analytics-first defaults and automated ramp/rollback rules.',
      'Built a customer insights wall with session replays, funnel drop-offs, and quick triage tags.',
      'Partnered with sales to ship a guided trial experience that increased PQLs by 14%.',
    ],
    stack: ['React', 'Node', 'Postgres', 'Segment'],
  },
]

export const skillAreas = [
  {
    title: 'Frontend depth',
    items: ['React 19 / Suspense', 'TypeScript rigor', 'Design systems', 'Accessibility AA+', 'Micro-interactions'],
  },
  {
    title: 'Product thinking',
    items: ['Hypothesis writing', 'Experiment design', 'Impact instrumentation', 'Story mapping', 'Outcome narratives'],
  },
  {
    title: 'Platform & quality',
    items: ['CI/CD guardrails', 'Observability', 'Progressive delivery', 'Testing strategy', 'Perf budgets'],
  },
  {
    title: 'Collaboration',
    items: ['Workshop facilitation', 'PR mentoring', 'Docs that unblock', 'Stakeholder comms', 'Roadmap clarity'],
  },
]

export const signals = [
  { label: 'Outcomes', value: '+11% activation lift', detail: 'through structured experiments and guardrails' },
  { label: 'Speed', value: '3x launch cadence', detail: 'with templates, flags, and self-serve rails' },
  { label: 'Quality', value: '98+ Lighthouse', detail: 'accessibility + performance enforced in CI' },
]

export const playbooks = [
  {
    title: 'Path to impact',
    steps: ['Frame the bet with PM/design', 'Ship a smallest-valuable version', 'Instrument, learn, and iterate'],
  },
  {
    title: 'Quality without slowdown',
    steps: ['Define budgets + checklists', 'Automate into CI previews', 'Pair and coach for consistency'],
  },
  {
    title: 'Visibility and trust',
    steps: ['Narrate trade-offs early', 'Share demos weekly', 'Keep a work log for promotion-ready artifacts'],
  },
]
