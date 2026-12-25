---
title: Four days of Opus 5.6: the missing results arrive
seo: Claude Opus 5.6 Independent Results: Epoch, WebDev, Agents
description: Epoch AI and Arena have now measured Claude Opus 5.6. It ties for the lead on one board, misses it on two others, and saves money on nearly all of them.
date: 2026-12-25
order: 1
topic: rankings
alt: Five vertical scales, four of them now filled with a marker and one still empty
source: Agent Arena Index | https://arena.ai/leaderboard/agent | Read through search listings on 25 December; ranking updated 23 December 2026
source: WebDev Arena | https://arena.ai/leaderboard/code/webdev | Read through search listings on 25 December
source: Arena coding agents | https://arena.ai/leaderboard/agent/code | Read through search listings on 25 December
source: AI.info: Claude Opus 5.6 | https://ai.info/tracker/models/claude-opus-5-6 | Vote count, intervals and Epoch score as of 24 December 2026
source: AI.info: Epoch Capabilities Index | https://ai.info/tracker/benchmarks/eci | All Epoch scores and intervals, as of 24 December 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Read 25 December 2026
faq: Is Claude Opus 5.6 now the best AI model? | It has the highest Intelligence Index score and ties for second on Epoch's index. GPT-6.3 Astra still leads Arena's text and web boards and ranks first overall on Vectofly, by less than a point.
faq: Why is Opus 5.6 missing from Arena Text? | Arena waits until a model has enough votes before publishing a rating. The version of the text board we saw on 25 December did not yet include it.
---
On Wednesday we published a comparison of the two models fighting over the top of the charts, and half of one column said "No result yet". Claude Opus 5.6 had been out for two days and had sat precisely one independent test. We said three results would settle whether its first score was a fluke, and guessed they'd take a few weeks.

They took about a day. Epoch AI has scored it. So have two of Arena's boards. We can now fill in most of the gaps, and the picture is clearer than we expected, if not quite as simple as either company's fans would like.

## Where things stand

| Board | Claude Opus 5.6 | GPT-6.3 Astra | Leader |
|---|---:|---:|---|
| Intelligence Index | 65 | 61 | Opus 5.6 |
| Epoch Capabilities Index | 175 | 175 | GPT-Ada, 177 |
| Arena WebDev | 1,853 | 1,938 | Astra |
| Arena Agent | 1,367 | 1,395 | Claude Fable 5.2, 1,448 |
| Arena Text | No result yet | 1,552 | Astra |

On our own [leaderboard](/leaderboard), [Opus 5.6](/models/claude-opus-5-6) has lost its provisional mark and gone straight in at number two, with a consensus score of 94.7. [Astra](/models/gpt-6-3-astra) stays first on 95.6. You shouldn't read much into a gap that small.

## The three questions we asked

We set out three tests on Wednesday. It seems only fair to mark them.

The first was whether Opus 5.6 would pass 1,900 on Arena's WebDev board, because that's where Astra's advantage was clearest. It didn't. It reached 1,853, which puts it second, 33 points ahead of Opus 5.5 and 85 behind Astra. The margin on that figure is about 21 points either way, from 1,374 votes, so more voting is unlikely to close the gap by itself.

The second was whether it would reach the mid-170s on Epoch's index. It did, on the nose. To one decimal place, both models have 174.7. For something that combines results from more than fifty benchmarks, that's about as level as two rivals can be. Epoch's range for Opus 5.6 runs from 170 to 180, so there's plenty of room for movement.

The third was whether independent coding boards would show the same jump over Opus 5.5 that Artificial Analysis had found. This one's a partial pass. Arena has a separate index for coding agents, and there Opus 5.6 scored 1,432, just ahead of Astra on 1,427 and behind only Fable 5.2. On WebDev, though, the step up from Opus 5.5 was modest.

It's worth remembering how thin some of this evidence still is. Opus 5.6's WebDev rating rests on fewer than 1,400 votes, while older models on the same board have several thousand. Scores built on a small number of votes tend to drift in their first couple of weeks, up as often as down. We'd expect the 1,853 to have moved by the middle of January, though probably not by enough to change its place.

