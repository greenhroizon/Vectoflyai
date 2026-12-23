---
title: How far behind are open-weight models? It depends on the ruler
seo: Open-Weight vs Closed AI Models: The Gap in December 2026
description: On one index, the best open-weight models trail by 22 points. On another, they match closed models from three to six months earlier.
date: 2026-12-23
order: 16
topic: rankings
alt: Two climbing paths, the second following the first a few steps behind
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores and cost per task, read 23 December 2026
source: LLM Leaders | https://llmleaders.win/ | Epoch index values and release months, read 23 December 2026
source: CollectiveBrain AI leaderboard | https://collectivebrain.de/en/ai-leaderboard/ | Which models are listed as self-hostable, read 23 December 2026
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the WebDev board of 22 December 2026
faq: Which open-weight model is best? | Kimi K3.1 Pro, Kimi K3.2 Flash and MiniMax M4 tie at 43 on the Intelligence Index. Kimi K3.2 Flash has the best Arena WebDev result of the three we could confirm.
faq: Is running an open-weight model cheaper than using an API? | Only at steady, high volume. You pay for the hardware whether or not it is busy. For occasional use, an API that serves the same model is normally cheaper.
---
Open-weight models can be downloaded and run on your own machines. Closed models can only be rented. The question that decides many projects is what you give up by choosing the first kind.

There is no single answer, because the size of the gap depends on how you measure it.

## Ruler one: raw score

Three models that we could confirm as self-hostable share the best open-weight result on the Intelligence Index.

{{bars Intelligence Index, best closed and best open-weight models | - | Claude Opus 5.6 (closed)=65, GPT-6.3 Astra (closed)=61, Gemini 4 Neon (closed)=59, Kimi K3.1 Pro (open)=43, Kimi K3.2 Flash (open)=43, MiniMax M4 (open)=43}}

A 22-point gap is large. [GPT-6.1 Terra](/models/gpt-6-1-terra), a budget closed model at $1 in and $5 out, scores 47. On this ruler, the best open-weight models sit just below the cheap end of the closed range.

## Ruler two: time

Epoch's Capabilities Index lets us ask a different question. When did closed models score what the best open-weight model scores now?

| Model | Type | Released | Epoch index |
|---|---|---|---:|
| Claude Opus 4.8 | Closed | May 2026 | 160 |
| GPT-5.6 Terra | Closed | July 2026 | 161 |
| **Kimi K3.1 Pro** | Open weights | October 2026 | 161 |
| GPT-5.6 Sol | Closed | July 2026 | 163 |
| Claude Fable 5 | Closed | June 2026 | 164 |

[Kimi K3.1 Pro](/models/kimi-k3-1-pro) arrived in October with a score that closed models had reached between about April and July. That is a delay of three to six months.

> Measured in points, the gap looks like a canyon. Measured in months, it looks like a season.

Both descriptions are true. The frontier is moving so quickly that a few months of delay turns into a lot of points.

## Ruler three: a specific job

Averages hide strengths. On Arena WebDev, [Kimi K3.2 Flash](/models/kimi-k3-2-flash) scored 1,776 and took fifth place, ahead of GPT-6 Astra, Gemini 4 Neon and Gemini 4 Carbon. If your work is building web pages, the penalty for choosing open weights could be close to nothing.

This is the ruler that matters most. You do not need the best model in general. You need one that is good enough at your task.

## What you pay per task

| Model | Cost per task | Minutes per task | Index score |
|---|---:|---:|---:|
| Kimi K3.2 Flash | $1.54 | not listed | 43 |
| MiniMax M4 | $1.91 | 32.0 | 43 |
| Kimi K3.1 Pro | $4.59 | 40.5 | 43 |
| GPT-6.1 Terra (closed) | $1.08 | 17.3 | 47 |
| GPT-6.2 Sol (closed) | $1.14 | 11.5 | 54 |

This result surprises people. Through an API, the efficient closed models are cheaper *and* better on this test. If your only reason to use open weights is price, the case is weaker than it used to be.

## Good reasons to choose open weights anyway

**Control of data.** Nothing leaves your building. For health, legal and government work, that can settle the matter.

**Stability.** A downloaded model does not change or get retired. A rented one can be withdrawn with a few months' notice.

**Customisation.** You can train it further on your own material.

**Independence.** You can switch hosting companies without switching models.

## Two cautions

**Read the licence.** "Open weights" does not mean "do as you like". Some licences limit commercial use, large user numbers or certain industries. In our tables, "Check licence" means we have not confirmed the terms.

**Count the whole cost.** The strongest open-weight models are large and need serious hardware, plus someone to keep it running. Smaller versions are easier to run, but they will not match the scores above.

## Our reading

Choose open weights when you need control, and be glad that the quality is now good enough for a great deal of real work. Choose closed models when you need the highest score, or the lowest cost for a mid-level one. Many teams will use both: open weights for sensitive or routine jobs, and a closed model for the hard ones.
