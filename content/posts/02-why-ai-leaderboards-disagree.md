---
title: Why AI rankings disagree: one week, seven boards, four winners
seo: Why AI Leaderboards Disagree on the Best Model
description: In one December week, seven ranking sites and boards put four different models in first place. Each had a good reason.
date: 2026-12-23
updated: 2026-12-25
order: 2
topic: rankings
alt: Seven arrows leaving one point in different directions
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Read 23 December 2026
source: BenchLeader | https://www.benchleader.com/ | Index v1.7, read 22 December 2026
source: BenchLM overall ranking | https://benchlm.ai/best/overall | Ranking dated 22 December 2026
source: LLM Leaders | https://llmleaders.win/ | Read 23 December 2026
source: AIHOT leaderboard | https://aihot.news/en/leaderboard | December 2026 ranking
source: Arena leaderboard | https://arena.ai/leaderboard | Agent Arena Index, undated copy
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of Arena's December boards
faq: Which AI leaderboard should I trust? | Trust the one that measures something close to your own work, and check it against a second board built in a different way. Agreement between unlike boards is stronger evidence than any single rank.
faq: Why did a ranking change overnight? | Usually because a new model was added, the test version changed or a missing result arrived. Look for a changelog and a version number before you read anything into the move.
source: Vectofly: our own result for this article | /our-studies#why-ai-leaderboards-disagree | Method and result; worked out from public figures on 25 December 2026
---
If you asked seven well-regarded sources to name the best AI model in the week before Christmas, you'd have come away with four names and a tie.

| Source | First place | Method in one line |
|---|---|---|
| Artificial Analysis | Claude Opus 5.6 | One lab runs one fixed set of tests |
| BenchLeader | Claude Opus 5.6 | Blends 78 outside benchmarks |
| BenchLM | GPT-6.3 Astra and Claude Fable 5.2 tied | Blends benchmarks and reports overlap |
| LLM Leaders | GPT-Ada | Merges 112 benchmarks, adjusted for difficulty |
| AIHOT | Claude Fable 5.2 | Independent results only, weighted by coverage |
| Arena WebDev | GPT-6.3 Astra | People vote on web apps |
| Arena Agent | Claude Fable 5.2 | Longer jobs with tools |

We went back to each of them to find out why. Here are the seven, one at a time, with the decision that produced its winner.

### Artificial Analysis: Claude Opus 5.6

One lab, one fixed set of hard tasks, results checked for correctness. It rewards models that solve difficult problems and pays no attention to charm. [GPT-6.2 Sol](/models/gpt-6-2-sol) scores 54 here, within a point of several flagships, and is nowhere in Arena's chat top ten.

It's also the only one of the seven where a single team controls everything from the questions to the marking. That makes its scores easy to compare with one another. It also means that if the team's idea of a hard task isn't yours, nothing else in the mix will correct for it.

### BenchLeader: Claude Opus 5.6

It blends 78 outside benchmarks and moves fast. Opus 5.6 came out on 21 December and was number one the next day.

Speed has a price. The site's changelog for 21 December has the model at 90.5 on its highest setting and 88.2 on the next one down. A day later the front page showed 87.6 for that second setting. That's a small correction, and it took 24 hours to need it.

To its credit, BenchLeader prints a margin of error. The leader was three points ahead with a margin of five either way. In plain terms, run it all again and the order might change.

### BenchLM: a tie

GPT-6.3 Astra scored 95.2 and Claude Fable 5.2 scored 93.2. Most sites would have printed first and second. BenchLM noticed that the 90% intervals around the two scores overlap and declared the top spot shared. We wish more people did this. When you see a ranked list with no margins at all, somebody chose not to show you the fog.

### LLM Leaders: GPT-Ada

Never heard of it? Epoch AI has published results for a model by that name, and LLM Leaders draws on Epoch's data. Sites that list only models you can buy have nothing to list. We found no public price for it either, so it's provisional on our own board.

### AIHOT: Claude Fable 5.2

