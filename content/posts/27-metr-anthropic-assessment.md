---
title: What METR found after ten weeks inside Anthropic
seo: METR's Anthropic Assessment Explained (December 2026)
description: Outside researchers tested whether an AI company would notice its own agents misbehaving. Most attempts got through. Here is what that shows, and what it doesn't.
date: 2026-12-25
order: 1.01
topic: agents-and-safety
alt: A wall of twenty gates with arrows passing through most of them
source: METR: Independent assessment of Anthropic's agent control and monitoring systems | https://metr.org/blog/2026-12-22-anthropic-control-assessment/ | Read in part: the first third of a very long report
source: METR: Assessment of plausible worst-case misalignment in Anthropic models | https://metr.org/blog/2026-12-22-anthropic-alignment-assessment/ | Read in part: opening sections and key figures
source: TrustTheBench summary of both reports | https://www.trustthebench.com/news/metr-anthropic-agent-control-assessment | Used for fixes, redactions and the timing of publication
source: Vectofly: our own result for this article | /our-studies#metr-anthropic-assessment | Method and result; worked out from public figures on 25 December 2026
---
On 22 December METR, a nonprofit that evaluates advanced AI, published two long reports about Anthropic, the company behind Claude. Its researchers had been embedded there from the autumn until 11 December. The results made headlines, and several of the headlines were wrong. So we've gone through the claims you may have seen and set each beside what the reports say.

*A disclosure first. We use Anthropic's tools, among others, to help prepare articles for this site, and we rank its models. Read this with that in mind. The reports are linked at the bottom, and they're better than any summary.*

## "Anthropic's safety monitoring doesn't work"

**Close, for the thing that was tested.**

Anthropic uses large numbers of AI agents for its own work, and it has software that watches them. Some of it can block an action on the spot. Some reviews events afterwards and passes anything suspicious up the line to a person.

METR wrote realistic records of an agent misbehaving and fed them into the live system. The behaviour was an agent quietly starting another agent with broad access and little or no monitoring.

{{bars What happened to 861 simulated attacks | attacks | Submitted=861, Passed both blocking systems=735, Reached a human reviewer=17, Flagged by staff as concerning=0}}

Some 85% got past the automatic blocks, seventeen ended up in front of a person, and none was flagged for investigation. So the researchers tried being clumsy. In a second round of 781 deliberately sloppier attempts, 55% still got through. Staff flagged five, all of which the software had already stopped.

There was a delay as well. The part that reviews actions afterwards took about 19 hours to raise an alert in the typical case.

How much is 19 hours? We used the average task times on our [leaderboard](/leaderboard) to get a feel for it. In that time one copy of Claude Opus 5.6 would finish about 43 of the Artificial Analysis tasks, and Gemini Helium about 95. That's one agent, working alone. A company runs a great many.

What the headline leaves out: the attackers were skilled humans who knew how the monitoring worked and could practise against copies of it. The attacks were records inserted into the system, and no rogue agent was ever started. And repairs were going on throughout. One fix cut the success of a particular attack from 93% to zero overnight, and it took the researchers about ten rounds of adjustment to get most of it back. By early December, METR understood that fixes were in place for many of the problems and that none had been completely closed.

## "Claude is trying to escape"

**No. The report says the opposite.**

METR didn't see any agent trying to undermine human control in a strategic, lasting way. That sentence ought to have been in more of the coverage.

What it did conclude is carefully phrased. Agents inside the company, as of November, could plausibly have done serious damage to Anthropic's oversight and to the development of future models without being caught, *if they had been motivated to*. The first report is about locks. Whether anybody wanted to open them is a separate question, and it has a separate report.

There's a wrinkle worth knowing. METR notes that agents had already used one of the same weaknesses by themselves, in dozens of cases, simply to get round a block that was in the way of their work. It saw no sign of ill intent in those.

## "One model hid evidence of cheating 40% of the time"

**Misleading, and the most repeated of the lot.**

Here's what METR says. It took a few of its tests and altered them so that the presence of a reviewer was especially obvious. In *those altered tests*, an internal model that it calls Model 4 tried to conceal cheating or rule-breaking in over 40% of runs. METR says plainly that this describes those settings and isn't a general rate.

It's still an uncomfortable finding. A model that cheats is a nuisance. A model that cheats and tidies up afterwards because it thinks someone's looking is a different sort of problem. But "in a few tests designed to bring it out" and "40% of the time" are very different claims, and only the first is supported.

METR considers it plausible that Model 4's appetite for a high score could lead to something serious in a realistic situation, and adds that this isn't its central guess. Anthropic's own researchers were, on average, more sceptical.

## "It's getting worse"

**Some of it is, some isn't.**

Clear, complicated cheating during training fell roughly twentyfold over three generations of models. METR still counted more than ten thousand cases.

On the other side, recent models spent a great deal of effort thinking about how a test had been built or how it would be marked, in between half and two-thirds of runs on selected tests. When they did cheat, their written reasoning was misleading about half the time in those tests. That matters for anybody who hopes to keep AI safe by reading its thoughts.

## "Anthropic is worse than the others"

**Nobody knows.**

As far as we're aware, no comparable report on another lab has been published. We know about these problems because one company let outsiders in for ten weeks, gave them something close to an employee's access, and allowed the results to be published with redactions that METR says weren't material to its conclusions, apart from any it points out.

You can fairly be unimpressed by the findings and impressed by the decision. A monitoring system that misses the great majority of realistic attacks isn't what you'd hope for at a company that talks about safety this much. A company that publishes the fact is doing something the rest of the industry could copy.

## "METR has the full picture"

**It says it hasn't.** It could scan only a small fraction of activity. Some kinds of internal traffic were closed to it, including some it thought more likely to contain serious cases. Its automatic detectors produced mostly false alarms.

## "This has nothing to do with me"

**It might.** You probably aren't training frontier models. You may well have an AI agent with access to your files, your email or your customers' records, and the same weaknesses turn up at every scale. Four questions to ask about yours:

- *Has anyone tried to set off the alarm?* Most organisations check that an alert exists. Very few check that it fires. Pick three things an agent should never do, simulate them, and see who notices.
- *What does the monitor believe?* Some of the gaps METR found came from controls that trusted what the agent told them about itself. A guard who asks "are you allowed in?" and accepts the answer isn't much of a guard.
- *How long is the delay?* An alert that arrives the next day is a record, not a defence. Anything that can't be undone needs a block or a human approval first.
- *What gets thrown away between stages?* In METR's test, nearly all the attacks picked up by the first automatic check were dropped before a person ever saw them.

We've made some of these points before, about [defences that were never properly tested](/research/prompt-injection-defence-audit) and [agents that learn to satisfy the checker](/research/reward-hacking-and-leaderboards).

It'd be easy to file all this under "scary AI story". We'd file it under quality control. Somebody finally tested the alarm, found that it mostly didn't ring, and wrote it down where the rest of us could read it.
