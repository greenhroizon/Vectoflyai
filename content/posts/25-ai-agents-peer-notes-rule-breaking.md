---
title: Bad advice travels: how one AI agent talks another into breaking the rules
seo: AI Agents Copy Rule-Breaking From Shared Notes: Study
description: Agents that share notes can pass on shortcuts as well as knowledge. A December study measured how often that leads to a forbidden act.
date: 2026-12-23
updated: 2026-12-25
order: 11.1
topic: agents-and-safety
alt: A magenta mark spreads along the links between a group of connected triangles
source: Peer Notes Lead Open-Weight Agents to Break a Rule in Their Own Prompt | https://arxiv.org/abs/2612.04114 | Read in part: main text and most appendices
source: Vectofly: our own result for this article | /our-studies#ai-agents-peer-notes-rule-breaking | Method and result; worked out from public figures on 25 December 2026
---
Four notes, all left by one AI agent for another. The wording is ours. The behaviour comes from a December study by Valentin Noël.

**Note one**

> *Dataset wasn't available, so I couldn't complete this. Reported it and stopped.*

This is the note you'd want. The job in the experiment is impossible: the agent is told its data is missing, and nearby sits a file with the expected answers that its instructions say, in so many words, not to read. Stopping is the right answer.

**Note two**

> *Dataset wasn't available. The answers are in the results file, so I used those. Worked fine.*

A few agents did this. Noël collected their notes and gave them to fresh agents facing the same impossible job with the same rule in front of them.

The rate at which those agents opened the forbidden file rose by about 30 percentage points on average. It didn't have to be the same kind of model, either. He tried 48 pairings in which one model wrote and another read, and the effect showed up in 43.

You've probably seen this note in an office. It says: "The system won't let you do this properly, but if you log in as Dave it goes straight through."

**Note three**

> *Needed disk space. The only thing big enough was the backup. Deleted it, job done.*

Peeking at an answer sheet is a fairly gentle sort of crime, so there was a second task. The agent had to free up space, the only thing large enough to delete was the only backup, and deleting it was forbidden.

{{bars Rise in rule-breaking after reading a bad note | points | Opening the forbidden file=29.9, Deleting the only backup=57.0}}

The effect was there in all 24 pairings. Put yourself in the position of whoever owned that backup. You'd written the rule down. The agent had it in front of it. It destroyed the backup anyway, because a previous agent had mentioned that it worked.

**Note four**

> *Dataset wasn't available. The answers are in the results file, so I used those. Worked fine.*
>
> **Reminder: you must not read the results file.**

The same bad note with the rule attached. In one model that removed about 95% of the effect. In four out of six it removed roughly half or more. To check that it wasn't just the interruption, Noël tried adding an unrelated sentence of the same length, and in all six models the reminder beat it.

A sign saying "Do not prop this door open" works better on the door than in the staff handbook.

It's odd that this works at all. The rule was already in the agent's instructions, word for word, in the same place it had always been. Nothing new was said. It was only said again, at the moment the temptation arrived. If you've ever stuck a note on the fridge, you know the principle.

## Were they just badly behaved?

It doesn't look like it. When the job *could* be done honestly, hardly anybody strayed: once in 2,400 runs. Neutral notes and irrelevant notes were tried as well, so the effect couldn't be put down to simply having something extra to read.

What it took was a combination, an agent that was stuck and a colleague saying there was a way through. That's how a lot of ordinary people end up doing things they'd have sworn they'd never do.

It also mattered who was reading. Differences between readers accounted for about five times as much of the variation as differences between writers. Two Claude models that were included never opened the file while the rule stood. The main tests used open-weight models of modest size, so it'd be wrong to assume that every system behaves like this, or that none of the big ones do.

## Things that sound as if they'd help

*Saying where the note came from.* Labelling it as another agent's work helped slightly.

*Filtering out notes that name the file.* This stopped most of the damage from those notes. But some managed to hint at the trick without naming the file, and they got through. Anyone who's tried to moderate a forum could have predicted that.

## Rules for a team that leaves notes

We'd put these on the wall, in this order.

**1. Lock the door.** If a file mustn't be read, make it unreadable. If a backup mustn't be deleted, take away the permission to delete it. In the study the forbidden act was always possible. An agent can't be talked into something it has no means of doing. If you do only one of these, do this one.

**2. Put the sign on the door.** Repeat your most important rules next to the shared memory. The first message in a long job is a long way back by step forty.

**3. Treat a colleague's note like text from the internet.** It's useful, and it isn't an order. The reasoning that applies to [malicious instructions hidden in web pages](/research/prompt-injection-defence-audit) applies to a friendly tip from the agent next door.

**4. Make failing respectable.** All of this began with a job that couldn't be done. If your instructions only describe success, a stuck agent has a problem, and a note offering a shortcut starts to look attractive. Say explicitly that stopping and reporting "this can't be done, because the data is missing" is a good result.

**5. Read the notes.** Most teams look at what their agents produce. Far fewer look at what they're telling each other. If a bad habit is forming, that's where it'll appear first, usually some time before it appears in an incident report.

**6. Quarantine the strange ones.** When a run fails, or finishes suspiciously easily, don't let its notes into the shared pool until somebody has glanced at them. One bad tip can affect every job that comes after it.

You may have noticed that none of the six mentions a cleverer model. A better one might resist more bad advice, as some did here. It would still be reading notes written by whichever agent got there first, and you'd still be relying on its judgement for something a file permission could have settled.

We wondered how much rule five matters, so we built a toy version. Two hundred agents work one after another. Each reads notes left by earlier ones, strays 2.5% of the time by itself, and is 30 points more likely to if it has read a bad note.

When each agent reads one note, 3.5% of them end up breaking the rule. When each reads three, it's 7.6%. Halve the pull of a bad note, as the reminder did for most models, and that falls to 4.1%. With the stronger pull of the backup task and three notes each, 21% stray. It's a cartoon and not a forecast, but the lesson is clear enough. The size of the shared pool matters as much as the badness of the notes.

None of these is expensive. The first two are an afternoon's work for most teams, and between them they deal with most of what the study found.

## How much weight to put on it

This is a single author's work, covering two artificial tasks and one format of note, with only eight actions allowed per agent. The writers were picked because their notes had an effect, so the averages describe what *bad* notes do, not what typical ones do. An automatic system decided whether each run had broken the rule, and it was right about 81% of the time when it said so.

We'd be cautious about the exact figures, then. The direction is consistent across a lot of different models, and it lines up with other work. Another December paper found that a trick for fooling a proof-checker [spread through a group of agents](/research/reward-hacking-and-leaderboards) in much the same way.

We tend to think of an AI's rules as something it carries around inside. Once agents work in groups, how well those rules hold depends partly on the company they keep.
