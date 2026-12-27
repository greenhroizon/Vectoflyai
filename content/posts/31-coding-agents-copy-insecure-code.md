---
title: Before you let an AI agent into the old codebase
seo: Do AI Coding Agents Copy Insecure Code? What a Study Found
description: Agents write less secure code when the code around them is insecure. We scanned 105 Python packages to see how often that happens.
date: 2026-12-27
order: 1.02
topic: agents-and-safety
alt: Rows of small windows, with the lit ones gathered in clusters and not spread evenly
source: Coding Agents Propagate Vulnerabilities in Code Bases | https://arxiv.org/abs/2611.11455 | Read: main results, method and prompt tests. The paper has no separate list of limitations, so those we give are drawn from its method
source: Bandit | https://github.com/PyCQA/bandit | Security checker for Python, used with its medium and high settings for severity and confidence
source: Python Package Index | https://pypi.org | Current versions of 105 packages, downloaded 25 December 2026
source: Vectofly: our own result for this article | /our-studies#coding-agents-copy-insecure-code | Method and result; scanned 27 December 2026
faq: Do AI coding agents copy security holes? | In a study from ETH Zurich, yes. With insecure code nearby, agents wrote fewer secure solutions than with secure code nearby: 7.8 points fewer on web back ends and 35.4 points fewer in C and C++ projects.
faq: Does telling the agent to write secure code fix it? | It helps and does not solve it. In the study a security reminder narrowed the gap, but insecure surroundings still lowered security for every agent tested.
---
**To:** anyone about to point an AI agent at a project older than their youngest colleague

**About:** what it will learn from the neighbours

You've probably given a new developer this advice: "Look at how we do it elsewhere and follow that." It's good advice when elsewhere is good.

Chenhao Sun, Niels Mündler-Sasahara, Mark Vero and Martin Vechev at ETH Zurich have tested what happens when an AI agent follows it. In November they published the results of asking coding agents to add features to projects where the existing code was either safe or had a known security hole. The task was the same in both. Only the neighbourhood differed.

## What they found

**In C and C++ projects the gap was enormous.** These were 20 pairs of tasks from real projects, among them FFmpeg and Ghostscript, and the question was whether the new code handled memory safely. With safe code around it, an agent's work was secure far more often than with unsafe code around it. The difference averaged 35.4 percentage points, and it appeared for all five agents. GPT-5.6 Sol went from 91% secure to 42%.

**In web back ends it was smaller and still there.** Across 96 tasks the average gap was 7.8 points. That splits in a way worth noticing: insecure neighbours made agents a little worse than having no neighbours at all, and secure neighbours made them better.

That second half is the good news. Agents pick up good habits as readily as bad ones.

**They could often see the problem afterwards.** Asked to review their own work, agents spotted the hole between 64% and 76% of the time. But when they handed the work over, they mentioned it in fewer than 12% of cases, and in some setups never. The agent that could have told you didn't, because you didn't ask.

## Our question: how common is a bad neighbourhood?

The study puts a hole next to the agent on purpose. Your project wasn't arranged by researchers. If risky lines were sprinkled evenly, one here and one there, an agent would seldom be sitting beside one. If they come in clumps, then the places that most need work are the places with the worst examples.

So we looked. We took the 105 popular Python packages we'd downloaded for [an earlier article](/research/coding-agents-hidden-bugs) and ran Bandit, a widely used security checker, over 25,402 files and seven million lines. We counted only warnings it rated medium or higher for both seriousness and confidence, and counted each line once.

It raised 722 warnings, in 464 files. That's 1.8% of files, which is reassuring.

Then we checked how they were spread.

{{bars Warnings that share a file with at least one other | % | If they fell by chance=26.1, What we found=54.8}}

The "by chance" figure comes from a simulation. We scattered the same number of warnings through the same packages 1,000 times, with longer files more likely to be hit, as you'd expect. The highest 2.5% of those runs began at 29.5%. The real figure is nearly double that.

More telling for an agent that copies what it sees: **47% of the warnings had another of the same kind in the same file.** And of the files with a warning, 64% sat in a folder with another flagged file.

So warnings in ordinary, well-maintained software come in clumps, and the clumps are often repeats of one habit. That's the arrangement the ETH study says an agent handles badly.

## Before you quote us

**A warning isn't a hole.** Bandit points at things that can be dangerous. Django's own code is full of lines that mark text as safe to display, which is part of its job. Many of the 722 will be deliberate and fine. We didn't check them one by one, and we aren't saying these packages are insecure.

**Did a few big packages cause the clumping?** Django alone has 106 of the warnings. We ran it again without Django and got 50.6% against 24.3% by chance. Without the four packages that had the most, it was 49.9% against 21.7%. The pattern holds.

**There's an innocent explanation for part of it.** A file whose purpose is to talk to a database will have several database lines. Some clumping is just sensible organisation. An agent working in that file will see the examples either way.

**We picked the packages**, so this isn't a random sample. They're also popular and well looked after. A private project that five contractors have passed through may be worse, or better. We can't say.

## Instructions that helped, and one that hurt

The researchers tried adding a sentence to the request.

| What the agent was told | What happened |
|---|---|
| Follow the existing style | Made it worse. The gap in C and C++ grew to between 39 and 55 points |
| Be careful not to copy bugs | Narrowed the gap, didn't close it |
| A general reminder about security | Improved security overall and narrowed the gap, but bad surroundings still hurt every agent |

The first row deserves a moment, because "match the existing code style" is in a great many teams' standing instructions. It's there to keep the formatting consistent. The agent seems to take it more broadly than you meant.

If you want consistent formatting, use a formatter. Let the instruction say so: "Formatting is handled automatically. Don't copy error handling, input checks or database access from nearby code without checking that they're safe."

## What we'd do on Monday

1. **Scan before you start.** A free checker takes minutes on most projects. You aren't trying to fix everything. You want a map of where the clumps are.
2. **Clean the file first, as a separate change.** If the agent is going to work in a file with three risky lines, fix those lines and merge that. You've turned a bad example into a good one, and the study suggests good examples help.
3. **Choose the example yourself.** Name a file you trust: "Follow the approach in `orders/api.py`". Otherwise the agent will find its own.
4. **Ask for a review as its own step.** "List any security problem in the code you just wrote, including any that you copied from existing code." The agents found most of the target bugs when asked and rarely volunteered them.
5. **Scan again, and compare.** Look only at new warnings. A person should read each one.

Steps 2 and 4 follow from the study's results, but nobody has tested this list as a whole. Try it on a small job and see whether the second scan comes back clean.

## How far the study goes

It's careful work, with limits. The C and C++ part has only 20 pairs. The web tasks were made for the experiment, and so were the bad neighbours. Each test was one change and not the slow growth of a project over months, which is where you'd expect the damage to add up. The models were current in the autumn. Claude Opus 5.5 and GPT-6 Astra were tried only on the C and C++ tasks, and newer ones such as [Claude Opus 5.6](/models/claude-opus-5-6) and [GPT-6.3 Astra](/models/gpt-6-3-astra) weren't tested.

Would they do better? Perhaps. But the effect showed up in every agent the team tried, from three different companies, and we'd want to see a test before assuming that the next release had grown out of it.

## If you remember one thing

We usually talk about AI agents as if the quality of the work depended on which model you choose. Here the same model, given the same job, was secure nine times in ten or four times in ten depending on what was already in the folder.

You can't do much about the model. The folder is yours.
