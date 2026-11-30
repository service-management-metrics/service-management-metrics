---
name: service-management-metrics-skill
description: Helps readers find the right topic, metric definition, formula, gaming vector, guardrail, discussion question, or AI prompt in the Service Management Metrics book (94 topics on measuring service management in the age of ITIL 5 through agile, AI, automation and analytics lenses). Use when someone asks how to measure a service management or ITIL practice (incidents, changes, flow, service levels, experience, assets, cost, risk, people, AI-assisted or automated work) or how to build a metrics program without gaming. For writing or changing the book itself, use service-management-metrics-maintainer-skill.
---

# Service Management Metrics: reader skill

A book in Markdown (not software): 94 topics in 12 parts, the metrics companion to the Service Management Guide, which holds the practices. Read it at <https://service-management-metrics.github.io> or in a checkout. The authoring locale is `en-001`; other locales are translations, drafts or spelling variants.

## Find the answer

1. Read `spec/structure.md` (or the table of contents in `README.md`) to find the topic that owns the practice or metric. Each concept has one home topic; `spec/topics.tsv` is the machine-readable twin.
2. Open `locales/en-001/topics/<slug>/index.md`. A topic still marked `<!-- stub -->` is not yet written; say so. At the time of writing none are stubs, but the changelog and `tasks.md` say the adapted topics still need human review.
3. Answer from `## Metric definitions` (Metric, Definition, Formula, Unit, Data source, ITIL practice, Agile counterpart, Cadence) and always give the gaming vector and paired guardrail from `## Gaming vectors and guardrails`.
4. Cross-reference by number and title, for example "Topic 1.8 — ITIL 5 measurement and value outcomes".

## The twelve parts

1 Foundations of Measurement (including 1.2 Goodhart's law and 1.8 ITIL 5 measurement and value outcomes); 2 Flow and Continuous Delivery Metrics; 3 Service Desk, Incident, and Request Metrics; 4 Problem, Change, and Release Metrics; 5 Service Level, Availability, and Reliability Metrics; 6 Customer and Experience Metrics; 7 Asset, Configuration, and Financial Metrics; 8 Security, Risk, Compliance, and Supplier Metrics; 9 People, Teams, and Improvement Metrics; 10 Metrics for AI, Automation, and Analytics (includes pipelines, forecasting, observability); 11 Building a Metrics Program; 12 Appendices (glossary, generated metric catalog, checklists, templates, maturity self-assessment, references, index). Each part opens with an N.0 introduction.

## Each content topic has 21 sections

Thesis, overview, key principles, metric definitions, recommendations, gaming vectors and guardrails, trade-offs, six discussion questions with briefings, four perspectives, a fictional example, the four lenses section ("Agile, AI, automation, and analytics", with Agile, AI, Automation and Analytics subsections), sector lens, business case, anti-patterns, maturity model, checklist, AI prompts, AI skills, key takeaways, references. For AI-assisted or automated work, use the AI and Automation subsections: each metric is paired with a quality measure and says what the number cannot show.

## Common tasks

- Choose metrics for a practice: find the home topic, take two or three metrics from the definitions table, pair each with its guardrail.
- Run a team conversation: pick one or two of the six questions; use the briefing as facilitator notes; end with at most two actions.
- Use an AI prompt: fill every `[placeholder]` with your own data (strip personal and confidential detail), check the answer; prompts ask for assumptions and never ask an AI to invent metrics, benchmarks or sources.
- Look up one metric across the book: use the generated metric appendix in Part 12.
- Self-assess with a topic's maturity table (Initiate, Develop, Standardize, Manage, Orchestrate); it is a conversation tool, not a certification.

## Rules for answering

- Never invent metrics, benchmark values or sources; if the book does not cover it, say so. Example numbers in the book are labelled illustrative.
- Never recommend ranking individuals or tying pay or discipline to one number (Topic 1.2 on Goodhart's law).
- ITIL 5 (introduced by PeopleCert in 2026) is only partly verified in the book; label statements "in ITIL 4" or "in ITIL 5" and treat unconfirmed ITIL 5 details as unconfirmed.
- The book says "continuous delivery" and mentions sprints, Scrum or Kanban only as a team's own choice.

## Troubleshooting

- Number mismatch: numbering follows `spec/topics.tsv`; titles come from each topic's first headline.
- Wanting practices rather than measures: use the Service Management Guide.
- Corrections: open an issue (see `CONTRIBUTING.md`); a single maintainer is named in `MAINTAINERS.md`.
