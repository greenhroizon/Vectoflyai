---
date: 2026-12-23
updated: 2026-12-25
order: 9
topic: evaluation-science
alt: Rows of triangles all leaning the same way past one missed target
title: Twelve AIs said the answer key was wrong. They were right.
seo: Why Better AI Models Make the Same Mistakes
description: A new study of shared errors has good news about AI knowledge and bad news for anyone who uses one model to check another.
source: Taught Alike, Graded Alike: Why Better Models Make the Same Mistakes | https://arxiv.org/abs/2612.02380 | Read in part: main text, not all appendices
source: METR: Q4 2026 capability update | https://metr.org/blog/2026-11-20-q4-2026-capability-update/ | Main text read; used for judge bias
source: Vectofly: our own result for this article | /our-studies#better-models-same-mistakes | Method and result; worked out from public figures on 25 December 2026
---
On 69 questions of a famous exam, twelve of the world's best AI models gave the same answer, and all twelve were marked wrong.

They came from three rival companies: four from Anthropic, four from Google, four from OpenAI. The exam was MMLU, a knowledge test that has been quoted in press releases for years. Liang Yue and Eric Vance, at the University of Colorado Boulder, had been looking for patterns in how models fail, and here was a very strange one.

A dozen experts who agree on something the textbook calls false have either picked up the same misconception or found a mistake in the textbook. So the two researchers went and checked the textbook.

For 34 of the questions, human experts had already published corrections. For the other 35 they hunted down reliable sources themselves. By the end they had settled 63 of the 69.

The models were right in every one.

It would have made a cheerful paper on its own. But Yue and Vance weren't really interested in catching out an old exam. People had noticed that good models tend to fail on the same questions, and the usual explanation was that they're all becoming alike: same internet, same blind spots. The faulty key suggested something simpler. If the marking is wrong, every good model will get that question "wrong" together.

They ran the comparison again with a corrected key. Under the old one, leading models' errors had looked more alike than those of the previous generation, 0.57 against 0.53. Under the new one the difference vanished, 0.50 against 0.51. The models hadn't been converging on the same mistakes. They'd been converging on the right answers, and tripping over the same broken questions on the way.

So far, so good for the machines. Then the researchers turned to what happens when models teach each other.

It's worth pausing on how long the bad questions had survived. MMLU is one of the most quoted tests in the field, and it was in use long before any of these twelve models existed. All that time, a model that knew the right answer to one of those questions was being marked down for saying so. The best model in the study missed 169 in total, and more than half of them, 54%, had a key that's now known to be wrong.

## The pupils

Much of today's training uses AI-generated feedback, because it's cheap and there's plenty of it. To see what that does, the authors had twelve AI judges label 15,000 pairs of chatbot answers, saying which was better, and trained small models on each judge's opinions.

The small models came out like their teachers. In 28 cases out of 30, a student's errors resembled its own teacher's more than any other judge's. You could hand the researchers a pupil and they could usually tell you whose classroom it had been in.

You might hope that a brighter pupil would see past the teacher's mistakes. It went the other way. As the students grew from 1.7 billion to 8 billion parameters, the share of their errors that the teacher also made rose from 56% to 67%.

Think about what that means for a company that trains its next model on the judgements of its last one. Whatever the judge gets wrong is passed along. And the more capable the student, the better it learns the wrong lesson. Nobody has to make a bad decision for this to happen. It only takes a sensible one, repeated.

## The judges

Next they looked at 142 public "reward models", built by 17 developers for the sole purpose of scoring answers. Their mistakes overlapped so heavily that, statistically, the whole collection was worth about 2.6 independent opinions.

{{bars How many opinions you are really getting | - | Reward models in the pool=142, Independent evaluators they equal=2.6}}

Then came the contest. Thirteen graders, twelve of them AI systems and one the human vote, ranked the same thirteen groups of models. Between them they crowned eleven different winners. The group trained on human votes was never placed higher than fifth by any AI judge.

The natural response is to average the judges. That made it worse. A single judge's ranking had a correlation of 0.19 with the human one, which is feeble. The average of them all managed 0.09. Averaging cancels random errors, and these weren't random.

One thing helped. When each model was graded only by judges that had nothing to do with its training, agreement with human voters rose to 0.69. A stranger turned out to be worth more than a crowd of relatives.

METR had found something similar a month earlier. When one AI marked a stronger model's work, it gave about 0.2 more than a human marker did, on a scale from 0 to 1. So the judges aren't simply noisy. They lean, and they lean towards work that looks like the best of their own kind.

There was a hint of home advantage as well. On one public test, a judge placed its own developer's chatbots about two and a half places higher than others did. That test covers only 19 chatbots, so we wouldn't build a scandal on it. We'd certainly avoid using a company's own model as the only judge of that company's work.

## The rest of us

Plenty of people now ask two or three models the same question and trust whatever they agree on. After reading this, we'd call the habit better than nothing and not nearly as good as it feels. It catches slips. It can't catch what both models learned in the same place, and in those cases agreement makes you *more* confident in something false.

The way out is to check by a different route.

| Instead of | Try |
|---|---|
| Asking a second model whether the code is right | Running the code against tests |
| Asking for another summary | Checking three claims against the source document |
| Polling five models for a fact | Looking it up in a primary source |
| An AI judge alone | An AI judge plus a human check on a random sample |
| Two models from similar developers | One model and one rule-based check |

Every suggestion on the right involves something that doesn't share a teacher with the thing being checked. A test suite has no opinions. A source document was written before the model was. A person looking at a random tenth of the output will be tired and inconsistent, and their mistakes will at least be *different* mistakes.

We put numbers on it with a simple calculation. Take two checkers, each right nine times out of ten. If their mistakes have nothing to do with each other, the second one catches 90% of the first one's errors. If their mistakes are correlated at 0.5, which is close to what this study measured among leading models, it catches 45%. At that level, about 60 in every 1,000 answers the pair *agree* on will be wrong. With truly independent checkers it would be 12.

If you do want to lean on several models, find out how often they fail together. Take a hundred questions you know the answers to. Count what the first gets wrong, then how many of those the second gets wrong too. If it's most of them, your second opinion is an echo and you can stop paying for it.

This lands on our own desk. Several of the boards behind our [consensus score](/methodology) use AI judges somewhere, and if those judges are related, agreement between the boards is worth less than it looks. That's one reason we include boards based on human votes. Voters have [plenty of faults](/research/what-arena-votes-measure), but not the same ones.

The study has limits of its own. The student models were small, the training covered a single kind of task, and some of the source-checking was done by an author who knew what the models had said. The MMLU finding is on firmer ground than the rest, because a separate check by crowd workers, who weren't told, pointed the same way.
