---
updated: 2026-12-27
title: Four days of Opus 5.6: the missing results arrive
seo: Claude Opus 5.6 Independent Results: Epoch, WebDev, Agents
description: Epoch AI and Arena have now measured Claude Opus 5.6. It ties for the lead on one board, misses it on two others, and saves money on nearly all of them.
date: 2026-12-25
order: 1
topic: rankings
alt: Five vertical scales, four of them now filled with a marker and one still empty
source: Agent Arena Index | https://arena.ai/leaderboard/agent | Read through search listings on 25 and 27 December. The copy we could open directly is dated 6 December, before Opus 5.6
source: WebDev Arena | https://arena.ai/leaderboard/code/webdev | Read through search listings on 25 December; opened directly on 27 December, when the board was dated 23 December
source: Arena coding agents | https://arena.ai/leaderboard/agent/code | Current scores read through search listings on 25 December. The copy we could open directly is dated 22 November, before Opus 5.6
source: AI.info: Claude Opus 5.6 | https://ai.info/tracker/models/claude-opus-5-6 | Vote count, intervals and Epoch score as of 24 December 2026
source: AI.info: Epoch Capabilities Index | https://ai.info/tracker/benchmarks/eci | All Epoch scores and intervals, as of 24 December 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Read 25 December 2026
faq: Is Claude Opus 5.6 now the best AI model? | It has the highest Intelligence Index score and ties for second on Epoch's index. GPT-6.3 Astra still leads Arena's text and web boards and ranks first overall on Vectofly.
faq: What did Opus 5.6 score on Arena Text? | 1,494 at Medium effort, on the board dated 24 December. We had not seen that result when this article was first published.
source: Vectofly: our own result for this article | /our-studies#claude-opus-5-6-first-independent-results | Method and result; worked out from public figures on 25 December 2026
---
> **Update, 27 December.** Opus 5.6 now has an Arena Text score: 1,494, taken at Medium effort. That moves it from second to third in our ranking, and it proves one of the predictions at the end of this article wrong. We've also been able to open Arena's web board, which confirms the 1,853 below. The rest of the article is as it stood on 25 December. [Read the new report](/research/data-report-27-december).

On Wednesday we made three predictions about Claude Opus 5.6 and said they'd take a few weeks to settle. They took about a day. Here they are, marked.

| What we said would settle it | What happened | Mark |
|---|---|---|
| Passes 1,900 on Arena WebDev | 1,853 | No |
| Reaches the mid-170s on Epoch's index | 175, level with GPT-6.3 Astra | Yes |
| Coding boards show the same jump over Opus 5.5 | One does, one doesn't | Half |

One and a half out of three, and the half is a generous one. That's a very good model. It isn't a clean sweep.

**On the "no".** WebDev is where Astra's advantage was clearest, and it still is. Opus 5.6 is second, 33 points ahead of Opus 5.5 and 85 behind Astra. The margin on that figure is about 21 points either way, from 1,374 votes, so more voting is unlikely to close the gap by itself. It may well move. Older models on the board have several thousand votes, and scores built on fewer tend to drift in their first couple of weeks, up as often as down.

**On the "yes".** To one decimal place, both models have 174.7. For something that combines results from more than fifty benchmarks, that's about as level as two rivals can be. Epoch's range for Opus 5.6 runs from 170 to 180.

**On the "half".** Arena has a separate index for coding agents, and there Opus 5.6 scored 1,432, just ahead of Astra on 1,427 and behind only Claude Fable 5.2. On WebDev, though, the step up from Opus 5.5 was modest.

## The full card

| Board | Claude Opus 5.6 | GPT-6.3 Astra | Leader |
|---|---:|---:|---|
| Intelligence Index | 65 | 61 | Opus 5.6 |
| Epoch Capabilities Index | 175 | 175 | GPT-Ada, 177 |
| Arena WebDev | 1,853 | 1,938 | Astra |
| Arena Agent | 1,367 | 1,395 | Claude Fable 5.2, 1,448 |
| Arena Text | No result yet | 1,552 | Astra |

On our own [leaderboard](/leaderboard), [Opus 5.6](/models/claude-opus-5-6) has lost its provisional mark and gone in at number two with a consensus score of 94.7. [Astra](/models/gpt-6-3-astra) stays first on 95.6. Don't read much into a gap that small.

