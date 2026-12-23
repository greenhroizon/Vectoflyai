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
A university tells its students that its AI detector is wrong only 1% of the time. A first-year is called in. The software has flagged her essay. She says she wrote it herself, all of it, in the library, over two evenings.

How confident should the university be? Most people would say 99%. A paper by researchers at Columbia and Carnegie Mellon gives good reasons to think the answer could be quite a lot lower, and one of them applies even to the best-behaved kind of detector.

## Signing the text without anyone noticing

The paper is about watermarks, which are different from the detectors that try to guess from writing style. A watermark is put there on purpose.

As a model writes, it constantly faces small choices between words that would do equally well. A watermarking system nudges those choices using a secret key. You could read the result all day and notice nothing. But someone holding the key can run a statistical test and see that the choices lean a certain way too often to be chance.

It's an elegant idea, and it's widely regarded as the most dependable form of AI detection, because it doesn't rely on machines and people having different styles. Several major systems for text and images are built on it.

Every such test has a false alarm rate. Now and then, somebody's honest writing will happen to lean the same way. Vendors set the bar so that this happens rarely, and 1% is a typical target.

## One per cent of what?

This is where Nghi Dao, Xiaoyu Wu, Zhiwei Steven Wu and Adam Block come in. They point out that the 1% is usually an average over all the secret keys that *might* have been chosen.

But a company doesn't use all the keys. It picks one, and everybody is judged by it. Some keys happen to be better behaved than others. If yours is a poor one, the average is no comfort to you.

Suppose a factory makes bathroom scales that are accurate on average. Some read a little heavy and others a little light, and it all evens out across the warehouse. You'll own exactly one of them, and if it reads heavy, it'll read heavy every morning.

To see how much this matters, the authors tested 1,000 random keys for each method. They called a key "bad" if its false alarm rate was above 1.5%, when it had promised 1%.

| Method and how its cutoff was set | Bad keys |
|---|---:|
| textGrain, theoretical cutoff | 4.5% |
| KGW, theoretical cutoff | 14.7% |
| KGW, cutoff tuned on sample data | 23.8% |
| Tree-Ring (images), tuned on sample data | 40.1% |
| SynthID (text), tuned on sample data | 100% |

Take KGW, one of the best-known methods for text. Averaged over all keys, its false alarm rate was 0.90%, slightly better than promised. Yet nearly 15% of individual keys broke the promise. If a provider had drawn one of those, all its users would be facing a higher risk of being wrongly accused, and neither they nor the provider would have any idea.

## Tuning it made matters worse

There's a common way to improve a detector. You gather a large sample of ordinary human writing, see how the test behaves on it, and set the bar accordingly. It sounds like good practice. The table shows what happened: the share of bad keys for KGW went *up*, to nearly 24%.

The trouble is that the tuning holds only as long as future text resembles the sample. The authors found that a shift as innocent as moving to Python code was enough to break the guarantee. For the text version of SynthID, as they tested it, every key they tried went over the limit once the cutoff had been set this way.

SynthID is Google's, and well known, so we should be careful about what that means. The detector that Google actually uses isn't public. The authors tested the method as it's been described in print, and say that they can't confirm it matches the real thing.

There's a question here that the paper doesn't test, and which we think is worth raising. If detectors go wrong when the text is unlike the sample, who writes text unlike the sample? People working in a second language might. So might people in technical fields, and anyone with an unusual style. We don't have evidence on how these particular methods treat them. If we were responsible for using one, we'd want some before relying on it.

## A repair, and what it costs

The paper offers a fix as well as a criticism. You can set the bar more strictly, using a formula the authors provide, so that nearly every key keeps its promise and not only the average one.

For KGW, the share of bad keys dropped to zero. The price was tiny. It had been catching 99.8% of genuinely watermarked text, and it still caught 99.3%. If you were choosing a setting, it's hard to see why you wouldn't take that.

Not every method gets off so lightly. Another, called GaussMark, fell from catching 99.4% to 89.4%, so roughly one in ten watermarked texts would now slip through. A provider might reasonably hesitate over that one, but at least it'd be an informed choice.

The authors also ask that anyone offering a watermark publish the spread of false alarms across keys and types of writing, and not a single reassuring average. It's a modest thing to ask. If a company won't tell you, that's informative too.

## Even a perfect 1% is a lot of people

Set the keys aside for a moment and suppose that a detector really does deliver exactly 1%.

A mid-sized university might process 20,000 essays a year. If every one were written honestly, 200 students would still be flagged. At 2%, which some keys in the study exceeded, it would be 400.

Now let's say a hundred essays in that pile really were written by AI, and the detector catches all of them. The university has 300 flags on its desk, and two out of every three point at someone who did nothing wrong. The detector is behaving precisely as advertised. The error's in thinking that "1% wrong" means "99% sure about this student".

This isn't special to watermarks. The same arithmetic applies to medical screening and airport security. It catches people out every time.

## If you use one of these tools

Treat a flag as a reason to have a conversation. It isn't a finding.

Ask the supplier for the false alarm rate on *your* key and *your* kind of writing. They may not know, and it's useful to find that out before there's a dispute. Then try it yourself. Collect a couple of hundred pieces that you're certain were written by people, ideally from before these systems existed, and see how many get flagged. That only gives you a rough figure, but it'll be about your own situation.

Write down in advance what happens after a flag, who looks at it, and what the person can offer in reply. Doing that calmly in September is much easier than improvising in the middle of a complaint.

## If you're the one accused

Ask which tool was used and what false alarm rate it has. Ask whether that figure is an average.

Then show your working. Most writing software keeps a version history, and a document that grew over two evenings, with false starts and deleted paragraphs, is far better evidence than any statistical test. Notes, sources and earlier drafts all help, as does an offer to talk through what you wrote.

You're entitled to point out that a match shows a pattern was present. It doesn't show how it got there.

## Where this leaves watermarks

We came away from the paper thinking better of watermarks in one way and worse in another. As a means of labelling AI images in bulk, or tracing where a flood of spam came from, they're among the best tools anybody has. A mistake there costs little and can be put right.

When it's one person's degree or job, the standard has to be higher. "Right on average" was never the promise that person needed. She needs it to be right about her.
