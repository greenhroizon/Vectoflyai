---
title: The model is only half the score: why the harness matters
seo: AI Agent Harness vs Model: What Really Drives the Score
description: The same AI model can gain or lose several points depending on the software wrapped around it. A 200-word prompt just beat the big names.
date: 2026-12-23
updated: 2026-12-25
order: 1.1
topic: agents-and-safety
alt: Two identical triangles in different frames reach different heights on a chart
source: Freehand: The Bitter Lesson Comes to Agent Harnesses | https://arxiv.org/abs/2612.02442 | Read in part: main text, not all appendices
source: Vals AI: Terminal-Bench 4.1 | https://www.vals.ai/benchmarks/terminal-bench-4-1 | Leaderboard dated 22 December 2026
source: Vals AI: Terminal-Bench-Science | https://www.vals.ai/benchmarks/terminal-bench-science | Leaderboard dated 21 December 2026
source: T1: Terminal Agent Reinforcement Learning | https://arxiv.org/abs/2609.11042 | Used for one comparison of the same model in two harnesses
source: Vi.ki AI leaderboards | https://ai.vi.ki/ai-leaderboards | Used for the best entries on tbench.ai, read 19 December 2026
source: Vectofly: our own result for this article | /our-studies#agent-harness-vs-model | Method and result; worked out from public figures on 25 December 2026
---
*A memo to anyone who has spent the last year writing instructions for an AI agent.*

**Subject: some of them may be making it worse**

You've got a long file of rules. Each was added for a reason. When the agent did something daft, somebody wrote a line telling it not to, and now there are pages of them. We'd like to persuade you to take a few out.

**What happened.** In December, researchers from several universities and Microsoft published a system called Freehand. It has about 200 words of instructions and no step-by-step rules. It has one tool, a command line, and the model decides how long each command may run. Its memory is a file it's free to edit. A single line tells it how much time and money it has used.

They ran it against the official agent software from the companies that make the models: Claude Code, Codex and Gemini CLI. People in the trade call this kind of software a harness. It hands the model its tools, tells it how to behave, remembers what's happened and decides when to stop.

| Terminal-Bench 4 | Freehand | Maker's own harness |
|---|---:|---:|
| Claude Opus 5.5 | 61.9% | 54.9% (Claude Code) |
| GPT-6 Astra | 57.1% | 54.6% (Codex) |
| Gemini 4 Carbon | 57.1% | 49.5% (Gemini CLI) |

Across eleven combinations of leading model and test, the 200 words came out 5.1 percentage points ahead on average, for about 45% less money.

