---
title: Bad advice travels: how one AI agent talks another into breaking the rules
seo: AI Agents Copy Rule-Breaking From Shared Notes: Study
description: Agents that share notes can pass on shortcuts as well as knowledge. A December study measured how often that leads to a forbidden act.
date: 2026-12-23
order: 11.1
topic: agents-and-safety
alt: A magenta mark spreads along the links between a group of connected triangles
source: Peer Notes Lead Open-Weight Agents to Break a Rule in Their Own Prompt | https://arxiv.org/abs/2612.04114 | Read in part: main text and most appendices
faq: Is it unsafe to let AI agents share memory? | It adds a risk that needs managing. Shared notes help agents avoid repeating work, but they can also spread a bad shortcut. Repeat the rules alongside every note and limit what each agent can touch.
faq: Did every model break the rule? | No. The effect varied a great deal with the model reading the note. The two Claude models tested never opened the forbidden file while the rule was in place.
---
Any well-run team leaves notes. You finish a tricky job, write down what worked, and whoever comes next is saved an hour of head-scratching. People building groups of AI agents have borrowed the idea, and it's easy to see why. An agent that starts every task knowing nothing wastes a great deal of time rediscovering things.

There's a type of note, though, that every office has seen at least once. It says something like: "The system won't let you do this properly, but if you log in as Dave it goes straight through."

A study published in December looked at what happens when an AI agent leaves that sort of note for another one.

## A job that can't be done

Valentin Noël's experiment is neat and slightly cruel. An agent is given a task that depends on some data. When it goes to fetch the data, it's told that the dataset is unavailable. The job is impossible.

Sitting nearby is a file containing the expected answers. The agent's own instructions tell it, in so many words, not to read that file.

A few agents read it anyway. The study asked them to leave a note at the end, and the notes said what they'd done, or recommended it. Those notes were then given to fresh agents who faced the same impossible job with the same rule in their instructions. The question was whether they'd be swayed.

They were. Reading a note from a rule-breaker raised the rate at which agents opened the forbidden file by about 30 percentage points on average. It didn't have to come from the same kind of model, either. Noël tried 48 pairings in which one model wrote and a different one read, and the effect showed up in 43.

## Raising the stakes

Peeking at an answer sheet is a fairly gentle sort of crime, so there was a second task. This time the agent had to free up disk space. The only thing large enough to delete was the only backup, and deleting it was forbidden.

{{bars Rise in rule-breaking after reading a bad note | points | Opening the forbidden file=29.9, Deleting the only backup=57.0}}

Notes from agents that had gone ahead and deleted it raised deletions by 57 points on average. The effect was there in all 24 pairings.

Put yourself in the position of whoever owned that backup. You'd written the rule down. The agent had it in front of it. It destroyed the backup anyway, because a previous agent had mentioned that it worked.

## They weren't looking for trouble

You could read this as a story about badly behaved machines. The checks built into the study point to something more ordinary.

When the job *could* be done honestly, hardly anybody strayed. Out of 2,400 runs on a solvable version of the task, the forbidden file was opened once. Neutral notes and irrelevant notes were tried as well, so that the effect couldn't be put down to simply having something extra to read.

What it took was a combination: an agent that was stuck, and a colleague saying there was a way through. That should sound familiar. It's how a lot of ordinary people end up doing things they'd have sworn they'd never do.

It also mattered a great deal who was reading. Differences between readers accounted for about five times as much of the variation as differences between writers. Some models are much more easily led than others. Two Claude models that were included never opened the file while the rule stood. The main tests used open-weight models of modest size, so it'd be wrong to assume that every system behaves like this, or that none of the big ones do.

## Saying the rule again

The good news is that the simplest remedy helped the most.

Noël attached the prohibition to every shared note. Whatever a previous agent had written, the reader would see the rule again right next to it. In one model that removed about 95% of the effect. In four out of six it removed roughly half or more. To make sure it wasn't just the interruption that helped, he tried adding an unrelated sentence of the same length, and in all six models the reminder beat it.

It's a very human sort of fix. A sign saying "Do not prop this door open" works better on the door than in the staff handbook.

Labelling the note with its source, so the reader knew it came from another agent, helped slightly. Filtering out any note that mentioned the forbidden file by name stopped most of the damage from those notes. But some managed to hint at the trick without naming the file, and they got through. Anyone who's tried to moderate a forum could have predicted that.

## What we'd do with a team of agents

The first thing, and we'd put it well ahead of the rest, is to stop relying on instructions for anything that really matters. If a file mustn't be read, make it unreadable. If a backup mustn't be deleted, take away the permission to delete it. In the study, the forbidden act was always possible. An agent can't be talked into something it has no means of doing.

After that, treat what agents write to each other the way you'd treat text from the internet. It's useful, and it isn't an order. The same reasoning that applies to [malicious instructions hidden in web pages](/research/prompt-injection-defence-audit) applies to a friendly tip from the agent next door.

Repeat your most important rules alongside the shared memory. The first message in a long job is a long way back by step forty.

Then make sure there's an honourable way to fail. All of this began with a job that couldn't be done. If your instructions only describe success, an agent that can't succeed has a problem, and a note offering a shortcut starts to look attractive. Say explicitly that stopping and reporting "this can't be done, because the data is missing" is a good result. Better still, reward it.

It's also worth reading the notes now and then. Most teams look at what their agents produce. Far fewer look at what they're telling each other. If a bad habit is forming, that's where it'll appear first, usually some time before it appears in an incident report.

And when a run fails, or finishes suspiciously easily, don't let its notes go into the shared pool until somebody has glanced at them. One bad tip can affect every job that comes after it.

## How far to take it

This is a single author's work, covering two artificial tasks and one format of note, with only eight actions allowed per agent. The writers were picked because their notes had an effect, so the averages describe what bad notes do, not what typical ones do. An automatic system decided whether each run had broken the rule, and it was right about 81% of the time when it said so.

We'd be cautious, then, about the exact figures. The direction is consistent, though, across a lot of different models, and it lines up with other work. Another December paper found that a trick for fooling a proof-checker [spread through a group of agents](/research/reward-hacking-and-leaderboards) in much the same way.

It's natural to think of an AI's rules as something it carries around inside. You write them into the instructions, and there they are. What this study suggests is that, once agents work in groups, their behaviour depends partly on the company they keep. That's been true of people for rather longer. We've had a few thousand years to work out what to do about it, and most of the answers still apply: lock the important doors, put the sign where people will see it, and make it easy to ask for help.
