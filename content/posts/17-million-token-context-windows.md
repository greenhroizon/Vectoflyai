---
title: Everyone has a million tokens now. How much can you use?
seo: Million-Token Context Windows: What They Can and Can't Do
date: 2026-12-23
updated: 2026-12-25
note: Corrected on 25 December. We first showed a reseller's price for DeepSeek V4.1 Flash. The chart now uses DeepSeek's own off-peak price of $0.15.
order: 17
topic: guides
alt: A wall of tiny lines with one highlighted
faq: How many pages is one million tokens? | About 750,000 English words, or roughly 1,500 single-spaced pages. Code, tables and many other languages use more tokens for the same content.
faq: Does a bigger context window mean a better memory? | No. The window is what the model can look at during one request. It does not remember anything afterwards unless the app sends it again.
description: Thirty-two of the 34 models with a published window accept a million tokens. The size has stopped being a selling point, but the cost has not.
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Context windows, read 23 December 2026
source: OpenRouter model catalogue | https://openrouter.ai/api/v1/models | Context and output limits, read 23 December 2026
source: Knowing Where Is Not Enough (InSite-Bench) | https://arxiv.org/abs/2612.02456 | Read in full
source: Shorter Sequences, Faster Models | https://arxiv.org/abs/2612.02368 | We worked from a published summary of this paper
---
A million tokens is about 750,000 words. *War and Peace* fits comfortably, with room to spare. Not so long ago, a model that could take in that much at once was front-page news in the industry.

In our December data, 34 models have a published context window, meaning the amount of text they can consider in one go. Thirty-two of them accept a million tokens or more. The exceptions are Qwen4 Max, which stops just short at 984,000, and Grok 4.7 at half a million. At the far end sits [SubQ Savant 1.5](/models/subq-savant-1-5), which lists four million.

When almost everybody offers the same thing, it stops being a reason to choose. What's left are two better questions, which are what it costs to use all that room and whether the model can find anything in it.

## The meter is always running

You pay for everything you send, every time you send it. This is the price of a single request that fills a million-token window, before the model has written a word in reply.

{{bars Input cost of one million-token request | $ | Claude Haiku 5.5=0.10, DeepSeek V4.1 Flash 1214=0.15, MiniMax M4=0.80, Gemini Helium=1.50, Claude Sonnet 5.6=2, Claude Opus 5.6=4, GPT-6.3 Astra=8}}

Four dollars for a question to Opus 5.6 doesn't sound outrageous. But a conversation isn't one request. Each time you ask a follow-up, the whole lot normally goes back again. Twenty questions about the same stack of documents would come to $80.

Most providers offer a discount for text they've seen recently, called prompt caching, and it can bring that figure down a long way. It has rules. The text usually has to be identical from the start, and the discount expires after a while. If you're planning something that leans on long documents, read those rules before you build it, because they'll shape your costs more than the choice of model.

You can also see from the chart how wide the range is. The same million tokens costs ten cents on Claude Haiku 5.5 and eight dollars on GPT-6.3 Astra. If the job is simply to go through a mountain of text looking for something, it's worth asking whether you need the expensive reader.

## Having it in view isn't the same as seeing it

There's a difference between a document fitting in the window and a model making good use of it. A student with every book open on the desk can still quote from the wrong one.

A December benchmark called InSite-Bench gives a nice illustration, although it deals with websites and not with long prompts. The researchers, from the Hong Kong University of Science and Technology, noticed that AI agents often reach the right page and then fail to get the right fact out of it. So they built 802 tasks in which the location is already known. The agent is handed the address and has to extract the evidence.

The best models managed it about 87% of the time. That's good. It also means that roughly one time in eight, a leading system standing in front of the right source came away with the wrong answer.

The authors list the ways it went wrong, and anyone who has worked with long documents will nod along. The model picks a chart that looks right and isn't. It drops one of the conditions in the question. It copies a figure and loses track of which year it belonged to. It sees part of a table and assumes that's all of it. Best of all, it double-checks its answer by going back to the same wrong place, and reports that the result has been verified.

None of those is fixed by a larger window. A few are probably made worse by one.

## The limit people forget

Everybody advertises how much a model can read. Fewer mention how much it can write.

In the OpenRouter catalogue, Claude Opus 5.6 and GPT-6.3 Astra both list a maximum output of 128,000 tokens, and [Gemini Helium](/models/gemini-helium) lists 65,536. Some others go much higher. That's still a great deal of text, but it's a fraction of the input limit, and hidden reasoning generally counts towards it as well.

If you want a summary, you'll never notice. If you want to translate a book, or rewrite a large codebase, it's the only number that matters. You'll have to work in sections, and you'll need a plan for keeping names and terms consistent from one to the next. Making a glossary first and sending it along with each section is a simple approach that works.

## Getting more out of a long prompt

A few habits help, and they cost nothing.

Put your question at the end. Give the model the documents first, then tell it what you want, so that the instruction is the freshest thing in view when it starts to answer.

Ask for the evidence before the conclusion. A request like "list the passages that bear on this, with page numbers, then answer" does two jobs. It makes the model go and look, and it gives you something you can check in a couple of minutes.

Label things. If you're sending four contracts, give each a name and a date at the top, and use those names in your question. "Compare the notice periods in the March and June agreements" leaves far less room for confusion than "compare the documents above".

Most of all, leave things out. It's very tempting to send everything, since it fits. Every irrelevant page costs money and gives the model another chance to pick up the wrong figure. If you can narrow a thousand pages down to the thirty that matter, you'll usually get a cheaper and a better answer.

## Read it all, or search first?

That last point leads to a design choice that comes up constantly. When you have a lot of material, should you give the model everything, or search for the relevant parts and send only those?

| Situation | Better choice |
|---|---|
| One long contract, many questions | Long context, with caching |
| Thousands of documents, narrow questions | Search first, then send the best matches |
| A whole codebase you want explained | Long context, if it fits |
| Facts that change daily | Search |
| Comparing two full reports | Long context |

The rule of thumb we'd offer is to think about how the answer is spread out. If it's likely to sit in one or two places, search will find them faster and more cheaply. If it depends on the whole, as in "does this report contradict itself?", there's no substitute for reading it through.

Search has a weakness of its own, which is that it can only return what it finds. If the crucial paragraph uses a different word from your query, it might never reach the model, and nothing in the answer will tell you so. Long context doesn't have that problem. It just charges you for the privilege.

Plenty of good systems do both. A search step narrows ten thousand pages to fifty, erring on the generous side, and the model reads all fifty properly.

## Will it get cheaper?

Probably, and possibly without the advertised number changing at all. One strand of research looks at making long inputs easier to process. A December paper by Marc Neumann, for instance, proposes shortening the sequence as it passes through the network, so that there are fewer tokens to handle at each stage. By its own account this can be combined with existing speed-ups. We've only read a summary, so we'll leave it there, but it's an active area.

In the meantime, we'd treat a million tokens the way you'd treat the top speed of a family car. It's nice to know it's there. You'll rarely want to use it, and if you find yourself doing so every day, there's probably a better route.
