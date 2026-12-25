---
title: Diffusion language models: six times faster, just as good?
seo: Diffusion Language Models Explained: Speed, Cost and Quality
description: Some new models write a whole page at once and then sharpen it. Two 2026 studies show where that already pays off and what it still costs.
date: 2026-12-23
updated: 2026-12-25
order: 4.1
topic: cost-and-speed
alt: Scattered dots on the left settle into ordered lines on the right
source: DiffResearch: Accelerating Deep Research with Diffusion Language Models | https://arxiv.org/abs/2610.28909 | Read: main text; accepted to the EMNLP 2026 Industry Track
source: Revisiting the 16x Pretraining Compute Gap | https://arxiv.org/abs/2610.17590 | Read in part: main text, not all appendices
faq: How is a diffusion language model different from a normal one? | A normal model writes one token after another, from left to right. A diffusion model starts with a rough or blank version of the whole passage and improves all of it over a few steps.
faq: Are diffusion language models better than normal ones? | They can be much faster at producing long text. In the study described here, quality was about the same. They still cost more to train for the same level of skill.
source: Vectofly: our own result for this article | /our-studies#diffusion-language-models | Method and result; worked out from public figures on 25 December 2026
---
Diffusion language models have been a laboratory curiosity for years. Two papers this autumn say it's time to take them seriously. We've sorted the claims into three piles.

*First, what they are.* An ordinary chatbot picks a word, then the next, then the next, always moving left to right and never going back. It's a typist with no backspace key. A diffusion model starts with something like static, a page of blanks or guesses, and sharpens all of it at once over a series of passes. It's the technique behind most AI image generators, applied to text.

## Pile one: we believe it

**They're much faster at writing long text.**

A group at ITMO University in St Petersburg and a Moscow company called AXXX built a research assistant, DiffResearch, that makes a plan, searches academic papers and writes a report. Then they did something sensible that surprisingly few papers do. They ran the whole system twice and changed nothing except the model inside.

| Average time over 100 tasks | Ordinary model | Diffusion model |
|---|---:|---:|
| Typical job (mean) | 71.5 s | 11.9 s |
| Slow job (90th percentile) | 111.9 s | 16.1 s |

The gain came where a lot of text gets produced. Planning was about 10.7 times faster and writing about 11.7. A long report is the worst case for a typist, since a thousand words means well over a thousand separate steps. A diffusion model handles the whole passage in each pass and doesn't need very many.

Will you see six-fold? Only if you write as much as this system does. We worked backwards from the authors' figures and found that about 92% of the ordinary version's time must have been spent producing text. Then we asked what happens when it isn't. If writing is 80% of your job, the same technology makes it 3.7 times faster. At 60%, 2.2 times. At 20%, only 1.2, and you'd barely notice.

**The reports didn't get worse.** They were marked from 0 to 1. The ordinary model scored 0.390, and the two diffusion settings 0.390 and 0.397. Those differences are too small to mean anything, as the authors say themselves.

## Pile two: we believe it, with an asterisk

**They cost three times as much to train, not sixteen.**

In 2025 a much-quoted study put the multiple at about 16. When a training run already costs a fortune, multiplying it by sixteen ends the meeting. Researchers at Cornell Tech and Amazon went back to that figure, trained around 1,700 models of different sizes, and decided it was unfair.

Part of the problem was the yardstick, an approximation that made diffusion models look worse than they were. The rest was design. Newer models work in blocks. They move left to right like an ordinary model but fill in several tokens at a time.

{{bars Training compute needed, as a multiple of an ordinary model | times | Older style of diffusion and older measure=17.8, Older style with a fairer measure=12.8, New design in blocks of 32 tokens=7.8, New design in blocks of 8 tokens=4.6, New design in blocks of 4 tokens=3.0}}

The asterisk: the three-times figure is for blocks of four tokens. The smaller the block, the closer you are to writing one word at a time, and the less there is to do in parallel. The whole appeal lies in doing lots at once. Finding a block that's cheap enough to train and large enough to be quick is, as far as we can tell, the main problem the field is working on. The study also used a single random seed throughout, so expect these multiples to shift a little when others repeat it.

**You'll get the same six-fold speed-up.** Perhaps. It was measured on an Nvidia H200, which is a very expensive processor. The authors warn that other equipment might give different results, particularly the sort people have at home.

## Pile three: nobody has shown it yet

**They can match the best ordinary models.** None of the models we track is described as a diffusion model. When one turns up on a major independent board, it'll be ranked by the same rules as everything else.

**They can reason.** Ordinary models improved enormously when they were allowed to think at length before answering. It isn't obvious how to give a diffusion model the same benefit. If somebody works that out, you'd have a system that can think for thousands of words in a fraction of the time, and most of what we've written about [what tasks cost](/research/token-price-is-not-task-cost) would need rewriting.

**It works on other jobs.** One pair of models on one kind of task is a promising start. We'd like to see the same swap tried on code, on translation and on customer service.

## The thing that worried us more than any of this

Buried in the DiffResearch paper is a finding that applies to *both* models.

The team took ten of the reports and checked, claim by claim, whether the evidence the system had gathered supported what it wrote. Only 28% of the claims they sampled were fully backed up. Another 20% were partly supported. For the remaining 52% they couldn't establish the support. Of the citations placed in the text, a little over half fully justified the sentence they were attached to.

Ten reports is a small sample, too small to say whether diffusion makes this better or worse. But these were tidy, well-organised reports with footnotes, and half of what they said couldn't be traced to the material they were supposed to be based on.

If you use any AI tool for research, open the citations. Doing the job six times faster doesn't help if it produces unsupported sentences at six times the rate.

It also changes how we'd read the speed result. A tool that hands you a report in twelve seconds invites you to skim it and move on. One that takes over a minute at least gives you time to wonder. If you adopt the quick version, spend some of the time you've saved on the footnotes: pick three claims from each report and follow them to the source. If all three hold up, carry on. If one doesn't, read the rest with a pencil.

## Should you try one?

| Your work | Our advice |
|---|---|
| Agents that write long plans, queries and notes nobody reads line by line | Yes, try one now |
| Long first drafts | Yes |
| Heavy editing in the middle of a document | Worth a look, since it can revise a passage without rewriting what follows |
| Suggestions that appear as you type | Worth a look |
| Short answers | No, there's little writing time to save |
| The hardest reasoning you can find | No, use something from the top of our [leaderboard](/leaderboard) |
| You need mature tools and a choice of hosting companies | Not yet. Ordinary models have years of head start |

If you're in one of the first two rows, take fifty of your own jobs and run them on one of these models beside whatever you use now. Mark the results without knowing which is which. You'll know within an hour whether the quality is good enough. You'll notice the speed straight away.
