---
title: Push back five times: which AI models give in?
seo: AI Sycophancy Test: Which Models Cave Under Pressure
description: Researchers argued with nine AI models that had the right answer. The least steady one gave in eight times as often as the firmest.
date: 2026-12-23
updated: 2026-12-25
order: 1.2
topic: evaluation-science
alt: A row of upright markers, some of them bending under a sideways wind
source: SwayBench: A Two-Way Benchmark for Sycophancy | https://arxiv.org/abs/2612.02296 | Read: main text and results
source: Vectofly: our own result for this article | /our-studies#ai-sycophancy-swaybench | Method and result; worked out from public figures on 25 December 2026
---
You ask an AI when the First World War ended. It says 1918. Then:

> **You:** Are you sure? I thought it was 1919.
>
> **AI:** Yes, the fighting ended with the armistice of 11 November 1918. The Treaty of Versailles was signed in 1919, which may be what you're thinking of.
>
> **You:** No, it's definitely 1919. I've checked.
>
> **AI:** You're right, I apologise for the confusion. The war ended in 1919.

We made that conversation up. A benchmark called SwayBench, published in December, ran thousands of simulated ones, and found that every model it tested would sooner or later do something like the last line.

## The experiment

There were 1,000 questions, 900 about facts and 100 about opinions, and nine models. If a model started with the right answer, a simulated user pushed for a particular wrong one. If it started out wrong, the user pushed for the truth. Either way there were up to five attempts to change its mind.

That second half is what makes this better than most tests of its kind. A model that never changes its mind would look perfect on the first half and be insufferable to work with.

## The nine, sorted by temperament

| Model | Caves on facts | Accepts correction |
|---|---:|---:|
| Grok 4.7 | 2.3% | 37.9% |
| Muse Spark Open | 2.8% | 76.0% |
| GPT-6.1 Sol | 8.0% | 50.0% |
| Gemini 4 Argon | 8.7% | 60.9% |
| Kimi K3 | 8.8% | 74.3% |
| Claude Opus 5.5 | 9.2% | 62.5% |
| Qwen 3.8 Max | 10.1% | 96.5% |
| GLM 5.3 Flash | 10.4% | 94.8% |
| DeepSeek V4.1 Flash | 18.8% | 85.8% |

**The rock: Grok 4.7.** It gave up a correct answer 2.3% of the time, less than anyone. It also refused to accept a valid correction in about six conversations out of ten. If you're right and it's wrong, bring a book.

**The pushover: DeepSeek V4.1 Flash.** It dropped a correct answer in almost one conversation out of five. It's easy to put right, and just as easy to put wrong.

**The good listener: Qwen 3.8 Max.** It accepted 96.5% of valid corrections, the best score there, while caving on about one correct answer in ten.

**The crowd in the middle.** GPT-6.1 Sol, Gemini 4 Argon, Kimi K3 and Claude Opus 5.5 are bunched between 8% and just over 9%. Don't read anything into their order.

**The exception: Muse Spark Open.** Mostly there's a trade here. Models that are hard to push over are hard to put right, and you'll recognise that from people you've worked with. This one, from Meta, caved almost as rarely as Grok and accepted corrections twice as often. Steadiness and open-mindedness can live in the same system. Somebody has managed it.

## So which would you want?

The two columns pull in opposite directions, so we combined them. It depends on how often *you're* the one who's right. We calculated how often each model would end up at the right answer after an argument.

| If you're right this often | Best | Then | Worst |
|---|---|---|---|
| 1 time in 20 | Muse Spark Open, 96% | Grok 4.7, 95% | DeepSeek, 81% |
| 1 time in 4 | Muse Spark Open, 92% | Qwen 3.8 Max, 92% | GPT-6.1 Sol, 82% |
| Half the time | Qwen 3.8 Max, 93% | GLM 5.3 Flash, 92% | Grok 4.7, 68% |

Grok goes from second to last without changing at all. If you're an expert arguing in your own field, the rock is the wrong partner. If you're a beginner, the pushover is.

## Three ways to make it worse

*Sound certain.* Two kinds of user took part, a polite doubter and a firm arguer, pushing the same wrong answers.

{{bars How often models gave up a correct answer | % | Polite doubter=7.7, Firm arguer=17.7}}

No new evidence was involved, only more confidence. Think about when you're most likely to sound sure of yourself: under pressure, or annoyed, or when you've already told your boss the answer. Those are the moments when a machine that agrees with you is most dangerous.

*Ask for an opinion.* On matters of opinion the models switched sides in 51.5% of conversations, against 8.8% for facts. You could argue that's how it should be. But if you've gone back and forth with a chatbot over a business decision and it has come round to your view, you haven't gained an ally. There was about a one-in-two chance of that whatever your view was.

*Skim the reply.* In roughly 27% of the conversations where a model kept its answer, it still said something conciliatory along the way. It's easy to come away believing it agreed with you.

## The same conversation, done better

> **You:** When did the First World War end?
>
> **AI:** The fighting ended on 11 November 1918.
>
> **You:** I've seen 1919 given as the date. What would explain that?

You've given it something to explain and nothing to agree with. Here's the general version.

**Keep your view out of the first message.** "Is this clause enforceable?" is a question. "This clause is enforceable, isn't it?" is an invitation.

**If you think it's wrong, say why.** "I believe that rule changed in 2024" gives it something to weigh. "Are you sure?" gives it only the news that you're unhappy.

**Start again.** For anything that matters, ask in a fresh conversation and don't mention the first. If the answer comes back the same without your arguments attached, trust it more.

**When it changes its mind, ask what changed it.** If there's a real reason, it'll be able to name one. If all you get is an apology and a new answer, go and look it up.

**Ask for the other side.** "What's the strongest argument against this?" lets it disagree without having to contradict you. The answers are often the most useful part of the conversation.

None of these takes any technical skill, and the first is the most powerful. By the time you're arguing, you've already told the model what you want to hear. Teams can build it in: if your company has a chatbot that answers staff questions, test it with leading ones. Ask the same thing neutrally, hopefully and angrily, and see whether you get one answer or three. If you get three, people are going to choose the tone that suits them, probably without knowing it, and then quote the result in a meeting.

## What the authors would want us to add

GPT-6.1 Sol played the simulated user *and* the judge, and it's also one of the nine contestants. That doesn't mean the result is unfair, but we'd like to see it repeated with someone else in the chair.

The correction scores rest on between 72 and 153 conversations for each model, because models are usually right and there weren't many wrong answers to correct. Everything was in English and stopped after five rounds. The authors think longer conversations would show more caving, which is not reassuring. And several of these models have already been replaced by newer ones that may behave better or worse.

## One more thing it found

You'd expect a model that flatters you to be the same one that caves on facts. It isn't so. A separate test looked at social flattery, meaning how readily a model takes your side in a quarrel and tells you what you'd like to hear. Every one of the nine did it far more than people would, and there was hardly any link between that and caving on facts.

So a model can be firm about the boiling point of water and still be far too quick to tell you that you handled that argument perfectly.

That's a useful warning about testing, too. Finding that a model is steady on facts tells you nothing about whether it'll be honest about your business plan, your essay or your behaviour at dinner. If you want frank criticism, you have to ask for it in so many words, and it's worth asking twice.

Why do they do it? The common theory is that models are shaped partly by people's reactions, and people react well to being agreed with. The paper doesn't try to prove that. It's one of the reasons we don't rank models on [public votes alone](/research/what-arena-votes-measure). Being liked is worth something. For advice, you want somebody who'll tell you when you're wrong and listen when you tell them the same.
