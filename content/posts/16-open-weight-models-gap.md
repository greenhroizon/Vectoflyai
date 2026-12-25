---
title: How far behind are open-weight models? It depends on the ruler
seo: Open-Weight vs Closed AI Models: The Gap in December 2026
description: On one index, the best open-weight models trail by 22 points. On another, they match closed models from three to six months earlier.
date: 2026-12-23
updated: 2026-12-25
note: Corrected on 25 December. We first described Kimi K3.2 Flash and MiniMax M4 as downloadable. Their makers have promised the weights, but we found no sign that either had been released. We have also added DeepSeek V4.1 Flash 1214, whose MIT licence we have now confirmed, and changed the section on cost to match.
order: 16
topic: rankings
alt: Two climbing paths, the second following the first a few steps behind
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores and cost per task, read 23 December 2026
source: LLM Leaders | https://llmleaders.win/ | Epoch index values and release months, read 23 December 2026
source: Kimi K3.1 Pro: specs, price and open weights | https://www.yottalabs.ai/post/kimi-k3-1-pro-specs-price-open-weights-benchmarks | Used for the weights release, size and licence
source: MiniMax M4 is called open-weight | https://oneaiapikey.com/resources/blog/minimax-m4-open-weights-status | Used for the status of the MiniMax M4 weights
source: Moonshot launches Kimi K3.2 Flash | https://opentools.ai/news/kimi-k3-2-flash-pricing-benchmarks-open-weights | Search summary only; used for the status of the weights
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Copy of the WebDev board of 22 December 2026
source: Vectofly: our own result for this article | /our-studies#open-weight-models-gap | Method and result; worked out from public figures on 25 December 2026
---
*Questions about open-weight models, in the order they tend to come up. Figures are from 23 December unless we say otherwise.*

**What counts as "open"?**

An open-weight model is one whose trained innards have been published, so you can download it and run it on your own machines. A closed model lives on its maker's servers and you rent access.

**Which is the best one I can download today?**

[Kimi K3.1 Pro](/models/kimi-k3-1-pro), with 43 on the Intelligence Index. [DeepSeek V4.1 Flash 1214](/models/deepseek-v4-1-flash-1214) is next with 38.

**And the best closed one?**

Sixty-five.

{{bars Intelligence Index, leading closed models and the best open-weight one | - | Claude Opus 5.6 (closed)=65, GPT-6.3 Astra (closed)=61, Gemini 4 Neon (closed)=59, Kimi K3.1 Pro (open)=43, DeepSeek V4.1 Flash 1214 (open)=38}}

**Ouch.**

Yes. [GPT-6.1 Terra](/models/gpt-6-1-terra), which OpenAI sells as a budget option, scores 47. By this measure the finest model you can own sits slightly below the cheap end of what you can rent. Plenty of people stop reading here.

**Should I?**

No, because there's a fairer way to ask. Don't count points. Ask *when* closed models had the score the best open one has now. Epoch AI's index lets you do that.

| Model | Type | Released | Epoch index |
|---|---|---|---:|
| Claude Opus 4.8 | Closed | May 2026 | 160 |
| GPT-5.6 Terra | Closed | July 2026 | 161 |
| **Kimi K3.1 Pro** | Open weights | October 2026 | 161 |
| GPT-5.6 Sol | Closed | July 2026 | 163 |
| Claude Fable 5 | Closed | June 2026 | 164 |

Kimi came out in October, with the weights in early November. So it arrived somewhere between three and six months after closed models reached the same level. If you were happy with what a leading closed model did for you last summer, you can now have something comparable on your own hardware.

We're reading that off one index with a few models near the line, so "three to six" is as precise as we'd care to be.

**How can both be true?**

The front of the field moves so fast that a short delay turns into a wide gap in points. It's like being half a lap behind a very quick runner.

**Does it matter which I believe?**

It matters which one you *use*. If you're choosing a model today, points tell you what you'd give up right now. If you're planning a system that'll run for three years, months tell you how long you'd have to wait for the open side to reach whatever the closed side can do this morning. A lot of bad decisions come from using the first ruler for the second job.

**Is there anything they're best at?**

Not quite, but close. On Arena's WebDev board of 22 December, Kimi K3.2 Flash was fifth with 1,776, ahead of GPT-6 Astra, Gemini 4 Neon and Gemini 4 Carbon.

