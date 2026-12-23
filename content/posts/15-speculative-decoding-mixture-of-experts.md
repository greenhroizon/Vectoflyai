---
seo: Speculative Decoding on MoE Models: Why It Can Slow Down
date: 2026-12-23
order: 15
topic: cost-and-speed
alt: A run of arrows racing ahead with several faded and crossed out
title: The speed trick that made one model slower
description: Speculative decoding is meant to make AI faster. When researchers tried it on a popular mixture-of-experts model running on a Mac, it usually did the reverse.
source: Speculative Decoding for Mixture-of-Experts Models | https://arxiv.org/abs/2610.34440 | Read: main text and most appendices
source: Why Speculative Decoding Works Better Than Predicted on Sparse MoE Models | https://arxiv.org/abs/2610.38981 | Title and reference list seen; findings not summarised here
source: The Limits of Speculation | https://arxiv.org/abs/2609.22156 | Title and reference list seen; findings not summarised here
faq: Should I turn off speculative decoding? | Not automatically. If you run a mixture-of-experts model on your own machine, measure your speed with it on and off, then keep whichever is faster.
faq: Does this affect models I use through an API? | Only indirectly. The provider chooses and tunes the method. You would see it as faster or slower output.
---
If you run AI models on your own computer, you've probably come across speculative decoding, and you've probably been told to switch it on. It's one of those optimisations with a lovely explanation. Hardly anybody mentions the circumstances in which it backfires.

A study from October looked into those circumstances. In its main real-world test, on a 30-billion-parameter model running on an Apple laptop chip, turning the feature on made the model slower in 33 cases out of 37.

## The idea

A language model writes one token at a time, a token being a word or part of one. Each needs a full pass through the model, and with a big model that means reading an enormous amount of data from memory for every few letters.

Speculative decoding brings in an assistant. A much smaller, quicker model guesses the next several tokens. The big model then checks all the guesses together in one pass, which takes much less time than producing them one by one. Correct guesses are kept, and at the first mistake you throw away the rest and carry on from there.

If the small model guesses well, you get several tokens for not much more than the price of one. The output is just what the big model would have written alone. It feels like a free lunch, and for many models it's fairly close to one.

## Where the lunch gets expensive

The trouble starts with a design called mixture of experts, which has become very common among large models you can download.

These models are split into many parts, known as experts, and each token uses only a few of them. A model might have 128 experts in a layer and use eight for any given token. That's how you can have a very large model that runs at a tolerable speed: most of it is sitting idle at any one moment.

Now think about what happens when the big model checks eight guessed tokens at once. In an ordinary model, all eight pass through the same machinery, so the data is loaded once and shared. In a mixture of experts, each token may want a different set of experts. Eight tokens could mean loading many times as much as one. The saving you hoped to make by checking them together is used up fetching parts.

It's like sending one person to the shop for eight housemates. If they all want milk, it's a great system. If each of them wants something different from a different shop, you may as well have gone yourself.

## What was measured

The researchers tested several models and engines, but the experiment we'd draw your attention to is the most realistic. They ran Qwen3-30B-A3B, a popular mixture-of-experts model, on an Apple M4 Max using the well-known llama.cpp software. A tiny Qwen model did the guessing. They fed it conversation prompts and measured the speed at different settings.

| Setup | Median speed compared with no speculation |
|---|---:|
| No speculation | 1.00 |
| Guess 1 token ahead | 0.88 |
| Guess 8 tokens ahead | 0.52 |

A figure of 1.00 is ordinary speed. Guessing one token ahead gave a median of 0.88, so about 12% slower. Guessing eight ahead gave 0.52, close to half speed. In 33 of the 37 prompts with complete results, the fastest option was not to guess at all.

It's easy to misread that last figure. Those aren't 37 different computers or 37 different models. They're 37 prompts, on one model, on one machine. It's a clear result for that combination, and it's a hint for others.

## Part of the blame lies with the software

You'd think a clever program would notice when several tokens need the same expert, load it once, and share it. The authors looked at how three popular engines actually behave, and on the short bursts used in speculation, they mostly don't. Each token's experts are handled separately, so the same data can be read more than once.

The reason turns out to be sensible. A version that shares the work does exist, but it has overheads of its own, and for very short bursts those cost more than the sharing saves. By the authors' measurements it starts to pay off only from around five to eight tokens per pass, and on some setups never.

So the slowdown is partly a fact about mixture-of-experts models and partly a fact about today's software. The second part could change with an update. It's quite possible that by the time you read this, somebody has written a version that does better.

Nor is this the last word from researchers. Another October paper has the cheerful title *Why Speculative Decoding Works Better Than Predicted on Sparse MoE Models*, and a third looks at the limits of the approach. We haven't read those closely enough to report on them. Their existence tells you that the matter is still being argued over.

## Finding out for your own machine

Whatever the papers conclude, only your own setup matters to you, and it's easy to test.

Pick about twenty prompts of the kind you really use. Make sure they include your main type of work, because this effect depends on how predictable the text is. Code tends to be easy to guess, being full of repeated names and standard phrases. A short story isn't.

Run them all with speculation switched off and note the tokens per second. Then switch it on with the guess length set to one, and repeat with two, four and eight. Do the whole thing three times, since other programs on your computer will disturb the results, and take the middle figure for each setting.

Then use whichever was fastest. If that's "off", leave it off, however many forum posts tell you otherwise. The whole exercise might take an hour, and on the figures above it could be the difference between a model that keeps up with you and one that doesn't.

## Things that shift the result

A few circumstances are likely to push you one way or the other.

If the model doesn't fit in your fast memory and part of it lives in ordinary memory or on disk, loading extra experts becomes very slow. The penalty for guessing should grow accordingly.

If several people share the machine, the software is probably already processing their requests in groups. There's less idle capacity for speculation to use, and it may simply get in the way. The study tested one user at a time, so it can't tell us how much.

And if your model isn't a mixture of experts, most of this doesn't apply to you. The original reasons to use speculation still stand.

You can usually tell which kind you've got from the name. A label such as "30B-A3B" means 30 billion parameters in total with about 3 billion active at once, which is a mixture of experts. The model's information page will say so as well.

## A wider point about advice

There's nothing wrong with speculative decoding. It's an elegant technique, and it has saved a great deal of time and electricity. What went wrong here is something that happens to most good advice as it's passed along. "This made ordinary models much faster on fast graphics cards" got shortened to "this makes models faster", and then to a tick-box that's on by default.

Speed claims are especially prone to this, because they depend on the hardware, the software, the model and the text, and a benchmark can only ever hold one combination of the four. The authors tried predicting one model's behaviour from measurements of the others. The predictions were out by anything from 9% to 206%.

If even the people who wrote the theory have to measure each model separately, the rest of us probably should too. For hosted models you can skip all of this and look at the results: our [leaderboard](/leaderboard) shows minutes per task wherever an independent lab has published them, and the provider can worry about how it was done.
