---
title: The Hindi surcharge: what your language adds to an AI bill
seo: AI Token Cost by Language: Hindi, Tamil, Bengali and More
description: The same sentence costs 59% more in Hindi and twice as much in Telugu. We measured 19 languages and found the cheapest fix.
date: 2026-12-27
order: 1.01
topic: cost-and-speed
alt: One sentence cut into six blocks above, and the same sentence cut into many small blocks below
source: The Indic Token Tax in 2026 | https://arxiv.org/abs/2611.13058 | Read: main results, method, costs and limitations
source: The Language Energy Tax | https://arxiv.org/abs/2612.18774 | Read: main results and limitations
source: Measuring the Tokenization Premium | https://arxiv.org/abs/2608.09046 | Read: abstract and results table through a search listing
source: Django | https://github.com/django/django | Version 6.1.4; interface messages and their volunteer translations
source: gpt-tokenizer | https://www.npmjs.com/package/gpt-tokenizer | Open-source copy of OpenAI's cl100k_base and o200k_base tokenizers
source: Vectofly: our own result for this article | /our-studies#ai-token-cost-by-language | Method and result; measured on 27 December 2026
faq: Why does Hindi cost more than English in AI models? | Models charge by the token, and the tables that cut text into tokens were built mostly from English. On GPT-4o's tokenizer the same content needs about 1.6 times as many tokens in Hindi.
faq: How can I reduce AI costs for Indian languages? | Keep long instructions in English and use the local language only for the customer's message and the reply. In our worked example that cuts Hindi's extra cost from 59% to 21%.
---
**RECEIPT**

*Item: "Enter a valid email address."*

| Language | Tokens, newer tokenizer | Tokens, older tokenizer |
|---|---:|---:|
| English | 6 | 6 |
| Spanish | 9 | 12 |
| Hindi | 9 | 27 |
| Arabic | 10 | 25 |
| Bengali | 13 | 37 |

*Thank you for your custom.*

Same meaning, same model, same price per token. A company serving customers in Bengali pays about twice as much for that line as one serving them in English, and nobody has put it on a price list.

## What you're being charged for

AI models don't read letters or words. A small program called a tokenizer first cuts your text into pieces, using a fixed table of the pieces it knows, and you pay for each piece. The table is built by looking at a large pile of text and giving the commonest strings an entry of their own. If the pile is mostly English, "address" gets one entry. A Hindi word may have to be spelled out from fragments, and each fragment is billed.

So the surcharge has nothing to do with Hindi being long or complicated. It comes from whose text was in the pile.

## Our measurement

We wanted sentences that people had translated, in many languages, about the same thing. Software has them. Django is a tool used to build websites, and volunteers have translated its messages into dozens of languages. We took every complete message of five words or more, left out any containing code, and counted tokens in English and in translation. We used the tokenizers of GPT-4 and GPT-4o, which are public.

Nineteen languages, between 14 and 109 messages each. The bars show how many tokens the translation needed for each English token.

