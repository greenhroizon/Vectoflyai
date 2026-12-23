---
title: How to read an AI paper in 20 minutes without being fooled
seo: How to Read an AI Research Paper: A 20-Minute Method
description: You do not need the maths to judge most AI papers. You need to know which five things to check and in what order.
date: 2026-12-23
order: 20
topic: guides
alt: A page of text under a magnifying circle
source: What Do Evaluations of LLM Defenses Report? | https://arxiv.org/abs/2612.00254 | Read in part; used for figures on reporting habits
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; used as an example
source: When Budget Forcing Fails | https://arxiv.org/abs/2612.02436 | We worked from a published summary of this paper
source: Image Robustness Does Not Imply Video Robustness | https://arxiv.org/abs/2612.02350 | We worked from a published summary of this paper
faq: Are papers on arXiv peer reviewed? | Not necessarily. Anyone who meets basic requirements can post there. Some papers are later reviewed and published at a conference, and many are not.
faq: Can I ask an AI to summarise a paper for me? | Yes, as a first pass. Then check every number you plan to repeat against the paper itself, because summaries sometimes drop the conditions that make a number true.
---
AI papers appear faster than anyone can read them, and the ones that reach you have usually been boiled down to a single exciting sentence. This is a method for checking that sentence without a degree in the subject.

## Minutes 1 to 3: what is being claimed?

Read the title, the abstract and the last paragraph of the introduction. Then finish this sentence in your own words: "They compared ___ with ___ on ___ and found ___."

If you cannot fill all four gaps, the paper may be proposing an idea, not reporting a result. That is fine, but it is not evidence.

## Minutes 4 to 8: go to the main results table

Skip ahead. Nearly every paper has one table that carries the claim. Look for three things.

**What is it compared with?** Beating a two-year-old method is easy. Look for a recent, strong rival that was given a fair chance.

**How big is the gain?** Two points on a test with a margin of three is nothing.

**Is it everywhere, or in one row?** Bold numbers draw your eye to the wins. Read the rows that are not bold.

## Minutes 9 to 12: look for the wobble

AI results change from one run to the next. A careful paper says by how much, with repeated runs, error bars or an interval such as "95% CI".

Many do not. An audit of papers on AI defences found that only about a quarter reported repeated runs. A December paper on a popular reasoning trick shows why it matters: much of the apparent gain was no larger than ordinary variation between runs.

> No error bars? Then read "improves by 1.5%" as "might improve".

And when there is a range, use it. METR's estimate that GPT-6 Astra can handle 40-hour tasks comes with a range from 13 to 2,645 hours. Repeating the first number without the second tells people something the authors did not say.

## Minutes 13 to 16: does the test match the claim?

This is where good work gets oversold, often by other people. Ask what was measured and what is being concluded.

| What was measured | What gets claimed |
|---|---|
| Multiple-choice medical questions | "Better than doctors" |
| Short programming puzzles | "Replaces developers" |
| Blocks a fixed list of attacks | "Secure" |
| Preferred by voters | "More accurate" |

A neat example comes from computer vision. A December paper found that models which cope well with damaged still images do not consistently cope well with damaged *video*. The two sound like the same skill. They are not. Whenever a paper slides from one setting to another, look for proof of the link.

## Minutes 17 to 19: read the limitations

Go to the section near the end headed "Limitations". Good authors tell you exactly where their work is weak. The audit mentioned above says that when an author coded two papers by hand, they agreed with the AI-suggested codes on just 22 of 48 fields. That kind of openness should raise your trust.

No limitations section, or one that only says "future work could use more data", should lower it.

## Minute 20: who and when

- **Who paid?** A company testing its own product can be right, but wait for someone else to confirm it.
- **Which model versions?** Results from a model released a year ago may no longer apply.
- **Can it be repeated?** Shared code and data are a good sign.
- **Has it been reviewed?** Much of what you see is a preprint. That makes it early, not wrong.

## Turning it into one honest sentence

Finish by writing the claim you would be willing to defend:

"In one preprint, method A beat method B by about 4 points on two coding tests, using models from mid-2026, and nobody else has confirmed it."

It is less exciting than the headline. It is also something you can act on.

## How we apply this

Every Vectofly article ends with its sources, along with a note on how much of each one we read. When we worked from a summary, we say so. Hold us to the same standard, and [tell us](/contact) when we fall short.
