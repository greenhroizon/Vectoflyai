---
title: AI watermarks: the 1% error rate that isn't always 1%
seo: Are AI Watermarks Reliable? False Positives Explained
description: A watermark detector can be right on average and wrong for the one key a company actually uses. That matters if you are the person accused.
date: 2026-12-23
updated: 2026-12-25
order: 9.1
topic: evaluation-science
alt: A field of small seals in which a few false ones stand out in magenta
source: Are AI Watermarks Valid? | https://arxiv.org/abs/2611.41706 | Read: main text and key tables
source: Vectofly: our own result for this article | /our-studies#ai-watermark-false-positives | Method and result; worked out from public figures on 25 December 2026
---
**To whoever runs the AI detector at your university, school or company**

You've been told that it's wrong only 1% of the time. This is a letter about that number.

Suppose the software flags a first-year's essay. She says she wrote it herself, all of it, in the library, over two evenings. How confident should you be that she's lying? Most people would say 99%. A paper by researchers at Columbia and Carnegie Mellon gives good reasons to think the right answer could be a great deal lower.

It concerns watermarks, which are supposed to be the dependable kind of detection. As a model writes, it constantly faces small choices between words that would do equally well. A watermarking system nudges those choices using a secret key. You could read the text all day and notice nothing, but someone holding the key can run a test and see that the choices lean a certain way too often to be chance. No guessing about style is involved. Several major systems are built on it.

Here's the first thing we'd like you to know.

**The 1% is an average over keys, and you only have one.**

Nghi Dao, Xiaoyu Wu, Zhiwei Steven Wu and Adam Block point out that the promise usually covers all the secret keys that *might* have been chosen. Your supplier picked one, and everybody is judged by it. Think of a factory that makes bathroom scales which are accurate on average. Some read a little heavy, others a little light, and it evens out across the warehouse. You own exactly one of them. If it reads heavy, it'll read heavy every morning.

The authors tested 1,000 random keys for each method and called a key "bad" if its false alarm rate was above 1.5%, when it had promised 1%.

| Method and how its cutoff was set | Bad keys |
|---|---:|
| textGrain, theoretical cutoff | 4.5% |
| KGW, theoretical cutoff | 14.7% |
| KGW, cutoff tuned on sample data | 23.8% |
| Tree-Ring (images), tuned on sample data | 40.1% |
| SynthID (text), tuned on sample data | 100% |

KGW is one of the best-known methods for text. Averaged over all keys, its false alarm rate was 0.90%, better than promised. Nearly 15% of individual keys broke the promise anyway. If yours were one of those, neither you nor your supplier would have any idea.

The second thing.

**Tuning it on sample essays can make it worse.**

It sounds like good practice: gather a lot of ordinary human writing, see how the test behaves, and set the bar to match. In the study, that pushed KGW's share of bad keys *up*, to nearly 24%. The tuning holds only while future text resembles the sample, and a shift as innocent as moving to Python code was enough to break it.

You'll have noticed the last row of that table. SynthID is Google's, so we should be careful. The detector Google actually uses isn't public. The authors tested the method as it's been described in print and can't confirm it matches the real thing.

Which raises a question the paper doesn't test. If detectors go wrong on text unlike the sample, who writes text unlike the sample? People working in a second language might. So might people in technical fields, and anyone with an unusual style. We don't have evidence on how these methods treat them. In your position, we'd want some.

The third thing has nothing to do with keys.

**Even a perfect 1% accuses a lot of honest people.**

Say you process 20,000 essays a year, all honestly written. At exactly 1%, you'll flag 200 of them.

Now say a hundred of the 20,000 really were written by AI, and the detector catches every one. You have about 300 flags on your desk. Two out of three point at someone who did nothing wrong, and the detector is behaving precisely as advertised. "Wrong 1% of the time" was never the same as "99% sure about this student". The same arithmetic applies to medical screening and airport security, and it catches people out every time.

Run the sum with your own numbers before you do anything else. How many pieces of work do you check in a year? What share do you honestly believe were written by a machine? If the second number is small, most of your flags will be mistakes however good the software is. If you've been treating each one as a probable cheat, that means you've already been unfair to somebody.

We've done it for you at a few settings. This is the share of flags that would land on honest writers, assuming the detector catches every machine-written piece.

| Really AI-written | At 1% false alarms | At 1.5% | At 3% |
|---|---:|---:|---:|
| 1 in 200 | 67% | 75% | 86% |
| 1 in 50 | 33% | 42% | 60% |
| 1 in 10 | 8% | 12% | 21% |

The key you were given moves you from left to right in that table. You can't see it happening.

None of this means that nobody cheats. Some people do, and it's maddening to mark their work. But a tool that can't tell you which of three flagged students did it hasn't solved that problem. It has given you two new ones.

So what would we ask of you?

**Ask your supplier two questions.** What's the false alarm rate on *our* key? And on *our* kind of writing? They may not know, and it's useful to find that out before there's a dispute. The authors want suppliers to publish the spread across keys and not a single reassuring average. That's a modest thing to ask. If a company won't tell you, that's informative too.

**Ask for the strict setting.** The paper includes a formula that makes nearly every key keep its promise. For KGW it took bad keys to zero, and the method still caught 99.3% of watermarked text, down from 99.8%. It's hard to see why anyone wouldn't take that. Other methods pay more. One called GaussMark fell from 99.4% to 89.4%, so there you'd have a real choice to make.

**Test it yourself.** Collect a couple of hundred pieces you're certain were written by people, ideally from before these systems existed, and count the flags. It's a rough figure, but it'll be about your own situation.

**Write down now what happens after a flag.** Who looks at it, and what can the person offer in reply? Doing that calmly in September is much easier than improvising in the middle of a complaint.

**Treat a flag as the start of a conversation.** It isn't a finding.

**And if you're reading this because you're the one who was flagged,** ask which tool was used, what its false alarm rate is, and whether that figure is an average. Then show your working. Most writing software keeps a version history, and a document that grew over two evenings, with false starts and deleted paragraphs, is far better evidence than any statistical test. Offer to talk through what you wrote. You're entitled to point out that a match shows a pattern was present. It doesn't show how it got there.

There's one more thing you could do, and it costs nothing. Tell people the rules before they write. Say which tools are allowed, ask them to keep their drafts, and explain that a flag leads to a chat and not a hearing. Honest students will be relieved. The others will at least know that somebody is going to ask them about paragraph three.

We don't want to talk you out of watermarks. For labelling AI images in bulk, or tracing where a flood of spam came from, they're among the best tools anybody has. A mistake there costs little and can be put right. When it's one person's degree, "right on average" isn't the promise she needs.

Yours,

The Vectofly Team
