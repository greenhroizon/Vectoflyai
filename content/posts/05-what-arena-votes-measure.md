---
title: What Arena votes measure, and what they miss
seo: What Arena (LMArena) Scores Really Measure
description: Millions of blind votes make Arena hard to fake and easy to misread. We compare its top ten with an independent capability index.
date: 2026-12-23
updated: 2026-12-25
order: 5
topic: rankings
alt: Two speech bubbles above rows of small votes, one side ahead
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the Arena Text board of 21 December and WebDev board of 22 December
source: Arena Text leaderboard | https://arena.ai/leaderboard/text | Vote total, from a copy dated 22 November 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Read 23 December 2026
source: SwayBench paper | https://arxiv.org/abs/2612.02296 | We worked from a published summary of this paper
source: Vectofly: our own result for this article | /our-studies#what-arena-votes-measure | Method and result; worked out from public figures on 25 December 2026
---
Six things people say about Arena. We've marked each one.

If you haven't used it: you type a question, two answers appear with no names attached, you click the one you prefer, and only then are you told which models you were judging. By late November the text board alone had more than 9.2 million votes.

## "The top model on Arena is the smartest"

**False.** It's the best liked.

| Place | Model | Arena Text | Intelligence Index |
|---|---|---:|---:|
| 1 | GPT-6.3 Astra | 1,552 | 61 |
| 2 | Gemini 4 Carbon | 1,528 | 55 |
| 3 | Gemini 4 Argon | 1,523 | not listed |
| 4 | Gemini 4 Neon | 1,514 | 59 |
| 4 | Muse Wonder | 1,514 | 40 |
| 6 | Claude Fable 5.2 | 1,506 | 62 |
| 7 | Claude Fable 5 | 1,504 | not listed |
| 8 | Claude Opus 5.5 | 1,503 | 55 |
| 8 | Claude Opus 4.6 | 1,503 | not listed |
| 10 | Claude Fable 5.1 | 1,501 | not listed |

Find the two models in fourth place. [Gemini 4 Neon](/models/gemini-4-neon) and [Muse Wonder](/models/muse-wonder) both have 1,514. On hard tasks with checked answers, one scores 59 and the other 40.

Both results are right. Think about what people type into a chat box: a birthday message, a recipe without eggs, a better way to phrase an email. Any of the top thirty models can do these. When two answers are both fine, you choose the clearer or friendlier one, and Wonder is evidently good at that.

If you asked both something only a specialist could answer, the gap would open up. But most voters aren't specialists, and if they were, they wouldn't be asking.

None of this is a flaw in Arena. It set out to record what the public likes, and it does that better than anybody else. You can't buy nine million votes, and with the names hidden you can't easily nudge them. The mistake comes later, when somebody writes "best" and means "favourite".

## "Voters would notice if an answer was wrong"

**Mostly false**, and it's nobody's fault. The person judging is, by definition, someone who didn't know the answer.

If I ask when a particular treaty was signed and one model says 1713 while the other hedges between two dates, I'm likely to vote for confidence. I have no idea whether 1713 is right. The hedge might have been the better answer, reflecting a real dispute among historians. It still loses.

You can see how that plays out in practice. A model that says "I'm not certain" loses votes it deserved to win, and one that sounds sure of itself collects votes it didn't earn. None of this makes the voters foolish. They're doing what they were asked, which is to say what they liked.

If you want to know which models are honest about the limits of their knowledge, you need [a different kind of test](/research/ai-hallucination-knowledge-vs-honesty) altogether.

## "A 20-point lead is a big deal"

**Usually false.** Arena scores work like chess ratings. On the usual scale, 100 points means the stronger side is preferred in about 64 of 100 decided contests.

Second and tenth place in that table are 27 points apart, which comes out at roughly 54 to 46. If you were shown answers from both all day, you'd struggle to say which was which. People have written excited posts about moves smaller than that.

[GPT-6.3 Astra](/models/gpt-6-3-astra) is a partial exception. Its 24-point lead over second place is nearly as much as separates the next nine models. It's a modest edge in any one comparison, and a clear one.

We worked out how many head-to-head votes you'd need to be reasonably sure that a gap is real.

| Gap in points | Stronger side wins | Votes needed |
|---:|---:|---:|
| 100 | 64% | about 100 |
| 50 | 57% | about 380 |
| 24 | 53% | about 1,650 |
| 10 | 51% | about 9,500 |
| 5 | 51% | about 38,000 |

Now look at our list of Arena Text scores. Of the ten gaps between neighbours, nine are under ten points. That's why the order in the middle keeps shuffling.

A quick way to use this: if two models are within ten or fifteen points, call it a draw and choose on something else. If the gap is fifty, most people would notice it over an afternoon. At a hundred, you'd notice fairly quickly.

## "Votes are useless for serious work"

**False**, if you pick the right board. On WebDev, two models build the same small app and you get to use both. You click the buttons, resize the window, try to break the form. You may not know when a treaty was signed, but you can tell when a menu doesn't open.

The scores spread out as you'd hope. Astra leads with 1,939, and [Claude Opus 5.5](/models/claude-opus-5-5) is second on 1,820. That gap means winning about two contests in three.

It turns up things exams miss, too. [Kimi K3.2 Flash](/models/kimi-k3-2-flash) is fifth with 1,776, ahead of Gemini 4 Neon and GPT-6 Astra. On the Intelligence Index it manages 43, far behind both. If you build web pages for a living, that's a lead worth following.

So correctness becomes something an ordinary person can see. That's a lovely property for a public vote to have, and we wish there were more tasks like it. Spreadsheets might work. So might maps, or anything else where a wrong answer looks wrong.

## "Chasing votes makes models flatter us"

**Unproven.** Being agreed with is pleasant, so a system tuned to win votes has a standing reason to agree. A December study found that [every model it tested](/research/ai-sycophancy-swaybench) would drop a correct answer at least occasionally if pushed. Nobody has shown how much of that comes from voting, if any does.

We don't know either. It's a reason to be cautious about training towards popularity, and no more than that. What we'd resist is the lazy version of the argument, which says that any model near the top must be a flatterer. Claude Fable 5.2 is sixth on the text board and knows more hard facts than anything else we've looked at.

## "It's number one on Arena"

**Ask which one, and when.** Arena runs boards for chat, web apps, images, search and agents. In our data Astra leads two of them and Claude Fable 5.2 leads on agent work. "Top of Arena" is true of both and would send you to two different companies.

Dates matter as much. The version of the text board we could open directly was from 22 November and had Gemini 4 Carbon in first place, because the current Astra didn't exist yet. Screenshots of old boards circulate for a long time.

When somebody shows you a ranking, then, you need two facts before you can use it: the board's name and the date. If the person showing it can't supply either, you've learned something about how carefully they looked. The same goes for articles, press releases and slides. We put both next to every Arena score on this site, and we still have to check ourselves.

---

**Where that leaves you.** Building something people chat with? Give Arena Text real weight, since the public's taste is very nearly what you're selling. Making prototypes and landing pages? Use WebDev. Law, medicine, finance, engineering? Use a capability index for the shortlist and a qualified person for the check, because the dangerous answer in those fields is the one that reads beautifully and is wrong.

There's a limit to the last piece of advice below. A tie-breaker only works when there's a tie. If one model is twenty points ahead on capability and thirty behind on charm, charm shouldn't win an argument about whose sums are right.

Two models level on everything else? Then let the votes decide. Between equally able colleagues, you'd rather work with the one who explains things well.
