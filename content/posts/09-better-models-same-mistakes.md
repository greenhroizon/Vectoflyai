---
date: 2026-12-23
order: 9
topic: evaluation-science
alt: Rows of triangles all leaning the same way past one missed target
title: Twelve AIs said the answer key was wrong. They were right.
seo: Why Better AI Models Make the Same Mistakes
description: A new study of shared errors has good news about AI knowledge and bad news for anyone who uses one model to check another.
source: Taught Alike, Graded Alike: Why Better Models Make the Same Mistakes | https://arxiv.org/abs/2612.02380 | Read in part: main text, not all appendices
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; used for judge bias
faq: Is it worth asking two AI models the same question? | It can catch random slips. It's weaker at catching errors that both models learned from similar data, so agreement should raise your confidence only a little.
faq: What is a reward model? | It is a model trained to score answers. Developers use reward models to steer training, and some teams use them to grade output automatically.
---
Somewhere in a very large pile of exam questions, something odd was going on. Twelve of the best AI models available, four each from Anthropic, Google and OpenAI, had been given a well-known knowledge test called MMLU. On 69 of its questions, all twelve gave the same answer, and all twelve were marked wrong.

There are two ways to explain a dozen experts agreeing on something the textbook says is false. Either they've all picked up the same misconception, or the textbook has a mistake in it.

Liang Yue and Eric Vance, at the University of Colorado Boulder, went and checked. For 34 of the questions, human experts had already published corrections. For the other 35, the authors looked for reliable sources. By the end they could settle 63 of the 69. In every one of those, the models were right and the official answer was wrong.

## A mistake can belong to the test

It's a nice story about clever machines, but the authors are after something else. Their question is where shared mistakes come from, and their answer is that a lot of them don't come from the models at all.

People have noticed for a while that good models tend to fail on the same questions. The usual reading is that they're becoming alike, trained on the same internet and picking up the same blind spots. Yue and Vance show that part of this is an illusion created by faulty marking. If the key is wrong, every good model will get that question "wrong" together, and it'll look as though they share a flaw.

The best model in the study missed 169 questions. More than half of those, 54%, had a key that's now known to be wrong.

When the authors compared leading models using the original key, their errors looked more alike than those of the previous generation, with a correlation of 0.57 against 0.53. When they used the corrected key, the difference disappeared: 0.50 against 0.51. Models hadn't been converging on the same mistakes. They'd been converging on the right answers, and bumping into the same broken questions on the way.

## The part that should worry you

If the study stopped there it would be cheerful reading. It goes on to look at models that learn from other models, and at models that grade them, and the mood changes.

Take teaching first. The authors had twelve different AI judges label 15,000 pairs of chatbot answers, saying which was better. Then they trained small models on each judge's opinions. The small models picked up their teacher's particular errors, and could usually be matched to the right teacher by looking at them. In 28 cases out of 30, a student resembled its own teacher more than it resembled any other judge.

It got stronger with size. As the students grew from 1.7 billion to 8 billion parameters, the share of their errors that their teacher also made rose from 56% to 67%. A better pupil copies the teacher's mistakes more faithfully.

That has a practical echo. A great deal of training now relies on AI-generated feedback, because it's cheap and there's plenty of it. Whatever the judge gets wrong is passed along, and the more capable the student, the better it learns the wrong lesson.

The authors also looked at 142 public "reward models" from 17 developers. These are models built to score answers. They made such similar mistakes that, statistically, the whole collection was worth about 2.6 independent opinions.

{{bars How many opinions you are really getting | - | Reward models in the pool=142, Independent evaluators they equal=2.6}}

## Thirteen judges, eleven winners

The grading results are the ones we've thought about most, for obvious reasons.

The researchers asked thirteen graders to rank the same thirteen groups of models. Twelve of the graders were AI systems and one was the human vote. Between them, they named eleven different winners. The group of models trained on human votes was never ranked higher than fifth by any AI judge.

You might think the solution is to average lots of judges. It made things worse. A single judge's ranking had a correlation of 0.19 with the human ranking, which is feeble. The average of all of them scored 0.09, which is nearly nothing. Averaging cancels out random errors. These errors weren't random, so they simply piled up.

One approach did help. The authors split the judges into two groups and had each model graded only by judges that had nothing to do with its training. That lifted the agreement with human voters to 0.69. A judge who isn't related to the contestant turns out to be worth more than a crowd of judges who are.

They also found a hint of home advantage. On one public test, a judge placed chatbots made by its own developer about two and a half places higher than others did. The test covers only 19 chatbots, so we wouldn't build a scandal on it. We'd certainly avoid using a company's own model as the only judge of that company's work.

METR reported something in the same spirit in November. One of its AI judges marked a stronger model's work about 0.2 higher than a human did, on a scale from 0 to 1.

## What to do with a second opinion

A lot of people have adopted the habit of asking two or three AI models the same question and trusting whatever they agree on. After reading this, we'd describe that habit as better than nothing and not nearly as good as it feels.

It does catch slips. If one model misreads a date and the other doesn't, you'll notice. What it can't catch is anything they both learned from the same place, and agreement in those cases will make you *more* confident in something false.

The way round it is to check by a different route, not simply with a different model.

| Instead of | Try |
|---|---|
| Asking a second model whether the code is right | Running the code against tests |
| Asking for another summary | Checking three claims against the source document |
| Polling five models for a fact | Looking it up in a primary source |
| An AI judge alone | An AI judge plus a human check on a random sample |
| Two models from similar developers | One model and one rule-based check |

Every suggestion in the right-hand column involves something that doesn't share a teacher with the thing being checked. A test suite has no opinions. A source document was written before the model was. A person looking at a random tenth of the output will be tired and inconsistent, and their mistakes will at least be *different* mistakes.

If you do want to rely on several models, measure how often they fail together. Take a hundred questions where you know the answers. Count how many the first model gets wrong, then how many of those the second also gets wrong. If it's most of them, your second opinion is an echo, and you can stop paying for it.

## A note to ourselves

We publish rankings, so we'd better say how this affects us. Several of the boards we use involve AI judges somewhere in the process. If those judges are related, then agreement between the boards is worth less than it appears, and our [consensus score](/methodology) inherits the problem.

It's one of the reasons we include boards based on human votes next to those based on right and wrong answers. Voters have plenty of faults, as we've [written elsewhere](/research/what-arena-votes-measure). They're just not the same faults.

The study has limits of its own. The student models were small, the training covered a single kind of task, and some of the source-checking was done by an author who knew what the models had said. The MMLU finding is on firmer ground than the rest, because a separate check by crowd workers, who weren't told, pointed the same way.

We'd take one thing from it above all. When a group of good models disagrees with an answer key, look at the key. And when a group of good models agrees with *you*, look at where they learned it.
