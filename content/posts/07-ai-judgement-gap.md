---
title: Where AI still lags: judgement when nobody is keeping score
seo: AI Judgement Gap: What METR's 2026 Tests Found
description: Models now match skilled people on many coding contests. Give them a task with no clear score and the picture changes.
date: 2026-12-23
updated: 2026-12-25
order: 7
topic: evaluation-science
alt: A ruled scale that fades out into open space
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; appendix not read
source: Evaluating Open-Ended Decision-Making with LLM-as-Environment | https://arxiv.org/abs/2612.02437 | We worked from a published summary of this paper
source: EvalOpt: Evolving Evaluators for Open-Ended Tasks | https://arxiv.org/abs/2612.02431 | We worked from a published summary of this paper
layout: essay
source: Vectofly: our own result for this article | /our-studies#ai-judgement-gap | Method and result; worked out from public figures on 25 December 2026
---
Everyone quoted the 40 hours. METR's November report said that the best public AI models could finish tasks that take a skilled person a working week, about half the time, and that was the end of most people's reading. The passage worth reading is a shorter one further down, about what happens to the same models when nobody is keeping score.

With a score, they're frightening. METR entered them in public programming contests, the kind where entrants compete to find the best solution to an optimisation puzzle, and the strongest finished between the 96th and 98th percentile. On three tasks where METR paid skilled people to provide a comparison, the models beat every one of them. The report is careful even here. About four humans still finished ahead in a typical contest, and on one challenge, speeding up the training of a small language model, the best agent managed 15.7% where a recent human record reached 41%, with AI help. Still, five years ago anyone shown those results would have assumed the rest was a formality.

Then METR took the score away. It asked conceptual questions, the sort on which thoughtful people disagree, and compared the models' answers with those of experts. What happened depended on the clock. When the experts had five minutes for each item, the models did better than the level at which the experts agreed among themselves. When they had fifteen, the experts pulled ahead.

That small result is more interesting than the contests. Five minutes gives you a first impression, and models have absorbed more first impressions than any person ever will. With another ten you start to notice what's odd about the question. You spot the assumption that doesn't hold, or remember the case that breaks the rule. Whatever people are doing in those ten minutes, the machines aren't yet doing it as well.

The next test was closer to home. METR asked agents to design new evaluation tasks, which is what METR's own staff do all day. Some of the results were borderline useful. Not one was judged informative enough to keep. Consider what the job needs: you have to know what's already been tested, guess where a model might fail in an interesting way, and build something that would show it. No automatic check says "this is a good question". You find out later, when the results teach you something or don't.

The obvious dodge is to have one AI mark another's work, and plenty of companies do, because it's cheap and it runs overnight. METR checked that as well. When Claude Opus 5.5 marked tasks created by GPT-6 Astra, it scored them about 0.2 higher than a human did, on a scale from 0 to 1. That's the distance between a pass and a merit. Look at the direction, too. Models tended to overrate work by models stronger than themselves, so the judge is most generous exactly where the work is most polished and you're least likely to look twice. A separate study found thirteen graders naming [eleven different winners](/research/better-models-same-mistakes) from the same set.

Researchers are trying to close the gap. One December paper has a language model play the part of the world, reacting to an agent's decisions, so that open-ended problems can be tested without a correct answer written in advance. Another starts from people's choices between pairs of answers and uses them to improve an automatic marker. We've read only summaries, so we won't judge them. Both keep a person in the loop somewhere.

It would be easy to turn this into a comforting story, in which people have some special faculty that machines will never touch. The evidence doesn't say that. It says that on a certain day in November, with fifteen minutes on the clock, a group of experts did better than a group of models on a certain set of questions. The five-minute result went the other way. If you'd run the same test two years earlier, it's hard to believe the models would have won either round.

What the evidence does support is a distinction between two kinds of difficulty. Some problems are hard because there's a great deal to do. Others are hard because it isn't clear what would count as having done it. Machines have been eating through the first kind at a remarkable rate. The second kind has barely started to move, and nobody has a convincing chart for it, which may be why nobody quoted it.

What does this mean on an ordinary Tuesday? Take a job apart and you can usually sort the pieces.

| Give it to an agent | Keep a person in charge |
|---|---|
| Fix a failing test | Decide whether the feature is worth building |
| Tune a query until it runs under a second | Choose which reports matter |
| Draft ten versions of a page | Pick the one that fits the brand |
| Summarise forty contracts | Decide which clause is a deal-breaker |
| Reproduce a known result | Choose the next question |

Everything on the left has a check that doesn't depend on opinion. Everything on the right needs someone who understands why the work is being done. The left-hand items are often most of the hours, and the right-hand items are most of the value. A person who used to spend four days fixing things and one day deciding what to fix can now spend nearly the whole week deciding. Whether that's a promotion or a loss depends a great deal on the person, and on how it's handled.

Try it on something you know well. Take the monthly report that somebody on your team puts together. Pulling the figures, checking them against the ledger, drawing the charts and writing the first draft all sit on the left. Noticing that one figure is odd, and knowing it's odd because of something a customer said in March, sits on the right. In most teams the same person does both, and nobody has ever written down where one ends and the other begins.

We have a small case of our own. On Christmas Day we audited this website. An automatic checker had already been over every page, looking at links, addresses and formatting, and reported no problems. Then we compared the content with its sources. That turned up four prices taken from the wrong kind of seller, two wrong release dates, thirty dates that were incomplete, thirteen licences nobody had confirmed and six missing prices. Fifty-five things, and the checker had seen none of them. Every one was easy to verify once somebody had thought to ask. The thinking-to-ask was the whole job, and it sits firmly in the right-hand column.

There's a cost to this that no benchmark will pick up. Judgement is learned by doing the left-hand work. A junior analyst who has read forty contracts develops a feel for the odd clause in the forty-first. If an agent reads all forty, the junior never gets the feel, and in ten years there's nobody to put in the right-hand column. If you manage people, that's a better thing to worry about than whether the horizon is 40 hours or 60.

The line does move. Tasks cross over every few months, nearly always because somebody has worked out how to measure them. Code went early because code can be run. So here's a way to find your own line. Pick something you'd like to hand over and write down how you'd know it had been done well. Be strict. "The report should be insightful" won't do. "Every figure matches the source table, each section answers one of these six questions, and nothing runs past two pages" is getting somewhere.

If you can write that list, an agent can probably take most of the job. If you try for an hour and can't, you've found the part that's still yours.
