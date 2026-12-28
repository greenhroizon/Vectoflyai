---
title: You asked for an AI toolkit and got wave physics
seo: AI-Invented Package Names: How Often the Wrong One Exists
description: AI tools sometimes name software packages that don't exist. We checked 1,000 real ones and found a quieter problem: wrong names that do.
date: 2026-12-28
order: 1.01
topic: agents-and-safety
alt: A row of identical parcels on a shelf, with one open to show something unexpected inside
source: The Range Shrinks, the Threat Remains | https://arxiv.org/abs/2605.17062 | Read: version 4, November 2026, including the corrections to earlier versions
source: We Have a Package for You! | https://arxiv.org/abs/2406.10279 | The 2025 study it repeats; figures taken from the newer paper
source: Python Package Index | https://pypi.org | File lists and descriptions of 1,000 popular packages, read 28 December 2026. Nothing was installed
source: Top PyPI Packages | https://github.com/hugovk/top-pypi-packages | Download ranking, 1 December 2026
source: Vectofly: our own result for this article | /our-studies#ai-invented-package-names | Method and result; measured on 28 December 2026
faq: What is slopsquatting? | Registering a software package under a name that AI tools tend to invent, in the hope that somebody installs it. The name joins "slop", for careless AI output, with "typosquatting", which does the same with spelling mistakes.
faq: How do I check a package an AI suggests? | Look for the install command on the project's own website or code page, and copy it from there. Checking only that the package exists isn't enough, because the wrong package may exist too.
---
There's a popular toolkit for building AI agents called Strands. In your code, you write `import strands`. So you'd expect to install it by typing `pip install strands`.

Do that, and you'll get a package for "standing waves approximations for the n-dimensional Schrödinger problem". It's a perfectly respectable piece of physics software, and it'll do nothing for your agents. The one you wanted is `strands-agents`.

Nobody has been attacked in this story. Nobody has even made a typing mistake. It's just that in Python, the name you *use* and the name you *install* are two different things, and nothing makes them match.

That matters more than it used to, because AI tools now write a lot of install commands.

## The danger people talk about

Ask a model for code, and now and then it will tell you to install something that doesn't exist. Somebody with bad intentions can find a name that models keep inventing, register it, and wait. This has a name, slopsquatting.

The best recent measurement is by Aleksandr Churilov, an independent researcher. In April he gave five models almost 40,000 programming requests each. Between **3.6% and 5.0%** of the packages they mentioned didn't exist. A study published in 2025, with older models, had found 5.2% for commercial models and 21.7% for open ones, so things have improved.

What worries him is that the models agree. **104 invented names came up in all five.** A name that one model makes up once is useless to an attacker. A name that everybody's model makes up is worth having.

How often do they get taken? About 1% of the invented names were registered by someone within six months. At least 23 names that the models suggest had, at some point, hosted malware that was later removed. That's not a flood. It isn't nothing.

## A correction worth more than the headline

The paper is on its fourth version, and the author lists what earlier ones got wrong. The biggest fix: they'd counted some *correct* answers as inventions. A model had written the right import name, and the checker, looking for a package called that, didn't find one.

In other words, the researcher's own software had tripped over the same mismatch we started with. With all the corrections made, the rates came down by about a fifth.

We thought: if that confuses a careful study, how often does it lie in wait for everyone else?

## What we did

We took the 1,000 most downloaded Python packages and read the list of files in each, without installing anything. That tells you what name you'd use in your code. Then we compared it with the name you'd install.

- 959 had files we could read this way.
- 108 share a family name with others, as Google's and NVIDIA's do. We set those aside, because there's no single name to guess.
- For **88 of the rest, about one in ten, the two names are different.**

These aren't obscure. They include the usual tools for reading Word files, handling images, parsing web pages and talking to databases.

Then we asked what you'd get if you made the natural mistake, and installed the import name.

{{bars What you'd get by installing the import name, 88 packages | packages | Nothing: no such package=32, Another project for a similar job=21, The right project or a signpost to it=14, A project for a different job=13, No usable description=8}}

**Nothing there** is the good outcome. You get an error and go and look it up. It's also the risky one if a stranger can claim the name later. We aren't printing the list for that reason. Some of those names may be reserved by PyPI; we can't tell from outside.

**A signpost** is what careful projects do. Try to install `zmq` and the description says "You are probably looking for pyzmq." Google does the same for its `grpc` packages. Three cheers for everyone who bothered.

**The other 42** are where it gets odd. The name exists, and it belongs to something else. If it installs, nothing tells you that you have the wrong thing. We didn't install any of them, and some are so old that they may fail.

| You use | You should install | The first name belongs to |
|---|---|---|
| `strands` | `strands-agents` | Wave physics |
| `agents` | `openai-agents` | Reinforcement learning tools for TensorFlow |
| `hydra` | `hydra-core` | A bloom filter, which is a way to test set membership |
| `serial` | `pyserial` | A tool for converting data to JSON and XML |
| `xdist` | `pytest-xdist` | Distance calculations |

These packages have done nothing wrong. Their authors picked a short name, and anyone is allowed to.

## Why the usual advice falls short

The standard tip is to check that a package exists before you install it. Some tools now do that automatically. It's worth doing, and against pure inventions it works.

Look at our numbers, though. Leave out the 14 cases where you'd end up in the right place, and there are 74 ways to go wrong. An existence check catches 32. It waves through the other 42, because those packages do exist. **On this kind of mistake, "does it exist?" misses more than half.**

And an AI agent has a particular weakness here. If the wrong package installs cleanly, it sees no error and carries on. When the code fails a minute later with a puzzling message, it may try to fix the code.

We should be clear about what we *didn't* measure. We don't know how often AI tools make this specific mistake. Popular packages are all over their training data, and we'd expect a good model to know that `sklearn` comes from `scikit-learn`. The risk should grow as names get rarer, which is where nobody's looking.

## A better question

Swap "does it exist?" for **"is this the one the project tells me to install?"** The answer is on the project's own page, and copying the command from there takes ten seconds.

For anyone letting an agent install things:

1. **Make it show the source.** Ask for a link to the project's own install instructions next to every new package. If it can't give one, stop.
2. **Keep a list of approved packages.** New ones need a person to say yes. It's a dull rule, and it stops an agent's guess from becoming an installation.
3. **Use a lock file,** which records exactly which packages and versions you use, so that a surprise shows up as a change that somebody can see.
4. **Be wary of very new packages with no history.** A name registered last week that your model recommends with confidence deserves a proper look.
5. **Try it somewhere harmless first.** Installing a package can run its code. Do that in a throwaway environment and not on the machine with your passwords.

If you publish a package under a name that differs from its import name, consider registering the import name too and leaving a signpost, as `pyzmq` did. You may save a stranger an afternoon.

## Limits

We used the 1,000 most popular Python packages, so this says nothing about JavaScript or the long tail. When a package offered several import names, we picked the closest to its own name. We sorted the results into groups by reading short descriptions, and somebody else might move one or two between "similar" and "different". The page for each of these could change tomorrow.

And a word in favour of the machines. This confusion isn't new. People were installing the wrong package long before. What's new is having an assistant that makes the mistake quickly, politely and without looking puzzled.
