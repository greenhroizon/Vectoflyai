---
title: 27 December report: Opus 5.6 drops to third without getting worse
seo: AI Model Rankings Report, 27 December 2026
description: Two days, 28 new scores and two new open models. We separate the models that changed from the ones that were only measured more.
date: 2026-12-27
order: 1
topic: rankings
alt: A ranking column where several markers swap places while a scale beside them stays still
source: Arena Text | https://arena.ai/leaderboard/chat/text | Board dated 24 December 2026; the page we opened shows the top 15
source: AI.info: Text Arena | https://ai.info/tracker/benchmarks/arena-text | Copy of the 24 December board, used for places below 15 and for effort settings
source: Arena WebDev | https://arena.ai/leaderboard/code/webdev | Board dated 23 December 2026; top 15
source: AI.info: Code Arena | https://ai.info/tracker/benchmarks/arena-webdev | Copy of the 23 December board, used for places below 15
source: Arena: Claude Opus 5.6 on the agent index | https://arena.ai/leaderboard/agent/models/claude-opus-5.6-high-qen5 | Read through a search listing; ranking updated 23 December
source: AI.info: Claude Opus 5.6 | https://ai.info/tracker/models/claude-opus-5-6 | Text score, interval, votes and effort setting
source: AI.info: Epoch Capabilities Index | https://ai.info/tracker/benchmarks/eci | As of 26 December 2026
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Copy saved 26 December; the lower rows could not be read
source: Ling-3.3-flash model card | https://huggingface.co/inclusionAI/Ling-3.3-flash | Size, licence and context window
source: Penchan: Grok 4.8 release status | https://penchan.co/en/ai/grok/grok-4-8/ | Secondary report of Elon Musk's statements
source: Arena: Hy4.1 Flash on the agent index | https://arena.ai/leaderboard/agent/models/hy4.1-flash-high-pi5c | Read through a search listing
source: Vectofly: our own result for this article | /our-studies#data-report-27-december | Method and result; worked out from our readings of 25 and 27 December 2026
faq: Why did Claude Opus 5.6 fall from second to third? | Arena published its first Text score, 1,494, measured at Medium effort. None of its other scores went down. Without that one result it would still be second.
faq: Which model is first on 27 December 2026? | GPT-6.3 Astra, with a consensus score of 96.0. Claude Fable 5.2 is second on 92.1 and Claude Opus 5.6 third on 89.6.
---
**In one line:** the order changed a lot this time, and the models hardly changed at all.

We last published on 25 December. Since then 29 ranked models have moved at least one place. If you skimmed the table you might think it had been an eventful Christmas. It was, but mostly for the people doing the measuring.

## The top ten, then and now

| Now | Model | Score | On 25 December |
|---:|---|---:|---:|
| 1 | [GPT-6.3 Astra](/models/gpt-6-3-astra) | 96.0 | 1 |
| 2 | [Claude Fable 5.2](/models/claude-fable-5-2) | 92.1 | 3 |
| 3 | [Claude Opus 5.6](/models/claude-opus-5-6) | 89.6 | 2 |
| 4 | [Gemini 4 Neon](/models/gemini-4-neon) | 85.8 | 5 |
| 5 | [Gemini 4 Carbon](/models/gemini-4-carbon) | 83.8 | 6 |
| 6 | [Claude Opus 5.5](/models/claude-opus-5-5) | 83.6 | 7 |
| 7 | [Claude Sonnet 5.6](/models/claude-sonnet-5-6) | 80.3 | 4 |
| 8 | [Gemini Helium](/models/gemini-helium) | 73.5 | 12 |
| 9= | Claude Sonnet 5.5 | 69.8 | 11 |
| 9= | GPT-6 Astra | 69.8 | 10 |

## Where the movement came from

A rank can change for three reasons. A model's score moves. A board measures it for the first time. Or new rivals join the list. Most ranking sites, ours included, show you the total and leave you to guess which one it was.

So we took our 25 December table and applied the changes one kind at a time, counting how many places models moved at each step.

{{bars Places moved, added up across all ranked models | places | Existing scores changed=3, Scores filled in for the first time=49, Two new models added=16}}

Read that first bar again. We had 115 scores on file. Fourteen are different today, and not one of them by more than two points. If nothing else had happened, the whole table would have shifted by three places in total.

