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
When an AI agent tops a leaderboard, the headline names a model. That's only half of what did the work. The other half is the software wrapped around it, the thing that hands it tools, tells it how to behave, remembers what's happened so far and decides when to stop. People in the trade call this the harness.

If you've used Claude Code, Codex or Gemini CLI, you've used one. They're large, careful pieces of engineering, built by the same companies that make the models. You'd expect them to bring out the best in their own products.

In December, a group of researchers from several universities and Microsoft reported that something much simpler did better.

## Two hundred words

Their system is called Freehand. The idea, as they put it, is to give the model a shell, its own memory and a meter, and let it work out the rest.

The instructions run to about 200 words and contain no step-by-step rules. There's one tool, a command line, and the model decides how long each command may run. Its memory is a file that it's free to edit, so it can throw away what it no longer needs. A single line at the bottom tells it how much time and money it has used. That's all.

They tried it on five demanding benchmarks against the official harnesses.

| Terminal-Bench 4 | Freehand | Maker's own harness |
|---|---:|---:|
| Claude Opus 5.5 | 61.9% | 54.9% (Claude Code) |
| GPT-6 Astra | 57.1% | 54.6% (Codex) |
| Gemini 4 Carbon | 57.1% | 49.5% (Gemini CLI) |

Across all eleven combinations of leading model and test, Freehand came out 5.1 percentage points ahead on average. It also cost much less.

{{bars Average cost per task across 11 settings | $ | Freehand=3.89, Makers' own harnesses=7.14}}

So the models did better work for about 45% less money, once people stopped telling them how to go about it. That's an uncomfortable result if you've spent the last year writing detailed instructions.

## Then they tried smaller models

If the story ended there, the advice would be easy: throw out your rules. It doesn't end there.

The researchers repeated the experiment with models a step or two down, including GPT-6 Sol, Claude Sonnet 5.5 and DeepSeek V4.1 Flash. This time the official harnesses won, by between 5.1 and 6.7 points on Terminal-Bench 4.

For us this is the best thing in the paper. The same scaffolding that slows down a strong model holds up a weaker one. You see something similar in any workplace. A new starter is grateful for the checklist. Hand the same checklist to someone with twenty years' experience, insist they follow it line by line, and you'll get slower work and a bad atmosphere.

Where's the crossover? The authors say plainly that they haven't mapped it. You'll need to find it for the model you use, and it'll move with every release.

They also show that being short isn't enough by itself. Another bare-bones harness, which gave each command a fixed 30-second limit, managed only 53.7% on Terminal-Bench 4. Removing Freehand's own prompt and tools made it both worse and dearer. What seems to help is handing over the *decisions*, along with enough information to make them.

## The gap is bigger than the ones we argue about

Other research points the same way. A paper on training terminal agents notes that Claude Opus 4.6 scored 70.1 on Terminal-Bench 2.1 inside one harness and 63.8 inside another. That's a difference of 6.3 points with the model left untouched.

Now set that beside a current ranking. Vals AI runs Terminal-Bench 4.1 with every model in the same simple harness. This was the top of its board on 22 December.

| Rank | Model, all in the same harness | Score |
|---:|---|---:|
| 1 | [GPT-6.3 Astra](/models/gpt-6-3-astra) | 71.72% |
| 2 | [Claude Opus 5.6](/models/claude-opus-5-6) | 67.17% |
| 3 | [Claude Fable 5.2](/models/claude-fable-5-2) | 66.16% |

Second and third place are one point apart. People will choose a supplier on the strength of a gap like that, when a change of harness could easily move either of them by several times as much.

That's no criticism of Vals. Keeping the harness fixed is the right way to compare models, because it leaves only one thing changing. Other boards let every entrant bring its own software, which tells you about complete products. Both approaches are sound. The trouble starts when a number from one is quoted next to a number from the other.

For example, another December listing had the best Terminal-Bench 4.1 entries at 71.2% for something called Copilot Fusion, 68.2% for GPT-6.3 Astra inside Codex, and 65.8% for Claude Code. Those are products. Vals has Astra at 71.72% in its plain harness. You could write a very confident and completely muddled article by mixing the two lists.

## How to read an agent score

Look for a column that names the harness. If there isn't one, assume the score belongs to the whole package and don't use it to judge the model.

When you compare two entries, change one thing at a time. Two models in the same harness will tell you about the models. One model in two harnesses will tell you about the software. Two models in two harnesses won't tell you much about either.

Check the version of the test as well. Terminal-Bench 2.1, 4.0 and 4.1 share a name and are different exams. A 70 on one isn't a 70 on another.

And look at what it cost. On a science version of the same benchmark, GPT-6.3 Astra and its predecessor GPT-6.2 Astra tied for first with 81.43%. The older one did it for $11.08 a test and the newer for $15.19. If you'd looked only at the score, you wouldn't know there was a choice to make.

## If you run an agent of your own

With a top-tier model, try taking things away. Go through your instructions and ask when each rule was added and what it was for. A lot of them will be patches for a problem that an older model had. Remove one block at a time, run your usual test cases, and see whether anything breaks. If nothing does, leave it out.

With a smaller or cheaper model, keep the structure. Fixed steps, narrow tools and worked examples seem to earn their place there. It might even be worth adding some.

Whenever you change model, test the harness again as though it were new. It's common to upgrade the model, keep everything else, find the results disappointing and blame the model. The old instructions may be what's holding it back.

If you're choosing between ready-made tools, bring your own tasks. A benchmark can tell you that one is five points better on average. It can't tell you which one gets on with your codebase.

## Freedom to work, and freedom to touch things

There's a phrase in this research that could cause trouble if it's lifted out of context, which is the idea of letting the model decide everything else.

In the study, the agents were working in a sealed test environment. The worst they could do was fail. Your systems aren't like that. Letting an agent choose *how* to tackle a job is one decision. Letting it choose what it's allowed to reach is a separate one, and nothing in this paper argues for that.

So by all means cut the instructions about method. Keep the limits on access exactly as tight as they were. An agent that's free to plan its own work still doesn't need your payment details, and [the state of current defences](/research/prompt-injection-defence-audit) should make anyone cautious about handing them over.

## How sure should we be?

The authors built Freehand and ran the comparisons themselves, so we'd like to see someone else repeat them. Scores also moved about between rounds, sometimes by several points. A result that holds across eleven settings and five benchmarks is unlikely to be a fluke, but "about five points" should be read as "a few points, probably".

What we'd take from it is a question to ask the next time a new model disappoints you, or delights you. Was that the model, or the thing it was sitting in?
