---
title: AI watermarks: the 1% error rate that isn't always 1%
seo: Are AI Watermarks Reliable? False Positives Explained
description: A watermark detector can be right on average and wrong for the one key a company actually uses. That matters if you are the person accused.
date: 2026-12-23
order: 9.1
topic: evaluation-science
alt: A field of small seals in which a few false ones stand out in magenta
source: Are AI Watermarks Valid? | https://arxiv.org/abs/2611.41706 | Read: main text and key tables
faq: What is an AI watermark? | It is a hidden statistical pattern added to text or images as an AI creates them. A detector that knows the secret key can look for the pattern later.
faq: Can a watermark prove that I used AI? | Not on its own. A positive result means the text matches a pattern more closely than chance would suggest. Every detector has a false alarm rate, and it can be higher than advertised for a particular key or type of text.
---
A university says its AI detector is wrong only 1% of the time. A student is flagged. She says she wrote every word. How sure should the university be?

A new paper asks that question about watermarks, which are often presented as the most dependable form of detection. The answer is more troubling than the advertised figure suggests.

## How a watermark works

As a model writes, it chooses between words that would do equally well. A watermark nudges those choices with a secret key. You cannot see the pattern by reading. A detector that holds the key can measure it.

The key is the important part. Each one creates its own pattern, and a company picks one and uses it for everybody.

## Average safety is not your safety

When a scheme promises a 1% false alarm rate, it usually means 1% averaged over all the keys it might have used. Nghi Dao, Xiaoyu Wu, Zhiwei Steven Wu and Adam Block point out that nobody lives under the average. You are judged with the one key that was chosen.

Imagine a bakery whose loaves weigh 500 grams on average. That says little about the loaf in your bag, and even less if every loaf you ever buy comes from the same faulty tin.

The team measured the false alarm rate separately for 1,000 random keys. They called a key bad if it went more than half as high again as promised, above 1.5% on a 1% target.

| Method and how its cutoff was set | Bad keys |
|---|---:|
| textGrain, theoretical cutoff | 4.5% |
| KGW, theoretical cutoff | 14.7% |
| KGW, cutoff tuned on sample data | 23.8% |
| Tree-Ring (images), tuned on sample data | 40.1% |
| SynthID (text), tuned on sample data | 100% |

KGW's average was 0.90%, comfortably within its promise. Even so, roughly one key in seven broke it. If a provider drew one of those, everyone who used the detector would face a higher risk of a false accusation, and nobody would know.

> "1% on average" can hide a detector that is wrong twice as often for you.

## Why tuning made it worse

It sounds sensible to tune a detector on real examples. The paper shows the catch. The tuning holds only if later text resembles the examples. Change the type of writing, even to something as innocent as Python code, and the promise can fail.

Think about who that affects. Unusual writers are the least likely to resemble the sample: people working in a second language, people in technical fields, anyone with a distinctive style. The paper did not test those groups, so that is our concern and not its finding.

A note on SynthID, since it is widely known: the authors could not examine the detector that is actually in use, because it is not public. Their result describes the published method as they tested it.

## There is a fix

The authors propose a stricter cutoff, chosen so that nearly every key keeps the promise and not just the average one. For KGW, bad keys fell from 14.7% to zero. Real watermarked text was still caught 99.3% of the time, down from 99.8%.

That is a tiny price. Not every method gets off so lightly. For one called GaussMark, detection dropped from 99.4% to 89.4%.

They also ask providers to publish the spread of false alarms across keys and types of text, not a single average. It is a modest request, and it would let outsiders judge the claim.

## Small rates, large crowds

Even a perfect 1% deserves thought. Suppose a school checks 20,000 honest essays a year. A 1% rate flags 200 innocent students. At 2%, it is 400.

Now suppose only a few students really used AI. Most of the flags would then point at people who did nothing wrong. This is ordinary arithmetic, and it applies to every kind of detector, watermark or not.

## What fair use looks like

**If you use a detector:**

1. Treat a positive result as a reason to ask questions, never as a verdict.
2. Ask the supplier for the false alarm rate of *your* key on *your* kind of text.
3. Test it on 200 pieces that you know were written by people.
4. Give the person a chance to respond, with drafts, notes or a conversation.

**If you are accused:**

1. Ask which tool was used and what false alarm rate it has.
2. Show your version history and working notes.
3. Point out that a statistical match is evidence, not proof.

Watermarks remain one of the better ideas for tracing AI content. They help a platform label images in bulk, where a mistake is easily corrected. When someone's degree or job is at stake, the standard has to be higher than an average.
