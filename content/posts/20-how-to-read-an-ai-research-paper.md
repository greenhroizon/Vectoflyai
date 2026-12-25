---
title: How to read an AI paper in 20 minutes without being fooled
seo: How to Read an AI Research Paper: A 20-Minute Method
description: You do not need the maths to judge most AI papers. You need to know which five things to check and in what order.
date: 2026-12-23
updated: 2026-12-25
order: 20
topic: guides
alt: A page of text under a magnifying circle
faq: Are papers on arXiv peer reviewed? | Not necessarily. Anyone who meets basic requirements can post there. Some papers are later reviewed and published at a conference, and many are not.
faq: Can I ask an AI to summarise a paper for me? | Yes, as a first pass. Then check every number you plan to repeat against the paper itself, because summaries sometimes drop the conditions that make a number true.
source: What Do Evaluations of LLM Defenses Report? | https://arxiv.org/abs/2612.00254 | Read in part; used for figures on reporting habits
source: When Budget Forcing Fails | https://arxiv.org/abs/2612.02436 | Read in full; used as the worked example
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; used as an example
source: Image Robustness Does Not Imply Video Robustness | https://arxiv.org/abs/2612.02350 | We worked from a published summary of this paper
source: Vectofly: our own result for this article | /our-studies#how-to-read-an-ai-research-paper | Method and result; worked out from public figures on 25 December 2026
---
Let's read one together. The paper is *When Budget Forcing Fails*, by Luis Leal, from December. You don't need the maths. Set a timer for twenty minutes.

## Minutes 0 to 4: what's the claim?

Read the title, the abstract and the last paragraph of the introduction. Close the file and fill in the blanks: "They compared ___ with ___ on ___ and found ___."

Ours came out as: *he compared a model left alone with the same model forced to keep thinking, on 150 maths problems, and found almost no difference.*

If you can't fill in all four, go back. Some papers aren't reporting a result at all. They're proposing an idea, which is fine, but it shouldn't be quoted as evidence.

Do this before you read any commentary. Once somebody has told you what a paper shows, it's hard to see anything else in it.

It's surprising how often the blanks give the game away. "They compared their new method with *nothing*" is a common one. So is "on *a test they wrote themselves*". Neither is a reason to throw the paper out. Both are things you'd want to know before you repeated its headline to anybody.

## Minutes 4 to 9: the main table

Skip the methods. Nearly every paper has one table that carries the argument.

Leal's shows a gain of two-thirds of a point from forcing. The earlier work he's checking had reported 6.7 points for the same trick. That's a big enough disagreement to make the rest worth reading.

In any paper, ask three things of this table. Is the new method being compared with a recent, strong rival? How big is the improvement? And what's in the rows that *aren't* bold? Authors put the wins in bold so your eye goes there.

Here, the comparison is as fair as it gets, because it's the same model on the same questions with one thing changed. When a paper compares two different systems, look for that same discipline. If one side got more time, more attempts or a better prompt, the table is telling you about those as well.

## Minutes 9 to 13: the wobble

Run the same model twice and you'll often get slightly different scores. A good paper tells you how much they move. Many don't bother: an audit of research on AI security defences found that only about a quarter reported repeating their experiments.

This is where Leal's paper earns its keep. He repeated everything four times, and the margin around his two-thirds of a point included zero. Then he opened the files from the original study. It had used 30 problems. The celebrated 6.7 points were two extra problems solved.

He also worked out how often a 30-problem test would show a gain that large even if the true benefit were tiny. With the two versions run separately, it'd happen more than one time in five.

Nobody had done anything dishonest. They'd run a small test, got a pleasing number and published it. When you see a small improvement on a small test with no error bars, read "improves by" as "might improve by, if we're lucky".

You don't have to do that sum yourself to use the idea. Multiply the gain by the number of questions and ask how many extra right answers it comes to. A three-point gain on 200 questions is six answers. If you wouldn't bet your own money on six answers, don't bet your company's on the three points.

## Minutes 13 to 16: does the test match the claim?

Leal tested maths, on models you can download. So his paper can't tell you what happens inside a commercial model with an effort dial, and he doesn't say it can.

Other people aren't always so careful. Watch for the quiet swap:

| What was measured | What gets claimed |
|---|---|
| Multiple-choice medical questions | "Better than doctors" |
| Short programming puzzles | "Replaces developers" |
| Blocks a fixed list of attacks | "Secure" |
| Preferred by voters | "More accurate" |

None of the statements on the right follows from the one on its left.

It can be subtle. Another December paper looked at models that cope well with damaged photographs. You'd assume they'd cope with damaged video. The ranking on one didn't consistently hold for the other.

Whenever a sentence moves from one setting to another, from photographs to video, from exam to workplace, from last year's model to this year's, stop and look for the evidence that connects them. Often there isn't any, and the author of the paper would be the first to say so.

## Minutes 16 to 18: the limitations

Find the section with that name. It's often the most honest part.

Leal says he couldn't fully reproduce the original study's starting score, which is an awkward thing to admit when you're criticising it. We trusted him more for it. Be wary of a paper with no such section, or one that lists only flattering problems, such as not having had enough computers.

Another good example is the security audit mentioned earlier. Its authors used AI to help sort papers into categories, and they report that when one of them did two papers by hand, the result matched the AI's suggestions on only 22 of 48 points. They could easily have left that out.

## Minutes 18 to 20: who, when, and one sentence

Who did the work, and who paid? Which versions of the models? Can anyone repeat it? Has it been reviewed? Most of what circulates is a preprint, posted before any formal scrutiny. That makes it early. It doesn't make it wrong.

Then write down the claim in words you'd stand behind in front of someone who has read the paper. Ours:

> On one maths test and one model, forcing extra thinking made little difference, and an earlier claim of a large gain rested on two problems.

It won't travel as far as the original headline did. You won't have to take it back, either.

## Can't I just ask an AI for a summary?

As a first pass, yes. We do. Just know that a summary tends to keep the finding and lose the conditions. "Slower in 33 of 37 cases" is an accurate line about [another paper we covered](/research/speculative-decoding-mixture-of-experts). What a summary may not tell you is that those were 37 prompts on one laptop and not 37 different machines.

Ranges go the same way. METR's estimate that a model can handle 40-hour tasks came with an interval [from 13 hours to 2,645](/research/metr-40-hour-time-horizon). If you repeat the first figure without the second, you're saying something the authors didn't.

We ought to say how we do on our own advice. We went through the source lists of all 28 articles on this site and counted the research papers. There are 28 different ones. We read four in full and 17 in part, usually the main text and tables. For five we had only a summary, and two we'd seen no further than the title, which we say where we mention them. That isn't a perfect record. You can see which is which under every article, and you should trust the five accordingly.

So use the summary to decide whether a paper deserves your twenty minutes. If you're going to repeat a number to anybody, find it in the original first and read the paragraph around it.
