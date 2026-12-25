---
title: Opus 5.6 or GPT-6.3 Astra? What December's results really show
seo: Claude Opus 5.6 vs GPT-6.3 Astra: December 2026 Results
description: Two flagship models arrived ten days apart and split the leaderboards. Here is what each one has proved so far, and what is still missing.
date: 2026-12-23
updated: 2026-12-25
note: The missing results have started to arrive. This article describes the position on 23 December. For the new Epoch, WebDev and agent scores, read [Four days of Opus 5.6](/research/claude-opus-5-6-first-independent-results).
order: 1.05
topic: rankings
alt: Two peaks of different heights on a chart, one with a single marker and one with several
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores, cost, time and latency, read 23 December 2026
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the Arena Text board of 21 December and WebDev board of 22 December
source: BenchLeader | https://www.benchleader.com/ | Release dates, output speed and its own index, read 22 December 2026
source: Epoch AI benchmarks | https://epoch.ai/benchmarks | Capabilities Index leader and news item of 15 December
source: Vectofly: our own result for this article | /our-studies#claude-opus-5-6-gpt-6-3-astra-december-leaders | Method and result; worked out from public figures on 25 December 2026
---
Two advocates, one bench. We gave each December flagship the best case we could honestly make for it, then ruled. The evidence is what existed on the morning of 23 December, when one of the two models had been on sale for all of two days.

| Measure | Claude Opus 5.6 | GPT-6.3 Astra |
|---|---:|---:|
| Intelligence Index | 65 | 61 |
| Epoch Capabilities Index | No result yet | 175 |
| Arena Text | No result yet | 1,552 |
| Arena WebDev | No result yet | 1,939 |
| Cost per task | $11.56 | $8.06 |
| Minutes per task | 26.0 | 16.5 |
| Price per million tokens, in and out | $4 / $20 | $8 / $40 |

## For Astra

Look at the empty cells, members of the bench. My opponent has three.

[GPT-6.3 Astra](/models/gpt-6-3-astra) has been examined five ways by three organisations and finished near the top each time. Arena WebDev asks two models to build the same web app and lets people pick. Astra has 1,939 there. Second place, Opus 5.5, has 1,820. The models in second and tenth place are separated by just 64 points, so everybody else is in a bunch and my client is off by itself.

On Arena Text the lead is smaller: 1,552 to 1,528 for Gemini 4 Carbon. On Epoch's index it has 175, second only to an entry called GPT-Ada that nobody can buy. A model that pleases voters *and* exam-setters is a rare thing.

You'll hear that Astra is expensive. Its tokens are. Its work isn't.

{{bars Cost to complete one Artificial Analysis task | $ | GPT-6.3 Astra=8.06, Claude Opus 5.6=11.56, Claude Fable 5.2=32.63}}

It finished each task for about 30% less than Opus 5.6 and took roughly 16 minutes against 26. The published figures don't break the bill down, but there's only one way that can happen. My client uses far fewer words.

Last, consider who is easier to surprise. My opponent has one very good day behind it. My client has had twelve days in public, thousands of votes and a reading on Epoch's index that arrived within the first week. If Astra had a serious weakness in ordinary use, those are the places it would have started to show. You may find something later. You haven't found it yet.

## For Opus 5.6

My friend makes a great deal of three missing results. Arena needs thousands of people to compare a model before it prints a rating, and Epoch waits for dozens of outside benchmarks. Two days isn't long enough. An empty cell says nothing about quality.

Consider the exam it has sat. [Opus 5.6](/models/claude-opus-5-6) scored 65 on the Intelligence Index. First and fifth place on that board are only six points apart, and it took four of those six in one go.

Then the price. It costs $4 in and $20 out, exactly what [Opus 5.5](/models/claude-opus-5-5) cost, and the older model scored 55. Ten points for nothing is the biggest step between two consecutive releases anywhere in this site's data.

Sonnet 5.6, launched the same day, gained seven points over its own predecessor on the same terms. So this isn't a single lucky model. Something in that family got better all at once.

For anyone already paying for Opus 5.5, it's also the easiest trial in the world. You change one line of configuration. Your token rate stays put. If the new model turns out worse on your work, you change the line back.

As for the bill, those figures come from runs at the highest effort, on somebody else's tasks. Ask short questions at a sensible setting and the token price will dominate. My client's is half.

I'd also mention BenchLeader, which blends 78 published benchmarks and put Opus 5.6 first on 22 December.

## Astra, in reply

BenchLeader gave it 87.6, with a printed margin of plus or minus five. Two other models were tied behind it on 84.6. I'd call that a photograph too blurred to frame.

And I'd remind the bench of [Claude Fable 5.2](/models/claude-fable-5-2). It charges the same per token as my client and cost four times as much per task. Token prices have misled better people than us.

## For Opus 5.6, in closing

My friend is quite right that one exam isn't five. But she has had to spend most of her time on the exam, which tells you how good the result was. If you hire on potential, hire mine.

## The ruling

Astra is the safer general choice today. Opus 5.6 is the more interesting bet. We'd attach three conditions to that.

The advocates agree about more than they let on. Both accept the 65. Both accept that the WebDev lead is unusually large. The real argument is over how much a missing result should count against a new model, and we think the answer is: enough to hold back a ranking, and not enough to hold back a trial.

*If you build websites for clients*, take Astra and don't lose sleep over it. The lead was measured on work like yours and judged by eye, which is how your clients will judge you.

*If you do analysis*, with long documents and awkward questions, put Opus 5.6 at the top of the list to test. Run it at a moderate effort setting, where its cheaper tokens should count.

*If something is already working* on Opus 5.5 or GPT-6.2 Astra, you can respectably do nothing until January. You'd then be deciding with five results on each side and not one.

Opus 5.6 carries a provisional mark on our [leaderboard](/leaderboard) and has no rank. That's a rule we apply to every model, two boards or no number, and no comment on this one.

We should explain why we lean on cost per task as much as we do. A buyer sees the rate card first, and on the rate card Astra looks twice as dear. The task figure says otherwise, but only at maximum effort and only for that set of jobs. We went through the arithmetic in [a separate piece](/research/token-price-is-not-task-cost). For this ruling, it's enough to say that neither side has shown its model to be cheaper for *you*.

One warning to both sides about the word "best". It appeared in a great many headlines that week, usually without saying at what. On the evidence here, one model is best at building pages people like and the other is best at one very hard exam. If a supplier tells you theirs is simply the best, ask them to finish the sentence.

*A note from the clerk, added 25 December.* Once Opus 5.6 had its other results, we retried the case five times on our own ranking, removing one board each time to see whether any single witness was carrying it. Astra kept first place in four of the five. Take away Arena's agent index and Opus 5.6 wins, 96.2 to 95.6. Take away the Intelligence Index, its best exam, and it falls three points behind. So the ruling stands, narrowly, and it leans on one board more than we'd like.

## Grounds for appeal

We'd reopen the case on any of these:

- Opus 5.6 passes 1,900 on Arena WebDev, which would take away Astra's clearest advantage.
- It reaches the mid-170s on Epoch's index, which would make its exam result look like the rule.
- Independent coding boards find the same jump over Opus 5.5 that Artificial Analysis did.

It could go the other way. New models sometimes post one excellent score and settle back into the pack.

None of it outranks an hour with your own work. Twenty or thirty real examples will tell you more than the four points between these two, and our [guide to choosing a model](/research/how-to-choose-an-ai-model) needs nothing cleverer than a spreadsheet.

*Two days later, some of those results came in. [We marked our own predictions here](/research/claude-opus-5-6-first-independent-results).*
