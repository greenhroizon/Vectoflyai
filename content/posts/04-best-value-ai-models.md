---
title: The value frontier: which AI models give the most for the money
seo: Best Value AI Models in December 2026
description: Only a handful of models offer the best score at their price. We plot all of them and show which popular choices are beaten on both counts.
date: 2026-12-23
updated: 2026-12-25
note: Corrected on 25 December. The first version used a reseller's price for DeepSeek V4.1 Flash and had no price for Grok 4.7. With the makers' own prices, Muse Ember 1.1 joins the token-price line and seven models are on it.
order: 4
topic: cost-and-speed
alt: A stepped coastline with markers at each corner
source: Artificial Analysis model leaderboard | https://artificialanalysis.ai/leaderboards/models | Scores and cost per task, read 23 December 2026
source: LLM Leaders price table | https://llmleaders.win/ | Token prices, read 23 December 2026
source: OpenRouter model catalogue | https://openrouter.ai/api/v1/models | Token prices, read 23 December 2026
source: Vectofly: our own result for this article | /our-studies#best-value-ai-models | Method and result; worked out from public figures on 25 December 2026
---
Start at the left of this chart, where the cheap models are, and walk right. Every time you reach a red triangle you've found a model that nothing cheaper can match. Economists would call the red line an efficient frontier. We think of it as a coast road with seven stops.

{{frontier}}

The chart uses our latest readings. The stops below use the prices and scores we read on 23 December, so a point or two may differ. Prices are per million tokens, three parts input to one part output.

### $0.14: Muse Ember 1.1, score 37

The cheapest place to get anything useful. [Muse Ember](/models/muse-ember-1-1) is for sorting, tagging and tidying. It won't reason its way through anything hard, and at this price you can't complain.

It's worth being clear about what 37 means. It'll follow a plain instruction and get it right most of the time. Ask it to weigh two conditions against each other and you'll start to see mistakes. If your job is reading ten thousand short messages and putting each in one of five boxes, stop here and don't let anyone talk you further along.

### $0.26: DeepSeek V4.1 Flash 1214, score 38

One more point and one more freedom: you can [download it](/models/deepseek-v4-1-flash-1214).

We show DeepSeek's own price, off-peak. It doubles at busy hours, and other companies sell the same model for less. That's what happens when anyone is allowed to run it.

### $1.38: MiniMax M4, score 43

A long walk for five points. Many people should skip this stop and go straight to the next.

### $2.00: GPT-6.1 Terra, score 47

[Terra](/models/gpt-6-1-terra) is the first model on the road we'd trust with work that has several parts.

It's also a good place to learn how much your job really needs. If Terra gets nine out of ten right, you probably don't need to go on. If it gets six, you do, and now you know why.

### $3.00: Gemini Helium, score 55

The best view on the route. Eight points for one more dollar. If you asked us to stop somewhere without knowing anything about you, we'd stop at [Helium](/models/gemini-helium).

### $4.00: Claude Sonnet 5.6, score 59

Another dollar, another four points. Still a fair trade.

It's level with Gemini 4 Neon, which costs half as much again and so isn't on the line. That doesn't make Neon a bad model. It means you should be able to say what you're paying the difference for.

### $8.00: Claude Opus 5.6, score 65

The end of the road. The last six points double the price.

Whether it's worth it depends entirely on what a mistake costs you. For a contract review, eight dollars per million tokens is nothing. For a chatbot answering questions about opening hours, it's silly.

Three of those seven had been on sale for less than a week when we took the readings. A version of this walk from early December would have had different stops.

Notice how the stops are spaced. The first improvements are cheap, and the last few are where the money goes. Notice as well that nobody owns the road. The seven stops belong to six different companies, so if your organisation has decided in advance to buy from only one, you've already agreed to pay more than you need to somewhere along the way.

## The same walk, paying by the job

