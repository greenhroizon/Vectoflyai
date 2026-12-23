---
title: 217 papers on AI defences, and most never faced a smart attacker
seo: Prompt Injection Defences: What a 217-Paper Audit Found
description: A new audit shows how rarely defences against jailbreaks and prompt injection are tested by someone who knows how the defence works.
date: 2026-12-23
order: 11
topic: agents-and-safety
alt: An arrow slips through the gaps in three rings of walls
source: What Do Evaluations of LLM Defenses Report? | https://arxiv.org/abs/2612.00254 | Read in part: main text and most tables
faq: What is prompt injection? | It is an attack that hides instructions in content an AI reads, such as an email or web page, so that the AI follows the attacker instead of the user.
faq: Can prompt injection be fully prevented? | Not reliably today. Filters reduce the risk, but the safest approach is to limit what an agent can do, so that a successful attack causes little damage.
---
Suppose a lock company tells you its lock survived every test. You ask who tested it, and it turns out they used a list of keys made for other locks. You would want to know more.

An audit by Abrar Alotaibi and colleagues, based on searches run in November 2026, finds that research on AI defences is often in that position.

## What they did

The team searched arXiv and Scopus for papers on defending language models against jailbreaks and prompt injection. They coded 217 papers against 24 questions, such as whether the attack was adapted to the defence and whether the experiment was repeated. Of those, 198 test at least one defence, split into three groups: highly cited papers, a random arXiv sample, and a sample found only in Scopus.

## The key finding

A **static attack** is a fixed list of known bad prompts. An **adaptive attack** is built by someone who knows how the defence works and is trying to beat it. Real attackers are adaptive.

| What the paper reported | Highly cited | Random arXiv | Scopus only |
|---|---:|---:|---:|
| Static attacks only | 63% | 68% | 96% |
| Attack designed around the defence | 16% | 11% | 0% |
| Repeated runs | 26% | 22% | 25% |
| Judge checked by the authors | 32% | 32% | 10% |
| Code or data released | 76% | 42% | 42% |

At best, about one paper in six tried an attack that took the defence into account. Three-quarters did not report repeating their experiments.

> "Blocked 98% of attacks" usually means it blocked 98% of attacks written before the defence existed.

## Fame does not fix it

You might expect the most cited papers to be more rigorous. They were better in some ways: more likely to describe the attacker, test closed models and share code. On the parts that decide whether a claim can be trusted, which are the attacks, the judging and the uncertainty, the authors saw no clear difference.

Citation counts tell you a defence is well known. They do not tell you it works.

## What the audit does not say

It measures what papers *report*, not whether the defences are any good. A team may have run tests that it did not write up.

The authors also point out limits in their own work. An AI model proposed the codes, a second reviewed them and one author verified them, seeing the suggestions as they did so. In a small check where two papers were coded by hand first, the author matched the AI's codes on only 22 of 48 fields. The Scopus-only group has just 24 papers, so its percentages are rough. The broad pattern looks solid. The exact figures should be held loosely.

## Six questions for a vendor

If someone offers to protect your AI system, ask:

1. **Did anyone attack it who knew how it works?** If not, the success rate is a best case.
2. **Which model and version was tested?** A result from an older model may not carry over.
3. **How often does it block harmless requests?** A filter that refuses everything is perfectly safe and useless.
4. **How many times was the test run, and how much did results vary?**
5. **Who decided whether an attack succeeded, and was that judge checked?**
6. **What does it add in delay and cost?** Between a quarter and just over half of the papers measured this.

The authors propose a similar nine-point checklist for researchers.

## What to do in the meantime

Assume that some attacks will get through, and arrange things so that they do not matter much:

- **Give agents the least access they need.** An assistant that reads email does not need permission to delete it.
- **Require a person's approval** for payments, messages to outsiders, and anything that cannot be undone.
- **Keep untrusted content apart.** Text from the web is data. It should never be able to issue orders.
- **Separate private data from outgoing channels.** An agent that can read secrets should not also be free to post online.
- **Log every action** so that you can see what happened and undo it.

Filters are worth having as one layer. The limits on what an agent can do are what protect you when the filter fails.
