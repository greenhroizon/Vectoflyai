---
title: Everyone has a million tokens now. How much can you use?
seo: Million-Token Context Windows: What They Can and Can't Do
description: Thirty-two of the 34 models with a published window accept a million tokens. The size has stopped being a selling point, but the cost has not.
date: 2026-12-23
order: 17
topic: guides
alt: A wall of tiny lines with one highlighted
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Context windows, read 23 December 2026
source: OpenRouter model catalogue | https://openrouter.ai/api/v1/models | Context and output limits, read 23 December 2026
source: Shorter Sequences, Faster Models | https://arxiv.org/abs/2612.02368 | We worked from a published summary of this paper
source: Knowing Where Is Not Enough (InSite-Bench) | https://arxiv.org/abs/2612.02456 | We worked from a published summary of this paper
faq: How many pages is one million tokens? | About 750,000 English words, or roughly 1,500 single-spaced pages. Code, tables and many other languages use more tokens for the same content.
faq: Does a bigger context window mean a better memory? | No. The window is what the model can look at during one request. It does not remember anything afterwards unless the app sends it again.
---
Not long ago, a million-token context window was a headline feature. In our December data, 34 models have a published window. Thirty-two of them accept a million tokens or more. The exceptions are Qwen4 Max, just short at 984,000, and Grok 4.7 at 500,000.

At the other end, [SubQ Savant 1.5](/models/subq-savant-1-5) lists four million.

When nearly everyone offers the same number, it no longer helps you choose. The useful questions are what it costs to fill the window, and how well the model uses what is in it.

## The price of filling it

Every request pays for everything you send. This is the input cost of a single request that uses the full million tokens.

{{bars Input cost of one million-token request | $ | DeepSeek V4.1 Flash 1214=0.019, Claude Haiku 5.5=0.10, MiniMax M4=0.80, Gemini Helium=1.50, Claude Sonnet 5.6=2, Claude Opus 5.6=4, GPT-6.3 Astra=8}}

One request at $4 sounds fine. A 20-question conversation about the same documents sends them 20 times, which comes to $80 before any answers. Caching can cut this a great deal, because providers usually charge less for text they have just seen. Check that it applies to you before you build around it.

## The window is not the same as attention

A long window means the text fits. It does not guarantee that the model will find the one sentence that matters, or connect page 12 with page 900.

A December paper introduces a test called InSite-Bench, with 802 tasks for AI agents that search for information. It separates two skills: finding the right source, and getting the evidence out of it once found. The title sums up the distinction: *Knowing Where Is Not Enough*. The same applies to a long document. Having the right page in view is only the first half.

> A model with the whole library open in front of it can still quote the wrong book.

## Output is the tighter limit

Models can read far more than they can write. In the OpenRouter catalogue, Claude Opus 5.6 and GPT-6.3 Astra list a maximum output of 128,000 tokens, and [Gemini Helium](/models/gemini-helium) lists 65,536. Some others list much larger limits.

If your job is to translate or rewrite a very long text, the output limit is the one to check. You will probably need to work in sections.

## Four ways to use long context well

**Put the question last.** Give the documents first, then the instruction. The request is easier to act on when it sits right next to where the answer begins.

**Ask for quotes first.** "List the passages that bear on this question, with page numbers, then answer." You get something you can check, and the model has to look before it writes.

**Label everything.** Give each document a name and a date. "The March contract" beats "the document above".

**Leave out what you do not need.** Irrelevant pages cost money and add chances for confusion. Ten relevant pages usually beat a thousand mixed ones.

## Long context or search?

| Situation | Better choice |
|---|---|
| One long contract, many questions | Long context, with caching |
| Thousands of documents, narrow questions | Search first, then send the best matches |
| A whole codebase you want explained | Long context, if it fits |
| Facts that change daily | Search |
| Comparing two full reports | Long context |

Many good systems do both. Search narrows ten thousand pages to fifty, and long context lets the model read all fifty properly.

## Where research is heading

There is also work on shrinking the problem. A December paper by Marc Neumann proposes passing fewer tokens through the network instead of making each one cheaper to process, and presents this as something that can be combined with existing speed-ups. If ideas like that pay off, long requests could become cheaper without the advertised number changing at all.

Until then, treat a million tokens as a limit, not a target. The best prompt is the shortest one that contains everything the answer needs.
