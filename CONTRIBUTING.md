# Contributing / 共建指南

Thanks for your interest in contributing to Life Strategy OS.

## What to contribute

Good contributions improve one of these surfaces:

- clearer concepts or narrower claims;
- better models, counterexamples, or limitations;
- source-backed case studies;
- corrections to unsupported factual claims;
- templates that improve action and review;
- translations and glossary improvements;
- tooling, schema validation, or documentation site reliability.

## Theory corrections

When changing a theory document:

1. State what claim you are changing.
2. Explain why the current claim is too broad, weak, or unclear.
3. Prefer a narrower and more testable version.
4. Add counterexamples where useful.
5. Avoid turning one person's path into a universal rule.

## Case studies

When submitting a real-person case study:

- use `templates/case-study-card.md`;
- include public sources for factual claims;
- separate fact, interpretation, and inference;
- mark uncertainty instead of filling gaps;
- explain transferable mechanisms and non-transferable advantages;
- add ethical or historical caveats where needed;
- never treat structural influence as moral endorsement.

Use `data/cases/*.case.json` for machine-readable cases and validate them with:

```bash
pnpm validate:cases
```

## Sources

Preferred sources include primary documents, official records, public interviews, filings, academic
work, reliable long-form reporting, and independently verifiable artifacts.

Avoid unsupported rumors, unattributed screenshots, short-form summaries without source links, or
claims that cannot be checked.

## Local validation

```bash
pnpm install
pnpm format:check
pnpm typecheck
pnpm test
pnpm validate:cases
pnpm build
```

The full local gate is:

```bash
pnpm run ci
```

## Writing style

Preferred style:

- clear;
- restrained;
- evidence-aware;
- conceptually rigorous;
- readable to non-specialists.

Avoid:

- hype;
- guru language;
- generic motivation;
- success guarantees;
- credential denial;
- founder or political-personality worship;
- using theory to avoid concrete action.
