---
seo: Benchmark Contamination in LLMs: 2026 Evidence Review
date: 2026-12-23
updated: 2026-12-25
order: 8
topic: evaluation-science
alt: A grid of squares with colour spreading from one corner
faq: What is benchmark contamination? | It is when questions or answers from a test appear in the data used to train a model. The model may then recall an answer instead of working it out.
faq: Can contamination be detected from outside? | Sometimes, but not reliably. A 2026 review found no method that works across every type of contamination, level of access and stage of training.
title: Benchmark contamination: why a clean result proves so little
description: Leaked test questions can inflate AI scores, and a 2026 study shows how ordinary training can hide the evidence from the tools built to find it.
source: On the Fragility of Benchmark Contamination Detection in Reasoning Models, ICLR 2026 | https://proceedings.iclr.cc/paper_files/paper/2026/file/a3860475ddbfb8c644c43f0dcd266b66-Paper-Conference.pdf | Read: main text and tables
source: Contamination review, GEM workshop 2026 | https://aclanthology.org/2026.gem-main.50.pdf | Read in part
source: The Reliability Gap in Benchmark Auditing | https://arxiv.org/abs/2606.03305 | Read in part
source: Portuguese benchmark contamination study, LREC 2026 | https://aclanthology.org/2026.lrec-1.374.pdf | Read in part
source: Taught Alike, Graded Alike | https://arxiv.org/abs/2612.02380 | Read in part; used for errors in the MMLU answer key
source: NE2NE contamination study | https://ne2ne.com/research/contamination-paper | Summary page; not peer reviewed as far as we know
source: Vectofly: our own result for this article | /our-studies#benchmark-contamination-what-we-know | Method and result; worked out from public figures on 25 December 2026
---
This is a short review of what's been published in 2026 on benchmark contamination, which is when test questions turn up in a model's training data. For each finding we give the evidence and how much weight we'd put on it.

**In one paragraph:** contamination is widespread and hard to size. The tools for detecting it fail in both directions, and a normal training step can hide it from them. Some famous answer keys are simply wrong. The best protections are private, recent or hands-on tests, and using several unlike ones together.

## Finding 1. It inflates scores, by an amount nobody can pin down

*Our confidence: high that it happens, low on any single figure.*

A review presented at the GEM workshop gathered earlier studies and found reported inflation from about 6% to 40%, depending on the benchmark and the method. That's wide because benchmarks differ. A famous test copied onto thousands of web pages is in a worse state than one published in October.

A company called NE2NE tried to measure the problem broadly, testing 17 leading models on 18 public benchmarks. It blanked out words in the questions that nobody could reasonably guess and checked whether models filled them in anyway. It reported contamination in 57.3% of cases, with every model and every benchmark showing some. That's one firm using one method, and as far as we know it hasn't been peer reviewed, so we'd hold the figure loosely.

A more formal study at the LREC conference looked at tests in Brazilian Portuguese and found that models with better scores were also more likely to be able to recite test items word for word. The correlation was 0.60. You can read that two ways. Perhaps the scores were inflated by memory. Or perhaps stronger models simply remember more of everything, including things that don't help them. The study can't fully separate the two, which is rather the point.

What we take from the three together is that "how contaminated is it?" has no general answer. It depends on the test, its age, how it was published and how you look. If someone quotes you a single percentage for a whole industry, ask which benchmarks it came from.

## Finding 2. Ordinary training can wipe the fingerprints

*Our confidence: good. It's a peer-reviewed study with a clean design.*

This is the most worrying result in the pile. A group from the University of Illinois and the University of Washington contaminated models on purpose and then ran the detectors on them.

At first, several worked. One of the better ones averaged about 89 on a scale where 50 is a coin toss and 100 is perfect. Then the researchers applied a round of reinforcement learning, a standard step that turns a base model into one that reasons. The same detector dropped to about 75. Another went from 70 to almost exactly 50, which is to say it stopped working.

