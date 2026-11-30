---
name: service-management-metrics-maintainer-skill
description: Helps maintainers and agents write, review, rename, translate or publish Service Management Metrics topics against the spec — the 21-section template with the four lenses, hard rules, manifest, locale tooling, quality gates (bin/check), and site publishing. Use when drafting or editing a topic, changing structure, adding a locale, running the gates, or deploying the site. For reading or applying the book's content, use service-management-metrics-skill.
---

# Service Management Metrics: maintainer skill

A book, not a website: 94 Markdown topics in 12 parts on measuring service management in the age of ITIL 5, plus translated locales and a SvelteKit site in `service-management-metrics.github.io/` that only renders the book. Scaffolded from Agile ITIL Metrics; spec-driven; single maintainer (`MAINTAINERS.md`, `GOVERNANCE.md`).

## Read first

1. `spec/index.md` (governing spec, golden rules, "The four lenses and ITIL 5"), then `spec/structure.md` with `spec/topics.tsv`, `spec/topic-template.md`, `spec/conventions.md`, `spec/maturity-model.md`, `spec/locales.md`, `spec/roadmap.md`. The spec wins over any file.
2. `AGENTS.md` (`CLAUDE.md` points to it), `STYLE_GUIDE.md`, `tasks.md`, `AI_STATEMENT.md`, `CONTRIBUTING.md`.

## Layout

- `locales/en-001/topics/<slug>/`: `index.md`, `README.md -> index.md` (relative symlink), immutable `.locale-peer-id`. `en-001` is hand-authored; `en-us`, `en-gb`, `en-gb-oxendict` are derived by `bin/localize`; translated locales (for example zh-cn, hi-in, ar-001, bn-001, de-001, es-001, fr-001, ja-jp, ko-kr, pt-001, ru-001, sv-se, vi-vn) carry `locale.json`, terminology and titled topics with en-001 peer ids; others are sibling-copy drafts.
- `skills/`: the two original skills plus copied topic skills (for example `postmortem`, `runbook`, `service-level-agreement`, `itil-5`). Update only the two `service-management-metrics*-skill` directories when refreshing skills.
- `spec/`, `docs/audits/`, `audits/`, `_sources/`, `llms.txt`, `llms.json`, `sitemap.xml`, `sitemaps/`, and the public-repo files (`GOVERNANCE.md`, `SECURITY.md`, `CODEOWNERS`, `CHANGELOG.md`, `NEWS.md`, `RFC.md`, `INSTALL.md`, `BENCHMARKS.md`, `COMPARISONS.md`).
- `bin/`: `check`, `scaffold`, `build-readme`, `build-llms`, `localize`, `build-locale-files`, `build-appendix-metrics`, `build-appendix-references`, `build-appendix-index`, per-locale `build-appendices-<locale>`, `deploy-site`, `publish`.

## Hard rules

No em-dashes (U+2014) and no stock LLM phrasing. Template exactly. Never invent sources, URLs, figures, benchmarks or quotations. Every metric has a gaming vector and a guardrail; metrics describe teams and never rank individuals. Verify every Wikipedia link (repeated in references). Cross-references carry number and title. Fictional examples, illustrative numbers labelled. ITIL 5 claims verified from peoplecert.org or flagged; label ITIL 4 and ITIL 5 statements separately. Every metric for AI-assisted or automated work is paired with a quality measure and says what it cannot show. Never write "agile delivery"; sprint/Scrum/Kanban only in conditional "if your team chooses to use ..." sentences. One writer per file.

## Write one topic

1. Read the topic's scope in `spec/structure.md`, the matching Service Management Guide topic (`~/git/service-management-guide/service-management-guide`) and any Software Engineering Metrics topic; summarize and cite.
2. Replace the stub or edit `locales/en-001/topics/<slug>/index.md` using the 21 sections in order (`spec/topic-template.md`); the lenses section has Agile, AI, Automation and Analytics subsections.
3. `bin/check --links`; fix everything. `bin/build-readme`; tick `tasks.md`; update `CHANGELOG.md`. Regenerate appendices 12.2, 12.6, 12.7 with `bin/build-appendix-metrics`, `bin/build-appendix-references`, `bin/build-appendix-index`.
4. Commit one logical change at a time with the harness `Co-Authored-By` trailer.

## Structure, locales, gates

```
bin/check [--strict] [--links]     # strict fails on stubs; links resolves Wikipedia (network)
bin/scaffold                       # create missing stubs from the manifest, never overwrites
bin/localize [--check]             # derived English variants
bin/build-locale-files [locale]    # locale index.md, symlinks, peer ids, sitemap.xml
bin/build-appendices-<locale>      # regenerate that locale's generated appendices
bin/build-llms                     # llms.txt / llms.json
```

Structure change: edit `spec/structure.md` and `spec/topics.tsv` together, then `bin/scaffold`, `bin/build-readme`, `bin/check`, refresh glossary, index and `llms.*`.

Publish the site: `bin/deploy-site` (subtree push to the `site` remote; `--dry-run`) or `bin/publish [--dry-run]` (subtree split pushed to the site repo URL, `SITE_REMOTE` overrides, merges a diverged remote tip first). Site code uses pnpm. Never push to the site repo directly.

## Pitfalls and open items

- `tasks.md` still lists open items: verify `_sources/research-notes.md`, human review of topics adapted from Agile ITIL Metrics, re-verify ITIL 5 statements on peoplecert.org before release, and fluent-speaker reviews of machine-drafted locales. `CHANGELOG.md` "Unreleased" still describes a scaffold with no topic written; it is stale against `tasks.md`.
- Two publish scripts (`deploy-site`, `publish`) overlap; check which the maintainer currently uses.
- `.locale-peer-id` files are immutable; derived locales are overwritten by `bin/localize`.
- Check `git status` before editing; uncommitted work is common.