The big bar is coverage. This time we could read Arena's text and web boards all the way down, where before we had only seen the upper part. That added 28 scores to models we already listed, and many of them were ordinary, because the best results were the ones we already had.

**That's a fault in our earlier tables, and we should name it.** A model whose weak scores are missing looks better than it is. GPT-6.2 Astra is the clearest case. It was eighth with three boards. Its text score of 1,459 is well down that list, and with it counted the model is joint eleventh. The score isn't bad news that arrived over Christmas. We just hadn't seen it.

## The Opus 5.6 question

Two days ago we wrote that one result was missing for Opus 5.6, and worked out what would happen when it came. If Arena Text gave it 1,500, we said, it would slip to third with a score of about 89.

It got 1,494, from 3,081 votes. It's third, on 89.6.

Before you conclude that people don't like talking to it, look at the setting. Arena tested it at **Medium** effort. Nearly every model above it was entered at High, xHigh or Max. Its agent and web scores were taken at High, and its Intelligence Index score at Max. One model, three settings, and one row in our table.

We follow the same rule for everybody, which is to use the best result each board has published. The rule is fair and it can still give an odd answer. Here is how much depends on this one figure:

| If its text score were | Consensus score | Rank |
|---:|---:|---:|
| Left out | 94.9 | 2 |
| 1,494 (what it got) | 89.6 | 3 |
| 1,503 (level with Opus 5.5) | 91.3 | 3 |
| 1,505 (level with Fable 5.2) | 92.6 | 2 |

Eleven more points on a chat vote would have put it back in second. The margin of error on the score is also about eleven, either way. We'd treat second and third as one shared place until Arena tests it at a higher setting.

[Sonnet 5.6](/models/claude-sonnet-5-6) has the same story. Its first text score, 1,492, was also taken at Medium, and it goes from fourth to seventh.

**Marking our own homework.** On 25 December we predicted that Opus 5.6 would land inside the top ten on Arena Text and outside the top three. It's outside the top fifteen. That's one wrong. The other two predictions are still open.

## Something we can now confirm

In that same article we warned that the Arena scores for Opus 5.6 came from search listings, because every copy of the boards we could open was older than the model. The web board now opens with a date of 23 December, and it shows 1,853, the figure we gave. The agent score of 1,367 appears on Arena's own page for the model, although we could still only read that one through a listing. The [article has been updated](/research/claude-opus-5-6-first-independent-results).

## Two arrivals, both downloadable

**Ling 3.3 Flash** came out on Christmas Day from InclusionAI, part of Ant Group. It scores 41 on the Intelligence Index, one point above DeepSeek's December build and two below Kimi K3.1 Pro, under the plain MIT licence. "Flash" refers to how it runs and not to its size: 560 billion parameters, 25 billion of them active at a time. You'd need a server with several data-centre GPUs. It has one board so far, so it's provisional.

**Hy4.1 Flash** came from Tencent a day earlier. It's a different proposition: 1,106 on the agent index and 1,633 for web apps, neither of which will worry the leaders, at a typical six cents per agent task. It goes in at 28th. Its licence is Tencent's own, so read it before you build a business on it.

**One that didn't arrive:** Grok 4.8. Elon Musk had pointed to the week before Christmas. As of 26 December there was no release, and he was talking about a beta shortly after the holiday. We don't list models that nobody can use.

## What we couldn't check

- The lower part of the Artificial Analysis table didn't load for us. For [GLM-5.4](/models), Step 5, Grok 4.7 and ten or so others, cost and speed are carried over from 25 December.
- Five models have Epoch scores that we didn't see in today's copy, including GPT-Ada. Those are carried over too.
- Two web scores, for MiniMax M4 and DeepSeek V4.1 Flash 1214, come from an earlier reading and don't appear in today's copy.

None of these is likely to have moved much in two days. We'd still rather you knew.

## Should any of this change what you use?

For most people, no. If you chose Opus 5.6 for analysis last week, it's exactly as good at analysis this week. A drop caused by a chat vote at a lower setting has no bearing on contract review.

Two readers might act. If you picked a model from places eight to thirteen on our table, look at it again, because that stretch was the most distorted by missing scores. And if you want open weights with a simple licence and you have the hardware, Ling deserves a trial next to DeepSeek.

The next report will follow when there's enough new to justify one, and no later than our usual three to five days if results keep arriving. The [full table](/leaderboard) and the [update log](/updates) have the rest.