The evidence faded and the advantage stayed. Contamination had raised scores by nearly nine points on average across six benchmarks.

Contaminating a model that could already reason was worse. Scores leapt, in one case from an average of 48 to 60, and most detectors were left guessing. The authors think such a model gets more confident about that *kind* of question in general, including ones it has never seen. A tool looking for suspicious familiarity finds it everywhere, and so finds nothing.

The practical upshot is uncomfortable. A developer could use leaked questions, by accident or otherwise, carry on with its usual training, and hand the finished model to an auditor with a clear conscience and a clean report. Nothing in this study says that any particular company has done so. It says we couldn't tell.

## Finding 3. The tools accuse the innocent as well

*Our confidence: good.*

A separate audit covered three methods and 335 tests of them. One popular approach gave high contamination scores to any data that resembled the training material, whether or not the model had seen it. The GEM review looked at five families of methods and found none dependable in every situation you'd want to use it.

A clean result doesn't prove a model is clean, and a positive one doesn't prove that it's dirty.

This matters because an accusation of contamination is serious. It suggests that somebody cheated, or was careless. If the tool that produced it lights up for any text that merely resembles the training data, a perfectly honest model trained on good textbooks will look guilty. Anyone who has been accused of plagiarism by a piece of software will recognise the problem.

## Finding 4. Some answer keys are wrong

*Our confidence: high. The corrections were checked against experts and published sources.*

Researchers at the University of Colorado Boulder looked at 69 questions in MMLU, a widely quoted knowledge test, where twelve leading models all disagreed with the official answer. They could settle 63. In every one of those, the key was wrong and the models were right.

The best model they tested got 169 questions "wrong", and more than half of those had a faulty key. So at the top of an old benchmark, part of what's measured is willingness to repeat other people's mistakes. A contaminated model that had memorised the key would beat an honest one that knew the subject. We tell [the longer version of that story](/research/better-models-same-mistakes) elsewhere.

## Our own test: what would one leaked board do to our ranking?

*Our confidence: high for our table, which is all it covers.*

The study in Finding 2 saw contamination add nearly nine points. So we took each of the 28 ranked models that has an Intelligence Index score, pretended it had gained nine points it didn't deserve, and recalculated everything.

On that board alone, a cheat like that climbs 5.4 places on average and as many as nine. In our combined ranking it climbs 2.9 on average and seven at worst. Using five unlike boards roughly halves the damage. It doesn't remove it, and we'd have no way of knowing it had happened.

## Which tests hold up better

| Design | Why it helps | What you give up |
|---|---|---|
| Private questions | Hard to leak if outsiders can't read them | You have to trust whoever runs it |
| Questions written after training ended | The model can't have seen them | They go stale quickly |
| Live voting, such as [Arena](/research/what-arena-votes-measure) | No fixed key to steal | It measures liking, not correctness |
| Altered versions of known questions | Catches a memorised answer | Takes work to do well |
| Long practical tasks | Too many valid answers to memorise | Slow and costly to mark |

None of these is immune. A private test can leak through a contractor. A new one is only new for a few months. The useful question isn't which design is safe, but whether the tests you're relying on would all fail for the *same* reason. If they would, you have one piece of evidence and not five.

## What we don't know

Nobody has shown how contaminated the current commercial models are, because outsiders can't see the training data and, as Finding 2 shows, can't reliably infer it. Several of these papers we read only in part, and the source list says which.

## How we handle it, and how you might

Our [consensus score](/methodology) draws on five boards built in different ways, on the theory that a model that has quietly seen one test is less likely to have seen them all. It's a partial defence.

As a reader, be wary of old, famous benchmarks where every model scores above 90. Be curious about a model that's brilliant on one public test and ordinary everywhere else. Ask when the questions were written.

And keep twenty or thirty examples of your own work, with notes on what a good answer looks like, somewhere they'll never be published. It's the only test you'll use where you can be certain nobody has seen the paper.
