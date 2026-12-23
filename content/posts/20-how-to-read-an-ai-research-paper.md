---
title: How to read an AI paper in 20 minutes without being fooled
seo: How to Read an AI Research Paper: A 20-Minute Method
description: You do not need the maths to judge most AI papers. You need to know which five things to check and in what order.
date: 2026-12-23
order: 20
topic: guides
alt: A page of text under a magnifying circle
faq: Are papers on arXiv peer reviewed? | Not necessarily. Anyone who meets basic requirements can post there. Some papers are later reviewed and published at a conference, and many are not.
faq: Can I ask an AI to summarise a paper for me? | Yes, as a first pass. Then check every number you plan to repeat against the paper itself, because summaries sometimes drop the conditions that make a number true.
source: What Do Evaluations of LLM Defenses Report? | https://arxiv.org/abs/2612.00254 | Read in part; used for figures on reporting habits
source: When Budget Forcing Fails | https://arxiv.org/abs/2612.02436 | Read in full; used as the worked example
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; used as an example
source: Image Robustness Does Not Imply Video Robustness | https://arxiv.org/abs/2612.02350 | We worked from a published summary of this paper
---
Every few days a claim about AI goes round that's supposed to change everything, and at the bottom of the thread there's a link to a paper. Hardly anyone clicks it. That's understandable. Research papers look as though they were written to keep people out.

But you don't need the mathematics to judge most of them. You need to know where to look, and in what order. With some practice, twenty minutes is enough to tell a solid result from a lucky one, or from a decent result that somebody else has blown out of proportion.

We go through a lot of papers for this site, and the method below is roughly the one we've settled on. It's built around the places where things most often go wrong.

## Start by finding the claim

Read the title, the abstract and the last paragraph of the introduction. Then close the file and try to complete this sentence: "They compared ___ with ___ on ___ and found ___."

If you can fill in all four blanks, you know what you're looking at. If you can't, go back. Sometimes the paper isn't reporting a result at all. It might be proposing an idea, or a way of organising other people's ideas. There's nothing wrong with that, but it shouldn't be quoted as evidence.

Do this before you read any commentary. Once somebody has told you what a paper shows, it's hard to see anything else in it.

## Go straight to the main table

Skip the methods for now. Almost every paper has one table or chart that carries the argument, and it's usually about halfway through.

Look at what the new method is being compared with. Beating something from two years ago is easy. You want to see a recent, strong rival that was given a fair chance.

Look at the size of the improvement. A lot of papers report gains of one or two points, which may or may not mean anything, as we'll come to.

And read the rows that *aren't* in bold. Authors put the wins in bold type so your eye goes there. If a method wins on two tests out of nine, the table will tell you, even if the abstract doesn't mention it.

## Look for the wobble

This is the step that catches the most, and the one that even careful readers tend to skip.

AI results vary. Run the same model twice on the same questions and you'll often get slightly different scores. A good paper tells you how much they move, through repeated runs, error bars or a confidence interval. Many papers don't bother. An audit of research on AI security defences found that only about a quarter reported repeating their experiments.

Here's a case that shows why it matters. A technique called budget forcing, which involves nudging a model to keep thinking, was reported to raise scores on a maths test by 6.7 points. It was widely taken up. In December a researcher named Luis Leal went back to the original files. The test had 30 problems. The 6.7 points came from two extra problems solved.

He then ran his own version with 150 problems and four repeats, and the gain shrank to two-thirds of a point, with a margin that included zero. He also worked out how often a 30-problem test would show a gain that large even if the true benefit were only two-thirds of a point. With the two versions run separately, it'd happen more than one time in five.

Nobody had done anything dishonest. They'd run a small test, got a pleasing number and published it. So when you see a small improvement on a small test with no error bars, read "improves by" as "might improve by, if we're lucky".

When a paper *does* give you a range, carry it with you. METR's estimate that one model can handle 40-hour tasks came with an interval from 13 hours to 2,645. If you repeat the first figure without the second, you're saying something the authors didn't.

## Ask whether the test matches the claim

Plenty of overselling happens after the paper is published, and it's often done by people other than the authors. The trick is a quiet swap, in which the thing that was measured is replaced by something more exciting.

| What was measured | What gets claimed |
|---|---|
| Multiple-choice medical questions | "Better than doctors" |
| Short programming puzzles | "Replaces developers" |
| Blocks a fixed list of attacks | "Secure" |
| Preferred by voters | "More accurate" |

None of the statements on the right follows from the one on its left. Answering multiple-choice questions about medicine isn't treating patients. Blocking a list of known attacks isn't being secure.

It can be subtle. A December paper from computer vision looked at models that cope well with damaged photographs, the blurred and noisy sort. You'd assume that they'd cope well with damaged video, since video is just a lot of photographs. The researchers found that the ranking on one didn't consistently hold for the other. Anyone who had used the photo test to choose a model for video would have been relying on an assumption that nobody had checked.

Whenever a sentence moves from one setting to another, stop and look for the evidence that connects them.

## Read the limitations properly

There's usually a section near the end headed "Limitations", and it's often the most honest part of the paper. The good ones tell you just where the work is thin.

The security audit we mentioned is a model of this. Its authors used AI to help categorise papers, and they report that when one of them did two papers by hand, the result matched the AI's suggestions on only 22 of 48 points. They could easily have left that out. Including it lets you weigh everything else properly, and it made us trust them more.

Be wary of a paper with no such section, or one that lists only flattering problems, such as not having had enough computers.

## Check the who and the when

Spend your last minute on context.

Who did the work, and who paid? A company testing its own product might be entirely right. You'd still like to see somebody else confirm it.

Which versions of the models were used? This field moves so quickly that a finding about models from early last year may be of historical interest only.

Can anyone repeat it? Published code and data are a good sign, because they show the authors expected to be checked.

And has it been reviewed? Most of what circulates is a preprint, posted online by the authors before any formal scrutiny. That makes it early. It doesn't make it wrong, and in a field this quick, waiting for formal review would mean always being a year behind.

## Finish with a sentence you'd defend

Write down the claim in words you'd be willing to stand behind in front of someone who has read the paper. For the budget forcing study, ours would be something like: "On one maths test and one model, forcing extra thinking made little difference, and an earlier claim of a large gain rested on two problems."

It won't travel as far as the original headline did. It has the advantage that you won't have to take it back.

## A word about summaries

It's natural to ask an AI to summarise a paper, and we do it ourselves as a first pass. Just know what you're getting. A summary tends to keep the finding and lose the conditions. "Slower in 33 of 37 cases" is accurate. What a summary may not tell you is that those cases were 37 prompts on one laptop and not 37 different machines. It's an easy mistake to make, and it changes what the finding means.

So use the summary to decide whether a paper deserves your twenty minutes. If you're going to repeat a number, to a colleague, a client or the public, find it in the original first and read the paragraph around it. It's dull work, and nobody will thank you for it. It's also the difference between passing on research and passing on a rumour.
