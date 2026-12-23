---
title: Diffusion language models: six times faster, just as good?
seo: Diffusion Language Models Explained: Speed, Cost and Quality
description: Some new models write a whole page at once and then sharpen it. Two 2026 studies show where that already pays off and what it still costs.
date: 2026-12-23
order: 4.1
topic: cost-and-speed
alt: Scattered dots on the left settle into ordered lines on the right
source: DiffResearch: Accelerating Deep Research with Diffusion Language Models | https://arxiv.org/abs/2610.28909 | Read: main text; accepted to the EMNLP 2026 Industry Track
source: Revisiting the 16x Pretraining Compute Gap | https://arxiv.org/abs/2610.17590 | Read in part: main text, not all appendices
faq: How is a diffusion language model different from a normal one? | A normal model writes one token after another, from left to right. A diffusion model starts with a rough or blank version of the whole passage and improves all of it over a few steps.
faq: Are diffusion language models better than normal ones? | They can be much faster at producing long text. In the study described here, quality was about the same. They still cost more to train for the same level of skill.
---
Every chatbot you've used writes in the same slightly peculiar way. It picks a word, then the next, then the next, always moving left to right, and never goes back to change its mind. It's a typist with no backspace key.

A different kind of model has been catching up. It starts with something like static, a page of blanks or guesses, and sharpens all of it at once over a series of passes, much as a photograph used to appear in the developing tray. These are called diffusion language models, after the technique behind most AI image generators. For a long time they were a laboratory curiosity. Two papers from this autumn suggest that it's time to take them seriously, with some reservations.

## The same job, twice

The first comes from a group at ITMO University in St Petersburg and a Moscow company called AXXX. They built a research assistant that they call DiffResearch. You give it a question, and it makes a plan, searches academic papers and writes you a report.

Then they did something sensible that surprisingly few papers do. They ran the entire system twice, changing nothing except the model inside. One version used an ordinary Gemma model, which writes word by word. The other used a diffusion version of Gemma of about the same size.

| Average time over 100 tasks | Ordinary model | Diffusion model |
|---|---:|---:|
| Typical job (mean) | 71.5 s | 11.9 s |
| Slow job (90th percentile) | 111.9 s | 16.1 s |

The typical job went from 71 seconds to 12. The improvement came from the stages that involve producing a lot of text. By the authors' figures, planning was about 10.7 times faster and writing about 11.7 times.

It's easy to see why. A long report is the worst case for a typist, since a thousand words means well over a thousand separate steps. A diffusion model handles the whole passage in each pass, and it doesn't need very many passes.

Did the reports get worse? Apparently not. They were marked on a scale from 0 to 1, and the ordinary model scored 0.390. The two diffusion settings came in at 0.390 and 0.397. The authors say those differences are too small to mean anything, and we'd agree.

## The number we'd have put in the headline

Buried further down is a finding that applies to both kinds of model, and it bothered us more than the speed pleased us.

The team took ten of the reports and checked, claim by claim, whether the evidence the system had gathered really supported what it wrote. Only 28% of the claims they sampled were fully backed up. Another 20% were partly supported. For the remaining 52%, they couldn't establish the support. Among the citations placed in the text, a little over half fully justified the sentence they were attached to.

Ten reports is a small sample, and the authors are clear that it's too small to say whether diffusion makes things better or worse. But you don't need a comparison to be uneasy about it. These were tidy, well-organised reports with footnotes, and half of what they said couldn't be traced to the material they were supposed to be based on.

If you use any AI tool for research, open the citations. Doing the job six times faster doesn't help if what it does is produce unsupported sentences at six times the rate.

## Why isn't everyone doing this?

If diffusion is so quick, you'd expect the big companies to have switched. The main obstacle has been the cost of training.

In 2025, a much-quoted study estimated that a diffusion model needed about 16 times as much computing power as an ordinary one to reach the same level. When a training run already costs a fortune, multiplying it by sixteen ends the meeting.

The second paper, by researchers at Cornell Tech and Amazon, went back to that figure. They trained around 1,700 models of different sizes to see how the two approaches compare as you spend more, and they came to the view that sixteen was unfair, for two main reasons.

One was the yardstick. The older work scored diffusion models with an approximation that made them look worse than they were. With a more exact method, the multiple fell from 17.8 to 12.8.

The other was design. Newer diffusion models work in blocks. They move left to right like an ordinary model, but they fill in several tokens at a time instead of one. That turns out to be much cheaper to train.

{{bars Training compute needed, as a multiple of an ordinary model | times | Older style of diffusion and older measure=17.8, Older style with a fairer measure=12.8, New design in blocks of 32 tokens=7.8, New design in blocks of 8 tokens=4.6, New design in blocks of 4 tokens=3.0}}

With blocks of four tokens, the penalty was only three times. That's still a penalty. It's also something a company might consider, where sixteen was not.

You'll have spotted the catch. The smaller the block, the closer you are to writing one word at a time, and the less parallel work there is to make it fast. The whole appeal of diffusion lies in doing lots at once. Finding a block size that's cheap enough to train and large enough to be quick is, as far as we can tell, the main problem the field's working on.

A technical caution: the study used a single random seed throughout, so we'd expect these multiples to shift a little when others repeat the work.

## Who should care today

If your work involves generating a lot of text that a person won't read line by line, this is worth a look now. Agents that write plans, queries and intermediate notes are a good example. So is anything that produces long first drafts.

Editing is another natural fit. A model that revises a whole passage at once can alter the middle without having to write out everything that follows. That's awkward for an ordinary model, which can only move forwards.

It could also suit tools where any delay is irritating, such as suggestions that appear as you type.

On the other side, if your answers are short, there's little writing time to save, and the pause before a reply comes mostly from other things. If you need the strongest reasoning available, the models at the top of our [leaderboard](/leaderboard) are the ones to use, and as far as we know those are all of the ordinary kind. And if you depend on a mature set of tools and a choice of hosting companies, you'll find that the ordinary models have years of head start.

There's a hardware question too. The six-fold gain was measured on an Nvidia H200, which is a very expensive processor. The authors warn that results on other equipment might differ, particularly on the sort of machine people have at home.

## What would make us excited

Three things would change our assessment from "interesting" to "get ready".

The first is a diffusion model with results on one of the major independent boards. None of the models we track is described that way at the moment. When one turns up, it'll be ranked by the same rules as everything else, and we'll see how it does against models that weren't chosen by its authors.

The second is evidence on reasoning. Ordinary models improved enormously when they were allowed to think at length before answering. It isn't obvious how best to give a diffusion model the same benefit. If somebody works that out, you'd have a system that can think for thousands of words in a fraction of the time, and most of what we've written about [what tasks cost](/research/token-price-is-not-task-cost) would need rewriting.

The third is more people repeating the DiffResearch experiment. One pair of models on one kind of job is a promising start. It'd be good to see the same swap tried on code, on translation and on customer service.

Until then, if you have a job that spends most of its time writing, take a sample of fifty and run it on one of these models. You'll know within an hour whether the quality is good enough. The speed, at least, you'll notice straight away.
