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
source: Vectofly: our own result for this article | /our-studies#million-token-context-windows | Method and result; worked out from public figures on 25 December 2026
---
The story of the million-token window, in eight numbers.

### 750,000

Words in a million tokens, roughly. *War and Peace* fits with room to spare. Not long ago, a model that could take in that much at once was front-page news in the industry.

### 32 of 34

Models in our December data that accept a million tokens or more, out of those with a published window. The exceptions are Qwen4 Max, which stops just short at 984,000, and Grok 4.7 at half a million. [SubQ Savant 1.5](/models/subq-savant-1-5) lists four million. When almost everybody offers the same thing, it stops being a reason to choose.

A token is a word or a piece of one, and the exchange rate isn't the same for everybody. Code, tables and many languages other than English use more tokens for the same content. If you work in Hindi or Tamil, a million tokens will hold noticeably less than a million tokens of English. Count your own documents before you plan around the headline.

### $80

What twenty questions about the same stack of documents could cost on Claude Opus 5.6. One request that fills the window is $4 before the model has written a word, and each follow-up normally sends the whole lot back again.

{{bars Input cost of one million-token request | $ | Claude Haiku 5.5=0.10, DeepSeek V4.1 Flash 1214=0.15, MiniMax M4=0.80, Gemini Helium=1.50, Claude Sonnet 5.6=2, Claude Opus 5.6=4, GPT-6.3 Astra=8}}

We ran the same sum for every model we track with a million-token window and a published price: 900,000 tokens of documents, twenty questions, short answers, no caching. There are 31 of them. Seven would charge under $5 for the whole conversation, the cheapest being Muse Ember 1.1 at $1.26. Nine would charge more than $50. The middle of the list is $25. The dearest, Claude Fable 5, comes to $180, for exactly the same reading.

Most providers offer a discount for text they've seen recently, called prompt caching. It has rules. The text usually has to be identical from the start, and the discount expires after a while. If you're planning something that leans on long documents, those rules will shape your costs more than the choice of model.

The range on that chart is worth a second look. The same million tokens costs ten cents on Claude Haiku 5.5 and eight dollars on GPT-6.3 Astra. If the job is simply to go through a mountain of text looking for something, ask whether you need the expensive reader. A cheap one can do the first pass and hand on the pages that matter.

### 87%

How often the best models got the right fact out of a source they'd been handed. The figure comes from InSite-Bench, a December test from the Hong Kong University of Science and Technology. It deals with websites and not long prompts, but the lesson carries over. The agent is given the address in all 802 tasks. It only has to extract the evidence.

So about one time in eight, a leading system standing in front of the right source came away with the wrong answer. It picked a chart that looked right and wasn't. It copied a figure and lost track of which year it belonged to. It saw part of a table and assumed that was all of it. Best of all, it double-checked by going back to the same wrong place, and reported that the result had been verified.

A larger window fixes none of that.

It's easy to picture the window as a kind of memory, and that's where a lot of disappointment comes from. A student with every book open on the desk can still quote from the wrong one. What the window gives a model is the *chance* to look. Whether it looks in the right place is a separate skill, and the advertised number tells you nothing about it.

### 128,000

The most Claude Opus 5.6 and GPT-6.3 Astra will *write* in one go, according to the OpenRouter catalogue. [Gemini Helium](/models/gemini-helium) lists 65,536. Everybody advertises how much a model can read. Fewer mention this one.

If you want a summary you'll never notice. If you want to translate a book, it's the only number that matters. You'll have to work in sections and keep names and terms consistent between them. Make a glossary first and send it along with each one.

Hidden reasoning generally counts towards the limit as well. So a model that thinks hard before a long answer may run out of room sooner than you'd expect, and the usual sign is a reply that stops in the middle of a sentence. If that happens, ask for less at a time. Raising the effort setting will make it worse.

### 30

Pages that might really matter, out of the thousand you were about to send. It's tempting to send everything, since it fits. Every irrelevant page costs money and gives the model another chance to pick up the wrong figure.

Three habits help with the thirty. Put your question at the end, so it's the freshest thing in view. Ask for the passages first, with page numbers, and the answer second. Label things: "compare the notice periods in the March and June agreements" leaves far less room for confusion than "compare the documents above".

### 10,000 to 50

What a good search step does to a pile of pages before a model reads any of them. That's the real choice behind all this: read everything, or search first?

| Situation | Better choice |
|---|---|
| One long contract, many questions | Long context, with caching |
| Thousands of documents, narrow questions | Search first, then send the best matches |
| A whole codebase you want explained | Long context, if it fits |
| Facts that change daily | Search |
| Comparing two full reports | Long context |

Think about how the answer is spread out. If it's likely to sit in one or two places, search will find it faster and more cheaply. If it depends on the whole, as in "does this report contradict itself?", there's no substitute for reading it through.

Search has a weakness of its own. If the crucial paragraph uses a different word from your query, it might never reach the model, and nothing in the answer will tell you so. Plenty of good systems do both: a generous search, then a proper read of what comes back.

If you're building one of these yourself, err on the generous side at the search step. A model can ignore a page it doesn't need. It can't use one it was never shown.

It's also worth logging what the search step returned. When an answer is wrong, you'll want to know whether the model misread the right page or never saw it. The two need completely different repairs, and without a log you'll be guessing.

### 1,000,000

Which brings us back to the start. Researchers are looking for ways to make long inputs cheaper to process, and a December paper by Marc Neumann proposes shortening the sequence as it passes through the network. We've only read a summary. Costs will probably fall without the advertised number changing at all.

Until then, treat a million tokens like the top speed of a family car. It's nice to know it's there. If you find yourself doing it every day, there's probably a better route.