One and a half out of three, then, and the half is a generous one. That's a very good model. It isn't a clean sweep.

## A detail that's easy to miss

There's a small word next to Opus 5.6 on all of Arena's boards, and it matters. The word is "High".

The older Opus 5.5 is listed at its "Max" setting. So is Astra. Opus 5.6 has been entered one or two notches lower, where it thinks for less time and costs less. In other words, these scores probably don't show what it can do flat out.

You can get a rough idea of the difference from Opus 5.5, because Arena lists that model at both settings. On the agent index it has 1,388 at Max and 1,288 at High, a gap of 100 points. We can't assume the newer model would gain as much. If it gained even a third of that, it would draw level with Astra on that board.

The fairer comparison is like with like. High against High, Opus 5.6 beats its predecessor by 79 points on agent work. That's a substantial improvement for a model that costs the same per token.

## The part we'd show to a finance director

Because it was tested at a lower setting, Opus 5.6 was also cheap to run.

{{bars Median cost per agent task on Arena | $ | Claude Opus 5.6 (High)=2.74, GPT-6.3 Astra (Max)=3.94, Claude Fable 5.2 (Max)=11.02}}

It completed a typical agent task for $2.74, in a little over four minutes. Fable 5.2, which leads the board, cost four times as much. On WebDev it's a similar story: $3.64 per app, against $9.49 for Astra and $8.95 for Opus 5.5 at Max.

This changes some of what we wrote on Wednesday. We pointed out then that Astra finished the Artificial Analysis tasks for less money than Opus 5.6, despite its dearer tokens. That's still true at the maximum setting, where the latest figures are $8.71 for Astra and $11.54 for Opus. Turn the dial down a little and the order reverses.

So the answer to "which is cheaper?" depends on how hard you ask it to think. If you're running either of these at full effort because that's what the leaderboard said, it's worth trying the setting below. We looked at [how much the last step is worth](/research/reasoning-effort-is-it-worth-it) earlier in the week, and these numbers support the suspicion that it often isn't worth much.

## The quiet success of Sonnet

Most of the attention has gone to Opus. We think the more useful story for many people may be Claude Sonnet 5.6, which launched the same day at half the price.

It now has three results. It scores 59 on the Intelligence Index, level with Gemini 4 Neon. Epoch puts it at 169, the same as GPT-6.2 Sol and GPT-6 Astra. On Arena's agent index it's fifth, on 1,344, ahead of Neon and only 23 points behind its bigger sibling.

That's enough to put [Sonnet 5.6](/models/claude-sonnet-5-6) fourth on our board. A model priced at $2 in and $10 out has no business being that high, and we'd put it on any shortlist where the budget matters. Its cost per task was less flattering in the Artificial Analysis run, at $7.96, so check your own usage before you celebrate.

## What we're still waiting for

Arena Text is the obvious gap. It's the board that captures whether people *like* a model, and recent Claude models have tended to sit in the middle of its top ten and not at the front. We ran the sums. If Opus 5.6 lands around 1,510, its consensus score slips by two or three points. To draw level with Astra overall, it would need to beat Astra's 1,552 on that board, which no model has managed so far.

We'd also like to see it on the Arena boards at its highest setting, for the reason given above.

And there's a different sort of question hanging over it. On launch day, Anthropic's own documentation described an early version behaving badly in testing, and the evaluation group METR has since published two long reports on Anthropic's internal models. None of that shows up in a benchmark table. We've written about [what METR found](/research/metr-anthropic-assessment) separately, because it deserves more than a footnote.

## Would we change our advice?

A little. On Wednesday we said Astra was the safer general choice and Opus 5.6 the more interesting bet. It's no longer much of a bet. Four boards agree that it belongs in the top handful, and at the High setting it's one of the best bargains among the strongest models.

If you build web interfaces, we'd still start with Astra. If you run agents, analyse documents or write code for a living, we'd now start with Opus 5.6 at High and see whether you ever need to turn it up.

And if you were waiting for January before deciding, you've had an early present. You could do the testing this week, while the office is quiet.