**How sure are we of the Arena numbers?** On 25 December, less than we'd like. We had read them in search listings, because the only copies of Arena's own pages we could open were saved before Opus 5.6 came out. As a check, we compared our figures for older models with those copies. On WebDev, 14 models appear in both and 13 are within three points. Astra has moved by 11. On the agent index, 13 appear in both and the largest difference is 29, over 17 days of new results. Two days later Arena's web board opened for us with a date of 23 December, and it shows 1,853 for Opus 5.6. The agent scores for Opus 5.6 and Sonnet 5.6 still come from listings of Arena's pages, so check [Arena](https://arena.ai/leaderboard) before you rely on those.

## The word everybody skipped

It's "High", in small type next to Opus 5.6 on all of Arena's boards.

The older Opus 5.5 is listed at "Max". So is Astra. Opus 5.6 has been entered one or two notches lower, where it thinks for less time and costs less. These scores probably don't show what it can do flat out.

How much might be missing? Arena lists Opus 5.5 at both settings, and on the agent index it has 1,388 at Max and 1,288 at High, a gap of 100 points. We can't assume the newer model would gain as much. If it gained even a third of that, it would draw level with Astra on that board.

Like for like, High against High, Opus 5.6 beats its predecessor by 79 points on agent work, for the same token price.

## A correction to our own advice

On Wednesday we pointed out that Astra finished the Artificial Analysis tasks for less money than Opus 5.6, despite its dearer tokens. That's still true at the maximum setting, where the latest figures are $8.71 and $11.54.

Turn the dial down a little and the order reverses.

{{bars Median cost per agent task on Arena | $ | Claude Opus 5.6 (High)=2.74, GPT-6.3 Astra (Max)=3.94, Claude Fable 5.2 (Max)=11.02}}

On WebDev it's a similar story: $3.64 per app for Opus 5.6, against $9.49 for Astra and $8.95 for Opus 5.5 at Max. It was quick as well, completing a typical agent task in a little over four minutes.

So which is cheaper depends on how hard you ask it to think. If you're running either at full effort because that's what a leaderboard said, try the setting below. [The last step often isn't worth much](/research/reasoning-effort-is-it-worth-it).

## Meanwhile, at half the price

Claude Sonnet 5.6 launched the same day and got a fraction of the attention. It now has three results: 59 on the Intelligence Index, level with Gemini 4 Neon; 169 on Epoch's, the same as GPT-6.2 Sol and GPT-6 Astra; and 1,344 on Arena's agent index, fifth, only 23 points behind its bigger sibling.

That puts [Sonnet 5.6](/models/claude-sonnet-5-6) fourth on our board. A model priced at $2 in and $10 out has no business being that high. Its cost per task was less flattering, at $7.96, so check your own usage before you celebrate.

There's a lesson in how the attention fell. Launches are reported from the top down, so the flagship gets the headlines and the cheaper model gets a paragraph. Most people who use these things for work will never need the flagship. If you read only one row of the results this week, we'd make it Sonnet's.

## Still blank

**Arena Text.** Recent Claude models have tended to sit in the middle of its top ten and not at the front. We ran the sums. If Opus 5.6 lands around 1,510, its consensus score slips by two or three points. To draw level with Astra overall it would need to beat Astra's 1,552 on that board, which no model has managed so far.

Here's the whole sum, from our own ranking:

| If Arena Text gives Opus 5.6 | Its consensus score | Astra's | Its rank |
|---:|---:|---:|---:|
| 1,500 | 89.2 | 95.7 | 3 |
| 1,510 | 92.1 | 95.7 | 2 |
| 1,530 | 94.8 | 95.7 | 2 |
| 1,560 | 95.2 | 95.2 | Tied for first |

The drop between 1,510 and 1,500 is steep because several models are bunched there, and each one it falls behind costs it a win.

**The same boards at full effort**, for the reason above.

**A different sort of question.** On launch day, Anthropic's own documentation described an early version behaving badly in testing, and the evaluation group METR has since published two long reports on Anthropic's internal models. None of that shows up in a benchmark table. [We've written about it separately](/research/metr-anthropic-assessment), because it deserves more than a footnote.

## New predictions

Since the last three were settled so quickly, here are three more. We'll mark these too.

1. Opus 5.6's WebDev score will have moved by the middle of January, but not by enough to change its place.
2. When it reaches Arena Text, it'll land inside the top ten and outside the top three.
3. Entered at Max on the agent index, it'll pass Astra. We're least sure of this one.

## What we'd tell a friend

If you build web interfaces, start with Astra, as before.

If you run agents, analyse documents or write code for a living, our answer has changed. On Wednesday Opus 5.6 was the interesting bet. Four boards now agree that it belongs in the top handful, and at High it's one of the best bargains among the strongest models. Start there, and see whether you ever need to turn it up.

If the budget is what keeps you awake, try Sonnet first and be pleasantly surprised or mildly disappointed for half the money.

And if you were waiting for January before deciding, you've had an early present. You could do the testing this week, while the office is quiet.
