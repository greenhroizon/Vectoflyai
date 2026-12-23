---
title: Why AI rankings disagree: one week, seven boards, four winners
seo: Why AI Leaderboards Disagree on the Best Model
description: In one December week, seven ranking sites and boards put four different models in first place. Each had a good reason.
date: 2026-12-23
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

It would be easy to conclude that the whole business is nonsense. It isn't, and the reasons for the split are more useful than any of the individual rankings. Each of these sites had to make the same handful of decisions, and they made them differently. Once you know what the decisions are, you can predict how a ranking will behave before you scroll to the top of it.

## Who gets to compete

The simplest difference is who was allowed on the list.

LLM Leaders put GPT-Ada first. Most of the others don't mention it. That's because Epoch AI has published results for a model by that name, and LLM Leaders draws on Epoch's data, while sites that only list models you can buy have nothing to list. We found no public price for it ourselves, which is why it carries a provisional mark on our own board.

Timing matters as well. Claude Opus 5.6 came out on 21 December. BenchLeader had it at number one the next day. AIHOT, when we looked, still had Claude Fable 5.2 at the top and Opus 5.5 in fourth, with no sign of the newer model among its leaders. Neither site was wrong. One was just quicker to the door.

So before comparing two rankings, check that they contain the same models. It sounds too obvious to say, and it explains a surprising share of the arguments you'll see online.

## What they think "good" means

Arena asks members of the public which of two answers they prefer. Artificial Analysis gives models hard tasks and checks the results. You could defend either as the right way to measure quality, and they reward different things.

Take [GPT-6.2 Sol](/models/gpt-6-2-sol). It scores 54 on the Intelligence Index, within a point of several flagships. It's nowhere in the Arena Text top ten. Claude Opus 4.6 is in that top ten, tied for eighth, although it's several generations old and has long since been overtaken on exams. People evidently like the way it writes.

Which matters more to you depends on what you're doing. If your product is a chat window, the public's taste is close to the thing you're selling. If your product is a tax calculation, it's close to irrelevant. We've written separately about [what those votes do and don't capture](/research/what-arena-votes-measure).

## What they do about missing results

Every new model arrives with gaps in its record, and a ranking has to do something about them.

One option is to leave the model out until it has enough results. Another is to estimate the missing ones from the results you do have. A third is to rank it immediately on whatever exists and correct it later. BenchLeader took something like the third route with Opus 5.6. Its changelog for 21 December has the model at 90.5 on its highest setting and 88.2 on the next one down. A day later the front page showed 87.6 for that second setting. Six-tenths of a point is a small correction, but it happened within 24 hours, and it's typical of how early scores drift as evidence comes in.

Our own approach is to hold back the rank number until two boards have measured a model. That costs us something. For a few days after any big release, our board looks behind the news. We'd still rather be late than have to walk back a headline.

## Whether they'll admit to a tie

This is the decision we wish more sites would think about.

BenchLM scored GPT-6.3 Astra at 95.2 and Claude Fable 5.2 at 93.2. It could have printed those as first and second and nobody would have complained. Instead it pointed out that the 90% intervals around the two scores overlap, and said the models share the top spot.

BenchLeader does something similar by printing its margin of error. Its leader was three points ahead with a margin of five either way. Read carefully, that means the order of the top few could easily be different if the same tests were run again. Read quickly, it says there's a winner.

Most tables give you only the second version. When you see a ranked list with no margins at all, you should assume there's a cloud of uncertainty around each position that somebody chose not to draw.

## The bit where they agree

It would be a mistake to come away thinking the rankings contradict each other. The arguments are nearly all about the order within a small group. GPT-6.3 Astra, Claude Fable 5.2, Claude Opus 5.6, [Gemini 4 Neon](/models/gemini-4-neon) and Gemini 4 Carbon turn up near the top of almost every list that includes them. Nobody serious is putting a budget model in first place.

We wanted to put a number on that, so we took the 17 models in our data that have both an Intelligence Index score and an Epoch Capabilities Index score, and compared the two orderings. The rank correlation came to 0.97, where 1.0 would mean the lists were identical. Seventeen models is a small sample, and the two indexes probably share some underlying tests. Even so, these are separate teams using quite different methods, and they've arrived at nearly the same list.

The agreement falls apart when you bring in public voting. Among the seven models that have both an Intelligence Index score and an Arena Text score, the correlation is only 0.29. With so few models, and all of them strong, that figure is shaky. But it fits everything else we've seen. Capability tests agree with each other far more than they agree with popular taste.

## A ten-minute method

You don't need to read seven sites. Two are plenty if you pick them well.

Start with whichever board is closest to your own work, and write down its top five. For a front-end developer that's Arena WebDev; for someone building automated workflows it's an agent board; for general analysis it's an index like the one from Artificial Analysis. Then look the same five up on a second board that works in a completely different way. Anything that holds up on both goes on your shortlist.

Next, throw away the order. If two models are separated by less than the published margin, or by a couple of points where no margin is given, treat them as level. This is harder than it sounds, because a numbered list is a persuasive thing.

What's left will usually be two or three names. Choose between them on price, speed, and what happens when you try them on your own material.

## Why rankings jump around

A last word on sudden changes, since they cause the most excitement. When a model you use drops three places overnight, it's rarely because the model got worse. Usually something else was added above it. Sometimes the test itself moved to a new version, which resets the scale. Occasionally a missing result finally arrived and dragged an average up or down.

Good sites keep a changelog, and it's the first thing to check. If the site doesn't have one, wait a week. A real change in quality will still be there, and a quirk of the arithmetic usually won't.

We keep [our own log](/updates) for that reason. It's the least glamorous page on this site, and if you use rankings to spend money, it might be the most useful.
