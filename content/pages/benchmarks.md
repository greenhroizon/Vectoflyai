---
title: AI benchmarks explained
seo: AI Benchmarks Explained: What Each Leaderboard Measures
description: What each major AI leaderboard measures, who leads it and how much weight to give the result.
updated: 2026-12-23
faq: Which AI benchmark is the most reliable? | None is reliable on its own. Independent labs that run every model under the same conditions are more useful than scores published by the developer. The best evidence is agreement between boards that work in different ways.
faq: What is the difference between a benchmark and a leaderboard? | A benchmark is a test. A leaderboard is a ranked list of results, which may come from one test, many tests or human votes.
faq: Do higher benchmark scores mean a better chatbot? | Not always. Capability tests check whether an answer is right. Preference boards check whether people like it. A model can do well on one and poorly on the other.
---
## Boards in our ranking

### Intelligence Index

**Run by Artificial Analysis.** The lab runs its own set of demanding tests on each model and combines them into one number. Because one team runs everything the same way, it is a fair basis for comparison. It also reports cost per task, time per task and time to first answer, which few others do.

**Read it for:** a broad view of capability. **Be careful with:** comparisons between versions of the index, because the tests change. Results shown here are from the version live in December 2026.

### Epoch Capabilities Index

**Run by Epoch AI.** Epoch links results from many different benchmarks onto one scale, so models that never sat the same test can still be compared. Think of it as working out how strong two chess players are by looking at the opponents they have in common.

**Read it for:** long-term trends. **Be careful with:** one or two points of difference, which can come down to which tests a model happened to take.

### Arena Text

**Run by Arena, formerly LMArena.** Visitors type a question, see two anonymous answers and pick the better one. Millions of votes become a rating.

**Read it for:** tone, clarity and helpfulness. **Be careful with:** factual accuracy. People cannot always tell when a confident answer is wrong.

### Arena WebDev

**Run by Arena.** Two models build the same web app, and people choose the result they prefer. In December 2026 it had the widest gap at the top of any board we follow.

**Read it for:** front-end work and prototypes. **Be careful with:** claims about large existing codebases, which it does not test.

### Arena Agent

**Run by Arena.** It rates models on longer jobs where they use tools and take several steps.

**Read it for:** automation projects. **Be careful with:** cost. The strongest settings can take a long time and use a lot of tokens.

## Other tests worth knowing

### METR time horizons

METR asks how long a job can be, measured in skilled human hours, before a model fails half the time. Its November 2026 report put the leading public models at around 40 hours, with very wide margins. We explain it in [METR's 40-hour result](/research/metr-40-hour-time-horizon).

### Terminal-Bench

Agents work in a command line to complete real technical tasks. The score belongs to the model and the agent software together, so the same model can score differently in two tools.

### Humanity's Last Exam

A large set of expert questions across many fields, written to be hard for AI. It mostly tests specialist knowledge.

### SWE-bench

Models fix real issues taken from open-source projects. It is closer to daily engineering than puzzle-style coding tests, though older versions are widely known and may have leaked into training data.

## How to read any benchmark

1. **Check who ran it.** A developer's own numbers may use settings you cannot buy.
2. **Check the date and version.** Scores from different versions cannot be compared.
3. **Look for a margin of error.** Without one, treat small gaps as ties.
4. **Ask what it leaves out.** Few tests cover privacy, reliability or whether the service stays available.
5. **Look for agreement.** One surprising score is a question. Three boards agreeing is evidence.