Independent results only, weighted by how many a model has. When we looked, Opus 5.5 was in fourth and there was no sign of the newer Opus among the leaders. That isn't an error. A site that wants plenty of evidence will always be a few days behind one that doesn't.

If you were hoping for a clear verdict on the newest release, this is the wrong board. If you've been burned before by a model that launched brilliantly and faded, it's the right one.

### Arena WebDev: GPT-6.3 Astra

People are shown two web apps built from the same request and vote. If you make things for browsers, it's the closest of the seven to your job.

It answers a narrow question well. A model can win here and be mediocre at long reasoning, and nobody voting would notice, because the app either works or it doesn't.

### Arena Agent: Claude Fable 5.2

Long jobs with tools. It favours patience, which is why a slow, expensive model wins it.

## The four decisions behind every ranking

Read those entries again and you'll see each site answering the same questions differently.

**Who gets to compete?** Only models on sale, or anything with a published result? That one choice explains GPT-Ada. Before you compare two rankings, check that they contain the same models. It explains a surprising share of the arguments you'll see online.

**What does "good" mean?** Correct answers, or answers people prefer? Claude Opus 4.6 is several generations old and long since overtaken on exams. It's still tied for eighth on Arena's text board, because people like the way it writes.

**What happens to a gap in the record?** You can leave the model out, estimate what's missing, or rank it at once and correct it later. Each is defensible, and each produces a different table in launch week.

**Will the site admit to a tie?** Two of these seven do. We'd like it to be seven.

## So does anybody agree with anybody?

More than you'd think. Nearly all the arguments are about the order inside one small group. GPT-6.3 Astra, Claude Fable 5.2, Claude Opus 5.6, [Gemini 4 Neon](/models/gemini-4-neon) and Gemini 4 Carbon turn up near the top of almost every list that includes them.

We wanted to put a number on that, so we took the 17 models in our data that have both an Intelligence Index score and an Epoch Capabilities Index score, and compared the two orderings. The rank correlation came to 0.97, where 1.0 would mean the lists were identical. Seventeen models is a small sample, and the two indexes probably share some underlying tests. Even so, these are separate teams using quite different methods, and they've arrived at nearly the same list.

The agreement falls apart when you bring in public voting. Among the seven models that have both an Intelligence Index score and an Arena Text score, the correlation is only 0.29. With so few models, and all of them strong, that figure is shaky. But it fits everything else we've seen. Capability tests agree with each other far more than they agree with popular taste.

That's the finding we'd carry away. Exams agree with exams. Popularity is [something else](/research/what-arena-votes-measure).

## We tried 2,000 rankings of our own

If a ranking depends on how much weight you give each board, how much would the winner change if you picked the weights out of a hat? We did that with our five boards, 2,000 times.

{{bars Share of 2,000 random weightings in which each model came first | % | GPT-6.3 Astra=69.2, Claude Opus 5.6=28.5, Claude Fable 5.2=2.4}}

Nobody else came first even once. Astra and Opus 5.6 were in the top three every single time, and Fable 5.2 in 98% of them. So the *order* of the leaders is partly a choice made by whoever builds the table, and the *names* hardly are. You can check [how we did it](/our-studies).

## How to use this next time

Two boards are enough if they're unlike each other.

1. Take the top five from whichever board is nearest your own work.
2. Look those five up on a board that works in a completely different way.
3. Keep the ones that hold up on both, and ignore the order they came in. Anything within the margin is level.
4. Choose between what's left on price, speed and a trial.

Step three is harder than it sounds. A numbered list is a persuasive thing, and it takes some effort to look at first, second and third and see three equals. If it helps, copy the names out in alphabetical order.

And when a model you rely on falls three places overnight, look for the changelog before you worry. Usually something was added above it, or the test moved to a new version, or a missing result finally turned up. No changelog? Give it a week. A real change will still be there.

[Ours is here](/updates). We hold back a rank until two boards have measured a model, so for a few days after any big launch we look slow. We can live with that.
