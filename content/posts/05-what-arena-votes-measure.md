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
faq: Is LMArena the same as Arena? | Yes. LMArena now uses the name Arena, and its old leaderboard address forwards to arena.ai.
faq: What does a 100-point Arena lead mean? | If the board follows the usual Elo scale, a 100-point lead means the higher model would be preferred in roughly 64 out of 100 decisive matchups.
---
The idea behind Arena is so simple that it's hard to believe nobody made it sooner. You type a question. Two answers appear side by side, with no names attached. You click the one you prefer, and only then does the site tell you which models you were judging.

Do that with enough people and you get something no laboratory can produce, a running tally of what the public likes. By late November, Arena's text board alone had collected more than 9.2 million votes. You can't buy that, and with names hidden you can't easily nudge it either.

You can, however, misread it. A high Arena score gets quoted as though it meant "smartest", and it doesn't mean that. It's worth being precise about what it does mean, because the difference can cost you.

## A tie that isn't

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

Find the two models sharing fourth place. [Gemini 4 Neon](/models/gemini-4-neon) and [Muse Wonder](/models/muse-wonder) both have 1,514. As far as Arena's voters are concerned they're equals.

Now look at the last column. On the Intelligence Index, which tests models on hard tasks and checks the results, Neon has 59 and Wonder has 40. That's a 19-point gap, about the distance between a current flagship and a decent budget model.

How can both be right? Think about what people actually type into a chat box. They ask for a birthday message, a recipe without eggs, an explanation of compound interest, a better way to phrase an email. Any of the top thirty models can do these well. When two answers are both correct, you choose on other grounds: which is clearer, which is friendlier, which is laid out so you can find the bit you wanted. Wonder is evidently very good at all of that.

Ask both models something only a specialist could answer and the gap would open up. But most voters aren't specialists, and if they were, they wouldn't be asking.

## The problem with asking the person who asked

This is the real weakness of preference voting. The person judging the answer is, by definition, someone who didn't know it.

If I ask when a particular treaty was signed and one model says 1713 while the other hedges between two dates, I'm likely to vote for confidence. I have no idea whether 1713 is right. The hedge might have been the better answer, reflecting a real dispute among historians. It still loses.

None of this means voters are foolish. They're doing what they were asked, which is to say what they liked. It's the rest of us who turn "liked" into "correct" when we quote the score.

There's a related worry about flattery. Being agreed with is pleasant, so a system tuned to win votes has a standing incentive to agree. A December study called SwayBench found every model it tested was willing to drop a correct answer at least occasionally if a user pushed back hard enough. We've covered [those results in detail](/research/ai-sycophancy-swaybench). We don't know how much Arena's votes contribute to that behaviour, if at all. It's a reason for caution about training towards popularity, and no more than that.

## How much is a point worth?

Arena's numbers work like chess ratings, so what matters is the difference between two scores. On the usual scale, a lead of 100 points means the stronger side would be preferred in about 64 out of 100 decided contests.

That gives you a way to judge the gaps in the table. Second place and tenth place are 27 points apart. Run the sum and it comes out at roughly 54 to 46. If you were shown answers from both models all day, you'd have trouble saying which was which. People have written excited posts about moves smaller than that.

[GPT-6.3 Astra](/models/gpt-6-3-astra) at the top is a slightly different matter. Its lead over Gemini 4 Carbon is 24 points, nearly as much as separates the next nine models from each other. It's a modest edge in any single comparison, but it's a clear one.

## The board we'd look at first

Arena runs several boards, and for our money the most informative is WebDev. Here, two models are given the same brief and each builds a small web app. You get to use both. You click the buttons, resize the window, try to break the form.

That solves much of the problem we've been describing. You may not know whether 1713 is the right date, but you can certainly tell when a menu doesn't open. Correctness becomes something an ordinary person can see.

It shows in the scores, which are spread much more widely. Astra leads with 1,939. [Claude Opus 5.5](/models/claude-opus-5-5) is second on 1,820. By the same arithmetic as before, a 119-point lead means winning about two contests in every three, which you'd certainly notice.

The other surprise is [Kimi K3.2 Flash](/models/kimi-k3-2-flash) in fifth place with 1,776. Moonshot has promised to publish the weights so that anyone can run it, and it's ahead of several expensive closed rivals, including Gemini 4 Neon and GPT-6 Astra. On the Intelligence Index it manages 43, far behind both. If you build web pages for a living, that's a clue you'd have missed by looking only at exam results.

## Who should use which

If you're building something people chat with, such as a writing assistant, a tutor or a support bot, Arena Text deserves real weight. The public's preference is very nearly the thing you're trying to win.

If you're making prototypes, landing pages or small tools, look at WebDev.

If you work in law, medicine, finance or engineering, be wary. In those fields the most dangerous answer is the one that reads beautifully and is wrong, and a popularity vote has no way to catch it. Use a capability index to draw up the shortlist, then have someone qualified check the output on your own cases.

And if you've narrowed it down to two models that look equal on everything else, Arena is an excellent tie-breaker. Between two equally capable colleagues, you'd rather work with the one who explains things well.

There's a limit to this last use. A tie-breaker only works when there's a tie. If one model is twenty points ahead on capability and thirty behind on charm, charm shouldn't win an argument about whose sums are right.

## Two habits worth having

When someone shows you an Arena ranking, ask for the date. The boards move quickly. The version of the text board we were able to open directly was from 22 November, and it had Gemini 4 Carbon in first place, because Astra 6.3 hadn't been released. A month later the top line had changed. Screenshots of old boards circulate for a long time.

Then ask which board it is. "Number one on Arena" could refer to chat, web apps, images, search or agents, and different models lead on different ones. In our current data Astra leads on text and on web apps, while Claude Fable 5.2 leads on agent work. All of that can be summed up truthfully as "top of Arena", and it would send you to two different companies.

Used with those two questions in mind, it's one of the best public resources we have. Millions of people have told us what they enjoy reading. We just shouldn't mistake it for what they've checked.