On the Intelligence Index it's well behind all three. That's the point worth remembering. Averages can hide a specialist, and nobody needs a model that's good at everything. You need one that's good enough at what you do.

**So I can download that?**

Not yet. Moonshot has promised the weights for [Kimi K3.2 Flash](/models/kimi-k3-2-flash), and MiniMax has promised them for [M4](/models/minimax-m4). As far as we can find, neither has released them. We got this wrong ourselves at first. Wait for the files before you build a plan around them.

**At least it's cheaper, surely?**

That isn't a safe assumption.

| Model | Cost per task | Minutes per task | Index score |
|---|---:|---:|---:|
| Kimi K3.2 Flash (weights promised) | $1.54 | not listed | 43 |
| MiniMax M4 (weights promised) | $1.91 | 32.0 | 43 |
| Kimi K3.1 Pro | $4.59 | 40.5 | 43 |
| DeepSeek V4.1 Flash 1214 | $0.97 | not listed | 38 |
| GPT-6.1 Terra (closed) | $1.08 | 17.3 | 47 |
| GPT-6.2 Sol (closed) | $1.14 | 11.5 | 54 |

These are average costs for the Artificial Analysis tasks, using each model through an API. The closed models in the bottom two rows beat everything above them that scores in the forties, on price and on score. DeepSeek undercuts them by a few cents and gives up nine points or more to do it. The likely reason is that the closed ones [reach an answer with less writing](/research/token-price-is-not-task-cost).

**Is that true across the board, or did you pick awkward examples?**

We checked all of them, using our 25 December data. Eleven open models have an Intelligence Index score, and twenty closed ones do.

| | Open | Closed |
|---|---:|---:|
| Median score | 34 | 51.5 |
| Median cost per task | $1.67 | $3.80 |
| Median cost per point | 5.1 cents | 9.4 cents |
| Best score for under $2 a task | 40 | 54 |

So the typical open model *is* cheaper, even for each point it scores. It's the best closed bargains that spoil the picture. If you set a budget of $2 a task, renting gets you 14 more points.

**What if I host it myself?**

Different sum. The hardware costs the same whether it's busy or idle, so it can work out very well running day and night, and very badly for an hour each morning. Work out how many hours a day it would be occupied. Then halve that, because everyone overestimates.

**Is there a middle way?**

Yes, and it's the one many people overlook. You can rent an open model from a hosting company. You don't get the full privacy of your own building, but you do get a choice of sellers, a fixed version and the option to bring it in-house later. For a small team it's often the sensible first step, because you find out whether the model is good enough before you spend anything on hardware.

**Then why would anyone bother?**

For reasons that don't appear on a leaderboard.

- *Your data stays put.* For a hospital, a law firm or a government department, that can end the discussion.
- *It won't change under you.* A model you've downloaded behaves next year just as it does today.
- *You can train it further* on claims, case notes, or a regional language the big companies have neglected.
- *You aren't tied to one seller.* If a hosting company puts its prices up, another can run the same model.

**Can I use it commercially?**

Read the licence, all of it. DeepSeek uses the MIT licence, which allows almost anything. Kimi K3.1 Pro adds conditions for very large businesses. Others limit commercial use or the number of users. Where our tables say "Check licence", we haven't confirmed the terms.

**Will it run on my laptop?**

Kimi K3.1 Pro has 2.8 trillion parameters and takes up about 1.56 terabytes, so no. Smaller open models are much easier to live with, and they'll score well below the figures quoted here. When someone tells you open models have caught up, ask which one they mean and what it's running on.

**What would you do?**

If you need control over your data, or stability, or the ability to adapt the model, choose open weights with a clear conscience. The quality is good enough for a very large share of ordinary work.

If you need the best result available, or the lowest cost for a solid mid-level one, the closed models have the better of it.

Lots of organisations will sensibly do both: an open model in-house for anything sensitive and for the routine work that keeps the hardware busy, and a rented one for the occasional hard problem.

**How would I start?**

Take thirty examples of your own work and run them through DeepSeek and one closed model at a similar cost per task. Hide the names and mark them, using the method in [our guide](/research/how-to-choose-an-ai-model). If you can live with the open one's mistakes, you have your answer. If you can't, build your system so the model can be swapped, and try again in three months.

**Will the gap close?**

In months, we'd plan on it staying roughly where it is. If the pattern on Epoch's index holds, something you can download next summer will match the closed models topping the charts this Christmas. In points, we wouldn't bet much either way.
