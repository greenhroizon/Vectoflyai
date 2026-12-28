---
title: The AI judge changed its mind. Nothing else had changed
seo: LLM Judge Reliability: How Many Runs Before You Trust It?
description: AI models now mark other AI models' work, and can give a different verdict on the same answer. We worked out how many repeats you need.
date: 2026-12-28
order: 1.02
topic: evaluation-science
alt: A set of scales drawn several times over itself, tipping left in some outlines and right in others
source: Necessary, Not Sufficient, and No Longer Available | https://arxiv.org/abs/2606.26185 | Read: version 3, November 2026, up to the second grader's search. The final sections didn't load for us
source: The Coin Flip Judge? | https://arxiv.org/abs/2606.13685 | Read: main results and recommendations. We couldn't load its limitations section
source: Vectofly: our own result for this article | /our-studies#ai-judge-changes-its-mind | Method and result; worked out on 28 December 2026
faq: Does setting the temperature to zero make an AI judge consistent? | It helps and isn't a full cure. In one study, changed verdicts fell from 13.3% to 2.8% for one judge and from 13.9% to 7.9% for another. Several of the newest models no longer accept the setting.
faq: How many times should I run an AI judge? | It depends on how close the call is. If the judge is right 90% of the time on an item, three runs and a majority vote give 95% reliability. At 70% you need 17.
---
*An answer is marked "pass". You run the same marking again, with the same answer, the same instructions and the same model. This time it's a "fail".*

## Exhibit A: the coin

Marking by hand is slow, so companies use one AI model to grade another. The judge reads two answers and says which is better, or reads one and says whether it passes. A growing share of AI testing works this way.

Abel Yagubyan, an independent researcher, asked two OpenAI models to judge the same pairs of answers 50 times each. Across 29 questions, a repeat gave a different verdict about **13% of the time** for one and 14% for the other.

An average like that hides the interesting part. On half the questions the judge was steady, with changes 4% to 6% of the time or less. On 8 of the 29 it changed its mind more than one time in five. On the worst, it was close to tossing a coin.

So it isn't that judges are vaguely unreliable. They're reliable on easy calls and unreliable on close ones, and *they don't tell you which is which*.

## Exhibit B: the missing switch

Anyone who has worked with these models will have an objection ready. There's a setting called temperature, which controls how much chance goes into each answer. Set it to zero, and the model should do the same thing every time.

It helps. In the same study, one judge's changed verdicts fell from 13.3% to 2.8%. The other's fell only to 7.9%, and one question still split down the middle.

Now for the twist. Hiroki Tamba, of the Tamba Research Academy, checked in October and November whether you can still set it. **On many current models, you can't.** Anthropic's newest interface refused a temperature of zero for all 15 models it listed. On OpenAI's standard interface, five recent models accepted only the default. There are ways round it for some of them, at the cost of switching off their reasoning.

The advice that half the internet gives for this problem is being retired by the companies themselves.

## Exhibit C: a steadier judge, with a catch

You might expect that to make things worse. Oddly, newer judges looked *better* on the first test. Tamba gave Claude Opus 5.5 and Opus 4.8 seven tricky items, 700 times in all, and got the same verdict every time. (A month later, Opus 4.8 broke ranks once in 350.)

Then he went looking for items that would trouble Opus 5.5. He screened about 2,000 and found 45 where it kept splitting, even over 50 tries.

He took those 45 to two OpenAI judges. One was unsure about 21 of them, the other about only 6. On three, the OpenAI judges were each completely certain, and **certain of opposite things**.

A judge that never wavers isn't necessarily right. It may only be firm. And every judge seems to have its own blind spots, so a test that shows one is steady tells you little about the next.

Those items were chosen to be difficult. They don't tell us how often this happens in ordinary use, and the author says so.

## Our working: how many runs?

The usual fix is to ask several times and take the majority. How many is enough? That's arithmetic, so we did it.

Say a judge gives the right verdict on some item 80% of the time. The table shows how often a majority vote is right.

| Right on one try | 3 runs | 5 runs | 11 runs | Runs needed for 95% |
|---:|---:|---:|---:|---:|
| 90% | 97% | 99% | 100% | 3 |
| 80% | 90% | 94% | 99% | 7 |
| 70% | 78% | 84% | 92% | 17 |
| 60% | 65% | 68% | 75% | 67 |

Read down the last column. Three runs will do for a judge that's mostly sure. For a close call you'd need dozens. At that point the sensible conclusion isn't "run it 67 times". It's "this one needs a person".

Yagubyan's data points the same way. He suggests 10 to 20 runs when it matters, and found that 11 were enough on average to match the verdict of all 50.

Repeats have a limit. They cure *indecision* and do nothing for *bias*. One of his judges preferred whichever answer it was shown first on 21 of 29 questions. Ask it a hundred times in the same order, and you'll get the same mistake with great confidence. Swap the order half the time.

## What it does to a score

Suppose you test a system on 100 questions, and 28 of them are the kind the judge wavers on. (That's the share in Exhibit A.) Say it passes each of those 80% of the time. We simulated marking the *same answers* twice, 20,000 times over.

{{bars How far two markings of the same answers differ | % | Exactly equal=12.7, By 3 points or more=41.2, By 5 points or more=13.4}}

So in two cases out of five, the score moves by three points or more with nothing changed. If your new version beats the old one by three points, you may have improved your judge's mood.

## What it does to a gate

Some teams won't release a system until it passes every check. Consider what a wavering judge does to that rule.

**A good system gets stopped.** With 50 checks, three of them borderline at 90%, a system that deserves to pass is blocked on its first attempt 27% of the time.

**So people press "run again".** With up to three attempts it gets through 98% of the time. This feels reasonable, because the system *was* good.

**The button doesn't know that.** Take a system with a real fault, on a check that wrongly passes it 20% of the time.

{{bars Chance that a faulty system gets through, by number of attempts | % | 1 attempt=20.0, 2 attempts=36.0, 3 attempts=48.8, 5 attempts=67.2, 10 attempts=89.3}}

After three attempts it's nearly even odds. After ten, it's almost certain to get in.

Now change the rule. Run that check five times *every time*, and take the majority. The faulty system gets through 5.8% of the time.

It's the same judge, asked the same number of times. The only difference is whether you decided how many runs to do before you saw the result or after. **"Best of five" is a method. "Until it passes" is a way of losing.**

## The ruling

If you use an AI judge, these would be our conditions.

- **Measure your judge first.** Mark 30 items five times each. You'll see at once which ones wobble.
- **Fix the number of runs in advance,** and never re-run only the failures.
- **Swap the order** when it's comparing two answers.
- **Send split verdicts to a person.** A four-to-one vote and a five-to-nothing vote aren't the same result, so don't report them as if they were.
- **Write down which model judged, and when.** Change the judge and your old scores are no longer comparable.
- **Ask of any published score how the marking was done.** If an AI did it, once, treat small gaps as ties.

## In fairness

People aren't steady either. Give an examiner the same essay a month later and the mark may move. We don't have a figure to compare here, and it'd be wrong to suggest that human marking is the perfect standard.

Our sums assume that each run is independent and that borderline items all behave alike. Real ones vary, so take our figures as a guide to size and not as a forecast. The studies are small as well: 29 questions in one, seven core items in the other, with judges from one or two companies each.

What they agree on is modest and useful. One verdict from an AI judge is a sample. Treat it as you would one survey reply.