Token prices leave out how many tokens a model gets through, which [matters enormously](/research/token-price-is-not-task-cost). Draw the road again using the average cost of a finished task and it bends.

| Model | Cost per task | Intelligence Index |
|---|---:|---:|
| Muse Ember 1.1 | $0.09 | 37 |
| DeepSeek V4.1 Flash 1214 | $0.97 | 38 |
| GPT-6.1 Terra | $1.08 | 47 |
| [GPT-6.2 Sol](/models/gpt-6-2-sol) | $1.14 | 54 |
| Gemini Helium | $3.80 | 55 |
| [Gemini 4 Neon](/models/gemini-4-neon) | $7.52 | 59 |
| [GPT-6.3 Astra](/models/gpt-6-3-astra) | $8.06 | 61 |
| Claude Opus 5.6 | $11.56 | 65 |

If you're setting a budget, use this one. Two things happened to it.

GPT-6.2 Sol appeared from nowhere. On token price it's hidden behind Helium. But it's thrifty, so it lands at $1.14 with a score of 54, and the next model up costs more than three times as much for one extra point.

And Sonnet 5.6 fell off, by 37 cents. Neon reached the same score for that much less, which is far too close to base a decision on.

Look at the climb at the end. You can go from 47 to 54 for six cents a task. Going from 54 to 65 costs more than ten dollars.

Read the table from the bottom up and it answers a different question. What would I give up by going one step back? From Opus 5.6 to Astra you lose four points and save three and a half dollars. From Astra to Neon you lose two points and save fifty cents. From Neon to Helium you lose four points and halve the bill. For any job that a mid-fifties model can handle, it's very hard to justify the climb.

## Is the road really where we drew it?

Scores have a little noise in them, so we shook the map. We nudged every model's Intelligence Index score at random, usually by less than a point, redrew the token-price road, and repeated that 10,000 times.

Six of today's stops hardly moved: Muse Ember, MiniMax M4, Terra, Helium, Sonnet 5.6 and Opus 5.6 stayed on in at least 98% of the redraws. DeepSeek held on in 91%, and SubQ Savant, a newcomer since our December walk, in 76%. The interesting one is Gemini 4 Neon. It's off the road today, and it was on it in half of the redraws. If you'd like to use Neon, don't let one line on a chart put you off.

## Four places the road doesn't go

You'll know these names. Each is beaten on both price and score by something else, so each needs a reason.

**Claude Fable 5.2** scored 62 and charged $32.63 a task, nearly three times what Opus 5.6 cost for a higher score. The reason, if you have one, is long autonomous work, where it leads Arena's agent index.

**Gemini 4 Carbon** scored 55 at $8.80. Helium does that for $3.80. Carbon sits second on Arena's text board, so it may still earn a place in customer-facing writing.

**Grok 4.7** scored 34 at $14.89 a task. The rate isn't to blame: its tokens cost the same as Helium's on our usual mix. It must be using a very large number of them.

**Muse Wonder** scored 40 at $7.83, which looks poor until you notice it's tied for fourth on Arena Text. People like its writing. If that's what you need, this is the wrong map.

## When to leave the road on purpose

The chart assumes the score measures what you care about. If you need translation into Marathi, it tells you very little. It treats every point as equal, when the step from 37 to 43 might decide whether a job can be done at all and the step from 59 to 61 might be invisible.

It doesn't know that your data can't leave the country, that your company has approved exactly two suppliers, or that you need to [run the thing yourself](/research/open-weight-models-gap). It can't see the prompts and habits you've built around the model you have now. A saving of thirty cents a task is worth chasing at a hundred thousand tasks a month. At two hundred, it won't pay for the meeting.

Once a quarter, find the model you're using. If it's on the line or near it, carry on. If it's a long way off, ask what you're getting in return. Sometimes there's a good answer. Quite often somebody picked it in the spring and nobody has looked since.

One last tip if you go shopping: start one stop earlier than you think you need. Plenty of teams buy a 60-point model for a 50-point job.
