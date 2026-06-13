# Life Strategy OS

![Life Strategy OS hero cover](./assets/hero-hacker-growth.png)

An open-source operating manual for personal strategy, structural positioning, verifiable work, and
compounding bets in an uncertain age.

[中文说明](./README.zh-CN.md)

> Stop treating life as a single exam. Start treating it as a long-term system of judgment, assets,
> structural positioning, and iterative bets.
>
> 拒绝低质量消耗，进入高密度结构洞；用作品替代解释，用信用替代焦虑，用持续押注替代命运感。

## The hook

Most personal-growth advice optimizes motivation. Life Strategy OS optimizes the loop that keeps you
useful under uncertainty:

```text
observe change -> model leverage -> choose a position -> make a bet
-> ship proof -> validate in public -> compound assets -> review reality
```

It is built for people who want to turn effort into durable assets: builders, students on
non-standard paths, early founders, AI operators, product people, researchers, mentors, and anyone
trying to build post-credential credibility through work.

## What changes after 10 minutes?

You should leave this README with three things:

- a sharper vocabulary for reading your current battlefield;
- one reusable template for your next decision, bet, or weekly review;
- one scoring model for analyzing public cases without worship or cheap certainty.

This framework improves decision quality; it does not guarantee outcomes.

## The growth loop

Life Strategy OS treats personal strategy like a growth system:

| Growth question              | Strategy translation                             | Repository surface                                      |
| ---------------------------- | ------------------------------------------------ | ------------------------------------------------------- |
| Where does signal come from? | Observe era shifts and high-density fields       | [First principles](./docs/zh-CN/01-first-principles.md) |
| Why would anyone trust you?  | Build work credit instead of explaining yourself | [Core models](./docs/zh-CN/03-core-models.md)           |
| What loop compounds?         | Ship, validate, retain assets, review            | [Operating system](./docs/zh-CN/02-operating-system.md) |
| What survives failure?       | Design fallback before the bet starts            | [Fallback design](./docs/zh-CN/06-fallback-design.md)   |
| How do we avoid mythology?   | Separate facts, interpretation, and inference    | [Case method](./docs/zh-CN/05-case-study-method.md)     |

## What it is

Life Strategy OS is a GitHub-native knowledge system for thinking about personal strategy. It
organizes concepts that are often scattered across education, startups, technology, management,
sociology, public history, and career mentoring:

- how to read era-level shifts without turning them into slogans;
- how to understand education as a signal without making it destiny;
- how to build post-credential credibility through verifiable work;
- how to find structural holes between systems that do not fully understand each other;
- how to design bets that create reusable assets even when they fail;
- how to review decisions with evidence instead of mood.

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

## Why it exists

Schools often teach people how to solve bounded problems inside existing rules. They rarely teach
people how to inspect the rules, choose a battlefield, build credible work, enter high-density
environments, organize trust, or preserve optionality after failure.

This repository turns those questions into reusable documents, templates, schemas, and small tools.
It is intentionally open to critique because personal strategy becomes more useful when its
assumptions can be inspected.

## Core idea in one screen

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

## Quick activation

```bash
pnpm install
pnpm run ci
pnpm dev
```

If you want to use the framework before running the docs site:

1. Read the [manifesto](./docs/zh-CN/00-manifesto.md) or the [English entry](./docs/en/index.md).
2. Fill out [personal-okr.md](./templates/personal-okr.md).
3. Map one structural hole with [structural-hole-map.md](./templates/structural-hole-map.md).
4. Record one concrete bet with [bet-log.md](./templates/bet-log.md).
5. Review it next week with [weekly-review.md](./templates/weekly-review.md).

## Choose your entry point

| If you are trying to...                      | Start here                                              |
| -------------------------------------------- | ------------------------------------------------------- |
| stop vague effort and choose a battlefield   | [First principles](./docs/zh-CN/01-first-principles.md) |
| turn work into visible proof                 | [Core models](./docs/zh-CN/03-core-models.md)           |
| design a bet without self-destructive all-in | [Bet log](./templates/bet-log.md)                       |
| make failure leave assets                    | [Fallback design](./docs/zh-CN/06-fallback-design.md)   |
| study public figures without worship         | [Case study card](./templates/case-study-card.md)       |
| build a quarterly personal strategy system   | [Personal OKR](./templates/personal-okr.md)             |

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

## Templates as growth artifacts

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

This project should improve like an open-source growth system:

- sharpen a concept;
- add a counterexample;
- contribute a source-backed case;
- improve a template;
- tighten a schema or validation script;
- translate a useful section.

Start with [CONTRIBUTING.md](./CONTRIBUTING.md). Useful contributions improve precision, evidence
quality, templates, counterexamples, case-study rigor, translations, or tooling.

## License

This repository uses a dual-license model:

- Code, scripts, schemas, and tooling: [MIT License](./LICENSE).
- Documentation, theory, templates, and educational content: [CC BY 4.0](./LICENSE-CONTENT.md).

## Disclaimer

Life Strategy OS is an educational and reflective framework. It is not financial advice, legal
advice, medical advice, therapy, career guarantee, or startup guarantee. It does not promise
success.