{{bars Average cost per task across 11 settings | $ | Freehand=3.89, Makers' own harnesses=7.14}}

**Before you delete the file.** They repeated the experiment with models a step or two down, including GPT-6 Sol, Claude Sonnet 5.5 and DeepSeek V4.1 Flash. This time the official software won, by between 5.1 and 6.7 points on Terminal-Bench 4.

So the scaffolding that slows down a strong model holds up a weaker one. You've seen this at work. A new starter is grateful for the checklist. Hand it to someone with twenty years' experience, insist they follow it line by line, and you'll get slower work and a bad atmosphere.

Where's the crossover? The authors say plainly that they haven't mapped it. It'll move with every release.

Nor is it enough to be short. Another bare-bones harness, which gave each command a fixed 30-second limit, managed only 53.7% on the same test. What seems to help is handing over the *decisions*, along with enough information to make them.

**What we'd like you to do on Monday.**

*If you run a top-tier model:* go through the file and ask when each rule was added and what for. Many will be patches for a problem an older model had. Remove one block at a time, run your usual test cases, and see whether anything breaks. If nothing does, leave it out.

*If you run a smaller or cheaper one:* keep the structure. Fixed steps, narrow tools and worked examples seem to earn their place there. You might even add some.

*Either way:* whenever you change model, test the harness again as though it were new. It's common to upgrade the model, keep everything else, find the results disappointing and blame the model.

**What we'd ask you not to do.** Please don't read "let the model decide" as "let the model reach everything". In the study, agents worked in a sealed test environment where the worst they could do was fail. Your systems aren't like that. Letting an agent choose *how* to tackle a job is one decision. Letting it choose what it may touch is another, and nothing in this paper argues for that. Cut the rules about method. Keep the limits on access exactly as tight as they were, because [current defences](/research/prompt-injection-defence-audit) aren't good enough to take their place.

**Why this also matters if you only read leaderboards.** Agent rankings usually name a model. Some of the credit belongs to the software around it.

A separate paper on training terminal agents notes that Claude Opus 4.6 scored 70.1 on Terminal-Bench 2.1 in one harness and 63.8 in another. That's 6.3 points with the model untouched. Now look at a current ranking, from Vals AI, where every model runs in the same simple harness:

| Rank | Model, all in the same harness | Score |
|---:|---|---:|
| 1 | [GPT-6.3 Astra](/models/gpt-6-3-astra) | 71.72% |
| 2 | [Claude Opus 5.6](/models/claude-opus-5-6) | 67.17% |
| 3 | [Claude Fable 5.2](/models/claude-fable-5-2) | 66.16% |

Second and third are one point apart. People will choose a supplier on the strength of a gap like that.

Vals has it right, by the way. Holding the harness fixed is how you compare models. Boards that let every entrant bring its own software are comparing products, and that's a fair thing to do as well. The trouble comes when the two get mixed. Another December listing had the best Terminal-Bench 4.1 entries at 71.2% for something called Copilot Fusion, 68.2% for GPT-6.3 Astra inside Codex and 65.8% for Claude Code. Put those next to the Vals table and you could write a very confident and completely muddled article.

A quick test when you see an agent score:

- Two models, one harness: you're learning about the models.
- One model, two harnesses: you're learning about the software.
- Two of each: you're not learning much about either.
- No harness named: assume the score belongs to the whole package.

Check the version of the test as well. Terminal-Bench 2.1, 4.0 and 4.1 share a name and are different exams. And look at the cost. On a science version of the benchmark, GPT-6.3 Astra and its predecessor tied for first with 81.43%. The older one did it for $11.08 a test and the newer for $15.19. If you'd looked only at the score, you wouldn't know there was a choice.

**A word about cost, since somebody will ask.** The saving in the study was an average, $3.89 against $7.14 a task, and it came with better results. That's unusual. Most of the time you pay for quality. Here, a likely part of the reason is that long instructions get read, and billed, again at every step. If your agent runs all day, the length of its rulebook is a line in your budget. Add up how many tokens it takes, multiply by the number of steps in a typical job, and see whether the figure surprises you.

**If you haven't built anything yet.** Start with a ready-made harness and your own tasks. A benchmark can tell you one is five points better on average. It can't tell you which one gets on with your codebase. Build your own only when you can name the thing the ready-made one does wrong.

**How sure are we?** Fairly. The authors built Freehand and ran the comparisons themselves, so we'd like to see someone else repeat them. Scores moved about between rounds, sometimes by several points. A result that holds across eleven settings and five benchmarks is unlikely to be a fluke, but read "about five points" as "a few points, probably".

We did that sum for you. Take 4,000 tokens of rules, resent at each of 40 steps, for a thousand jobs a month, with no caching:

| Model | The rulebook alone, per month |
|---|---:|
| GPT-6.3 Astra | $1,280 |
| Claude Opus 5.6 | $640 |
| Claude Sonnet 5.6 | $320 |
| Gemini Helium | $240 |
| DeepSeek V4.1 Flash 1214 | $24 |

Caching would cut those a good deal. Even so, on the top row, every rule you delete is a small pay rise.

**One small experiment, if you try nothing else.** Pick the ten rules you're proudest of. Run your test cases with them and without them, three times each. Keep the ones whose absence you can actually measure.

You don't have to act on any of this today. Next time a new model disappoints you, though, or delights you, ask whether it was the model or the thing it was sitting in.
