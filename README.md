# Life Strategy OS

An open framework for personal strategy, agency, structural positioning, verifiable work, and
iterative bets in an uncertain age.

[中文说明](./README.zh-CN.md)

> Stop treating life as a single exam. Start treating it as a long-term system of judgment, assets,
> structural positioning, and iterative bets.
>
> 拒绝低质量消耗，进入高密度结构洞；用作品替代解释，用信用替代焦虑，用持续押注替代命运感。

## What it is

Life Strategy OS is a GitHub-native knowledge system for thinking about personal strategy. It
organizes a set of concepts that are often scattered across education, startups, technology,
management, sociology, public history, and career mentoring:

- how to read era-level shifts without turning them into slogans;
- how to understand education as a signal without making it destiny;
- how to build post-credential credibility through verifiable work;
- how to find structural holes between systems that do not fully understand each other;
- how to design bets that create reusable assets even when they fail;
- how to review decisions with evidence instead of mood.

This framework improves decision quality; it does not guarantee outcomes.

## What it is not

Life Strategy OS is not:

- a success guarantee;
- a credential-denial manifesto;
- a get-rich system;
- startup propaganda;
- founder, billionaire, or political-personality worship;
- therapy;
- financial, legal, medical, or investment advice;
- a reason to make reckless all-in decisions;
- an excuse to replace real delivery with grand language.

Life Strategy OS is an educational and reflective framework. It is designed to improve the quality
of thinking, positioning, action, and review.

## Why this exists

Schools often teach people how to solve bounded problems inside existing rules. They rarely teach
people how to inspect the rules, choose a battlefield, build credible work, enter high-density
environments, organize trust, or preserve optionality after failure.

This repository turns those questions into reusable documents, templates, schemas, and small tools.
It is intentionally open to critique because personal strategy becomes more useful when its
assumptions can be inspected.

## Core idea

```text
Long-term compounding = direction correctness
                      × asset accumulation rate
                      × structural-hole position
                      × iterative betting ability
                      × time
```

The operating loop is:

```text
Observe → Model → Position → Bet → Build → Validate → Compound → Review
```

## Quick start

```bash
pnpm install
pnpm run ci
pnpm dev
```

If you want to use the framework before running the docs site:

1. Read [README.zh-CN.md](./README.zh-CN.md) or [docs/en/index.md](./docs/en/index.md).
2. Read the Chinese core docs in [docs/zh-CN](./docs/zh-CN).
3. Copy [templates/personal-okr.md](./templates/personal-okr.md) and fill it out.
4. Record one concrete bet with [templates/bet-log.md](./templates/bet-log.md).
5. Validate any OSINT case files with `pnpm validate:cases`.

## Repository structure

```text
.
├── .github/                 # CI, GitHub Pages, issue templates, PR template
├── data/                    # Sample scorecards and case JSON files
├── docs/                    # VitePress documentation site
├── schemas/                 # JSON Schema for case studies
├── scripts/                 # Case validation and index generation
├── src/                     # TypeScript scoring model
├── templates/               # Personal strategy and case-study templates
├── tests/                   # Vitest tests
├── README.md
├── README.zh-CN.md
├── CONTRIBUTING.md
├── ROADMAP.md
├── LICENSE
└── LICENSE-CONTENT.md
```

## Core models

- Six first principles for strategy under uncertainty.
- Life Strategy OS loop: Observe, Model, Position, Bet, Build, Validate, Compound, Review.
- Credential decomposition: selection signal, peer density, information flow, referral network, and
  default trust.
- Structural-hole model: translating value between systems that do not understand each other.
- Work credit model: artifacts, users, evidence, and time-stamped delivery.
- Fallback model: success enters the next level; failure leaves reusable assets.
- OSINT scorecard model:

```text
OS Score = 2E + 3B + 3H + 3A + 3N + 2C + 2I + 2S
```

The scorecard is heuristic. It is not a moral ranking or scientific measurement.

## Templates

- [Bet log](./templates/bet-log.md)
- [Case study card](./templates/case-study-card.md)
- [Decision journal](./templates/decision-journal.md)
- [Personal OKR](./templates/personal-okr.md)
- [Structural-hole map](./templates/structural-hole-map.md)
- [Weekly review](./templates/weekly-review.md)

## Case study method

Case studies must be evidence-aware. They should separate facts, interpretation, and inference;
include sources for real-person claims; mark uncertainty; and distinguish transferable mechanisms
from non-transferable advantages.

Political or historically sensitive cases must include ethical and historical caveats. Analysis of
structural influence is not moral endorsement.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md). Useful contributions improve precision, evidence quality,
templates, counterexamples, case-study rigor, translations, or tooling.

## License

This repository uses a dual-license model:

- Code, scripts, schemas, and tooling: [MIT License](./LICENSE).
- Documentation, theory, templates, and educational content: [CC BY 4.0](./LICENSE-CONTENT.md).

## Disclaimer

Life Strategy OS is an educational and reflective framework. It is not financial advice, legal
advice, medical advice, therapy, career guarantee, or startup guarantee. It does not promise
success.
