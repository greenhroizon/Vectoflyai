---
title: The model is only half the score: why the harness matters
seo: AI Agent Harness vs Model: What Really Drives the Score
description: The same AI model can gain or lose several points depending on the software wrapped around it. A 200-word prompt just beat the big names.
date: 2026-12-23
order: 1.1
topic: agents-and-safety
alt: Two identical triangles in different frames reach different heights on a chart
source: Freehand: The Bitter Lesson Comes to Agent Harnesses | https://arxiv.org/abs/2612.02442 | Read in part: main text, not all appendices
source: Vals AI: Terminal-Bench 4.1 | https://www.vals.ai/benchmarks/terminal-bench-4-1 | Leaderboard dated 22 December 2026
source: Vals AI: Terminal-Bench-Science | https://www.vals.ai/benchmarks/terminal-bench-science | Leaderboard dated 21 December 2026
source: T1: Terminal Agent Reinforcement Learning | https://arxiv.org/abs/2609.11042 | Used for one comparison of the same model in two harnesses
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Used for the best entries on tbench.ai, read 19 December 2026
faq: What is an agent harness? | It is the software around a model that lets it act: the instructions, the tools, the memory and the rules for when to stop. Claude Code, Codex and Gemini CLI are well-known examples.
faq: Should I build my own harness? | Usually not at first. Start with a ready-made one, measure it on your own tasks, and simplify only if you use a top-tier model and find that the extra rules get in the way.
---
When a coding agent tops a leaderboard, the headline names a model. The score belongs to two things: the model, and the software that gives it tools, instructions and memory. That software is called a harness, and it can move the result by several points.

A December paper with Microsoft among its affiliations makes the point in an unexpected way. Its authors took most of the harness away, and the score went up.

## The 200-word harness

The system is called Freehand. The authors describe the recipe as giving the model a shell, its own memory and a meter, then leaving the rest to it. In practice that means:

- a prompt of about 200 words, with no step-by-step rules
- one tool, a command line, where the model sets its own time limits
- a transcript file that the model can edit to manage its own memory
- one status line showing tokens, cost and time used

They ran it on five benchmarks against the harnesses that model makers ship themselves.

| Terminal-Bench 4 | Freehand | Maker's own harness |
|---|---:|---:|
| Claude Opus 5.5 | 61.9% | 54.9% (Claude Code) |
| GPT-6 Astra | 57.1% | 54.6% (Codex) |
| Gemini 4 Carbon | 57.1% | 49.5% (Gemini CLI) |

Across all 11 settings with leading models, Freehand was 5.1 percentage points ahead on average. It was also cheaper.

{{bars Average cost per task across 11 settings | $ | Freehand=3.89, Makers' own harnesses=7.14}}

> The best models did better work, for about 45% less money, once people stopped telling them how to work.

## Then the result flips

The same experiment with smaller models went the other way. With GPT-6 Sol, Claude Sonnet 5.5 and DeepSeek V4.1 Flash, the makers' own harnesses beat Freehand by 5.1 to 6.7 points on Terminal-Bench 4.

That is the most useful finding in the paper. Detailed instructions act like stabilisers on a bicycle. They help a rider who needs them and slow down one who does not. The authors say they have not mapped where the crossover lies, so you will have to find it for your own model.

Their tests also show that simple is not automatically better. A different bare-bones harness, with a fixed 30-second limit on each command, scored 53.7%. Freehand's advantage seems to come from what it hands over to the model, not from being short.

## This is not a one-off

Another 2026 paper reports the same model, Claude Opus 4.6, scoring 70.1 on Terminal-Bench 2.1 in one harness and 63.8 in another. That is a gap of 6.3 points with no change to the model at all.

Compare that with the gaps people argue about. On the Vals AI board for Terminal-Bench 4.1, dated 22 December, second and third place are one point apart.

| Rank | Model, all in the same harness | Score |
|---:|---|---:|
| 1 | [GPT-6.3 Astra](/models/gpt-6-3-astra) | 71.72% |
| 2 | [Claude Opus 5.6](/models/claude-opus-5-6) | 67.17% |
| 3 | [Claude Fable 5.2](/models/claude-fable-5-2) | 66.16% |

Vals runs every model in one shared harness, which makes this a fair comparison of models. Other boards let each entry bring its own harness. That makes them a fair comparison of complete products. Both are worth reading, as long as you know which one you are looking at.

## How to read an agent score

1. **Find the harness column.** If a board has none, treat the score as belonging to the whole product.
2. **Compare like with like.** Two models in the same harness tells you about the models. One model in two harnesses tells you about the software.
3. **Check the version.** Terminal-Bench 2.1, 4.0 and 4.1 are different tests, and their scores cannot be mixed.
4. **Look at cost and time.** On Terminal-Bench-Science, GPT-6.3 Astra and GPT-6.2 Astra tied at 81.43%, but the older model cost $11.08 per test and the newer one $15.19.

## What to do with your own agent

**If you use a top-tier model,** try deleting instructions. Remove one block of rules at a time, run your test tasks and see whether anything gets worse. Old rules often fix problems that newer models no longer have.

**If you use a smaller model,** keep the structure. Checklists, fixed steps and narrow tools appear to earn their place.

**Whenever you change model,** test the harness again. A setup tuned for last year's model can hold this year's back.

**Whichever you choose,** keep the limits that protect you. "Let the model decide everything" is a finding about benchmark tasks run in a sandbox. It is not a reason to give an agent your passwords. Freedom over *how* to work and freedom over *what it may touch* are separate decisions, and our article on [defences against prompt injection](/research/prompt-injection-defence-audit) explains why the second needs firm limits.

## The caution

The authors ran their own system against rivals, so independent repeats would help. They also note that scores varied between rounds, sometimes by several points. The direction is believable, because it held across several models and tests. Treat the exact margins as provisional.
