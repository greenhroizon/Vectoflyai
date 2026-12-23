---
seo: Benchmark Contamination in LLMs: 2026 Evidence Review
date: 2026-12-23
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
---
Picture an exam hall where some of the students have seen last year's paper, a few have seen this year's, and the invigilator has no way to tell which. The marks still get published. Employers still hire on them.

That's roughly the position of anyone who compares AI models using public benchmarks. The questions are on the internet. The models are trained on the internet. Sooner or later the two meet, and when they do, a high score might mean the model has worked something out or might mean it has seen the answer.

The word for this is contamination, and it usually happens by accident. The interesting question is what anybody can do about it.

## How much does it matter?

Nobody has a single figure, and you should be suspicious of anyone who offers one. A review presented at the GEM workshop this year gathered up earlier studies and found reported inflation running from about 6% to 40%, depending on the benchmark and how the researchers had gone about measuring it.

That's a wide range because benchmarks differ. A famous test that's been copied onto thousands of web pages is in a much worse state than one published in October.

A company called NE2NE tried to measure the problem broadly, testing 17 leading models on 18 public benchmarks. It blanked out words in the questions that nobody could reasonably guess and checked whether models filled them in anyway. It reported contamination in 57.3% of cases, with every model and every benchmark showing some. That's one firm using one method, and as far as we know it hasn't been peer reviewed, so we'd hold the figure loosely.

A more formal study at the LREC conference looked at tests in Brazilian Portuguese and found that models with better scores were also more likely to be able to recite test items word for word. The correlation was 0.60. You can read that two ways. Perhaps the scores were inflated by memory. Or perhaps stronger models simply remember more of everything, including things that don't help them. The study can't fully separate the two, which is rather the point.

## The detectors, tested

You might hope that somebody has built a tool to catch this, and several people have. Most of them work by looking for signs that a model finds a question unusually familiar, much as a teacher might notice a pupil who starts writing before finishing the paper.

This year a group from the University of Illinois and the University of Washington put those tools through a proper examination, and their results are the most worrying thing we've read on the subject.

They began by contaminating models on purpose. They took ordinary base models and trained them on the test questions, then ran the detectors. At that stage, several of the methods worked. One of the better ones averaged about 89 on a scale where 50 is a coin toss and 100 is perfect.

Then they applied a round of reinforcement learning, the technique used to turn a base model into one that reasons. It's a standard step, and nobody would think twice about seeing it in a model's history. The same detector dropped to about 75. Another went from 70 to almost exactly 50, which is to say it stopped working altogether.

The evidence faded while the unfair advantage remained. In the study, contamination had raised scores by nearly nine points on average across six benchmarks.

They also tried it the other way round, contaminating models that could already reason by training them on worked solutions. This was worse. Scores leapt, in one case from an average of 48 to 60. Most detectors were left close to guessing.

The authors' explanation is that a model trained this way doesn't just memorise the test. It gets more confident about that *kind* of question in general, including ones it has never seen. A tool looking for suspicious familiarity finds it everywhere, and so finds nothing.

## False alarms as well

If the tools only ever missed cheats, that would be bad enough. A separate audit published in the summer, covering three methods and 335 separate tests of them, found the opposite failure. One popular approach gave high contamination scores to any data that looked like the training material, whether or not the model had ever seen it.

So a clean result doesn't prove that a model is clean, and a positive one doesn't prove that it's dirty. The GEM review reached much the same verdict after looking at five families of methods. None was dependable across all the situations you'd want to use it in.

Anyone who has been accused of plagiarism by a piece of software will recognise the shape of the problem.

## Some tests are simply wrong

There's a twist to all this that we only came across recently. For years people have treated the answer key as the one fixed thing in a benchmark. It isn't.

Researchers at the University of Colorado Boulder looked at questions in MMLU, one of the most widely quoted knowledge tests, where twelve leading models all disagreed with the official answer. There were 69 of them. The authors checked these against experts and published sources and were able to settle 63. In every one of the 63, the key was wrong and the models were right.

The best model they tested got 169 questions "wrong" in total, and more than half of those had a faulty key. At the very top of an old benchmark, then, part of what's being measured is a model's willingness to repeat other people's mistakes. A contaminated model that had memorised the key would score *better* than an honest one that knew the subject.

## Tests that stand up better

Some designs cope with this better than others, though none is immune.

Private tests are the most obvious defence. If no outsider can read the questions, they're far harder to leak, and in return you have to trust whoever's running it. New questions help too, because a model can't have trained on something written after its training ended. Live formats such as [Arena's public voting](/research/what-arena-votes-measure) have no fixed answer key to steal, although they bring problems of their own.

You can also change the questions. Take a maths problem, alter the numbers, and see whether the model still gets it. Someone who understood the method won't be troubled. Someone who learned the answer will confidently give you the old one.

Long, practical tasks are harder to memorise than multiple choice. There are only four letters to remember in a quiz. There are a great many ways to build a working program.

## What we do about it

We don't run tests, so we can't fix this at the source. What we can do is avoid leaning on any single one. Our [consensus score](/methodology) draws on five boards built in different ways, on the theory that a model that has quietly seen one test is less likely to have seen them all. It's a partial defence, no more.

As a reader, we'd suggest three habits. Give very little weight to old, famous benchmarks, especially when every model scores above 90. Be curious about any model that's brilliant on one public test and ordinary everywhere else. And ask when the questions were written, which is a surprisingly good guide to how much you should trust the answers.

Better still, keep a small test of your own. Collect twenty or thirty examples from your real work, write down what a good answer looks like, and never put them online. It won't impress anyone at a conference. But it'll be the only benchmark you use where you can be certain that nobody has seen the paper.