{{bars Tokens needed for every one in English, GPT-4o's tokenizer | × | Chinese (Simplified)=1.00, Portuguese (Brazil)=1.14, Indonesian=1.15, Spanish=1.17, German=1.27, Arabic=1.30, Russian=1.37, French=1.40, Japanese=1.47, Nepali=1.58, Hindi=1.59, Urdu=1.69, Marathi=1.80, Bengali=1.80, Tamil=1.83, Kannada=1.96, Malayalam=2.09, Telugu=2.17, Punjabi=2.67}}

**Every South Asian language we tested sits below every other language.** Nepali, the best of them, costs more than Japanese, the worst of the rest.

Punjabi's figure rests on only 14 messages, and Tamil and Telugu on about 25 each, so treat those as rough.

## Can you trust a few hundred software messages?

It's a fair question. "Enter a valid email address" isn't literature. So we compared our results with a study that did this properly. In November Johin Johny, Ankur Ghosh and Shervin Sam of Havon AI in Mumbai tested nine tokenizers on 2,009 professionally translated sentences.

| Language | Havon AI | Our count |
|---|---:|---:|
| Hindi | 1.57 | 1.59 |
| Bengali | 1.72 | 1.80 |
| Tamil | 1.98 | 1.83 |
| Kannada | 1.98 | 1.96 |
| Malayalam | 1.95 | 2.09 |
| Telugu | 1.94 | 2.17 |
| Punjabi | 2.62 | 2.67 |

A third paper, posted in December, put Hindi at 1.58. Different texts, different people, and nearly the same answer three times. The surcharge looks real, and for Hindi at least you can plan around it.

The Mumbai study covers more ground than ours, and some of it is worse. Odia needs five times the tokens of English. Santali in its own script needs nearly fourteen times.

## The refund you may already have had

The older tokenizer is the one GPT-4 used. On our messages it charged 4.8 times as much for Hindi, 7 for Tamil and 8.8 for Malayalam. The newer one brings those down to 1.6, 1.8 and 2.1.

That's a cut of two thirds or more in the token count, for doing nothing except moving to a newer model. If you worked out two or three years ago that an assistant in an Indian language was too expensive, your arithmetic may be out of date. Do it again.

And if you run an older open-weight model on your own servers, check which kind it has. The Mumbai team measured Qwen 2.5 at 4.4 times for Hindi. Tokenizers built with Indian languages in mind did best, with those in two recent Sarvam models at 1.3.

**One thing we can't tell you.** Anthropic, Google and most others don't publish their current tokenizers in a form we could run, and neither the Mumbai team nor we measured them. Don't assume these ratios apply. Most providers report the token count with each reply, so send the same fifty messages in two languages and compare.

## The cheapest fix: leave the instructions in English

Look at what's inside a typical request to a customer service assistant. There's a long block of instructions that you wrote, a short message from the customer, and a reply. Only the last two need to be in the customer's language.

We worked through an example: 1,500 tokens of instructions, a 100-token message and a 150-token reply, all measured in English, with output priced at five times input, as many models do.

| Language | Everything translated | Instructions kept in English |
|---|---:|---:|
| Hindi | +59% | +21% |
| Marathi | +80% | +29% |
| Tamil | +83% | +30% |
| Telugu | +117% | +42% |
| Arabic | +30% | +11% |
| French | +40% | +14% |

One decision, made once, removes roughly two thirds of the surcharge.

Does the model answer as well when the instructions and the customer use different languages? The December paper has a partial answer, and it needs care. The authors changed only the language of the instructions and left the rest of the question alone. Scores fell with some pairings, partly because the model started replying in the language of the instructions. They didn't test Hindi. So add a plain line, such as "Always reply in the customer's language", and read fifty replies before you switch.

## Other things that go up with the count

**Waiting.** Replies are written one token at a time. A Hindi answer with 59% more pieces takes roughly that much longer to appear at the same speed.

**Memory.** A model that holds a million tokens holds a million *pieces*. By our count, that's about 630,000 tokens' worth of English content in Hindi and 460,000 in Telugu. [Long context has other problems](/research/million-token-context-windows), and this one comes first.

**Limits.** If you cap replies at 300 tokens, a Hindi reply gets cut off sooner than an English one. We suspect some complaints about a model "giving up" in Indian languages are nothing more than that. Raise the cap in line with the ratio.

## What this doesn't show

Token counts say nothing about quality. A cheap language can get bad answers and an expensive one good answers. Our messages are short and formal, and people type differently in a chat, often mixing English in. The Mumbai study looked at that as well: Hinglish came to 1.28 times English on GPT-4o's tokenizer, cheaper than formal Hindi.

And the surcharge is smaller than the gap between models. Token prices on [our leaderboard](/leaderboard) differ by a factor of more than a hundred. Choosing the right model in Hindi will save you more than choosing English with the wrong one.

Still, a cost you can see is a cost you can manage. When you next compare two quotes for an AI service, ask which language the estimate was made in. If the answer is English and your customers aren't, you have the ratio above.
