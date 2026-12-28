---
title: We cut a file from 17,837 tokens to 2,949. The format was the small part
seo: JSON, CSV or YAML for AI? Token Costs Measured
description: One table, eight file formats, counted in tokens. JSON costs over twice as much as CSV, but deleting unused columns saved far more.
date: 2026-12-28
order: 1
topic: cost-and-speed
alt: A tall stack of blocks shrinking in three steps, with the first step the largest
source: Notation Matters | https://arxiv.org/abs/2605.29676 | Read: setup, main results and limitations of version 2
source: Structured Context Engineering for File-Native Agentic Systems | https://arxiv.org/abs/2602.05447 | Read: abstract and headline accuracy figures, through search listings
source: RFC 4180 | https://www.rfc-editor.org/rfc/rfc4180 | The usual rules for quoting commas and line breaks, which our CSV files follow
source: Python Package Index | https://pypi.org | Public facts about 100 popular packages, downloaded 28 December 2026
source: gpt-tokenizer | https://www.npmjs.com/package/gpt-tokenizer | Open-source copy of OpenAI's tokenizers
source: Vectofly: our own result for this article | /our-studies#best-file-format-for-ai-tokens | Method and result; measured on 28 December 2026
faq: Is CSV cheaper than JSON for AI models? | For flat tables, yes. In our test, indented JSON needed 2.2 times as many tokens as CSV, and JSON on one line needed 1.5 times as many. With long text in each row the difference nearly disappears.
faq: Does the file format change how accurate the AI is? | Usually not by much among common formats. One study of 9,649 runs found no significant overall difference between YAML, Markdown, JSON and a compact format. Unfamiliar compact formats have caused large drops for some models.
---
Suppose you want an AI model to look at a table: orders, customers, stock. You export it from some system, paste it in and ask your question. You're billed for every token in that file, every time you ask.

We took a real table and tried to make it cheaper, one step at a time. The table lists 100 popular Python packages, with facts anyone can look up: name, version, licence, release date, size and so on. We counted tokens with the tokenizer used by GPT-4o.

## Where we started: 17,837 tokens

The file was JSON, indented so that a person can read it, with eight fields for each package. That's how many systems hand you data.

## Step one: delete what you won't use. Now 6,541

Two of the eight fields were a download link and a hash, which is a long string of random-looking characters used to check a file. No question we'd ask about packages needs either.

Removing those two columns took away **63% of the file**. A quarter of the fields held nearly two thirds of the cost.

This is easy to explain once you know how tokens work. A tokenizer has short codes for common words, and a hash isn't made of words. It gets chopped into crumbs, and you pay for each crumb. Links, ID numbers, encoded images and long timestamps behave the same way.

Nobody plans to send that material. It comes along because the export button includes it.

## Step two: take out the indentation. Now 4,437

Indented JSON puts each field on its own line with spaces in front. The model doesn't need them. Writing the same JSON on one line cut another 32%.

It's the safest saving here. Nothing about the data changes, and in most programming languages it's one setting.

## Step three: stop repeating the headings. Now 2,949

In JSON, each of the 100 rows says "requires_python" again. In a CSV file it's said once, at the top. That brought a further 34%.

So the whole journey was a cut of 83%, and **the first step, which had nothing to do with format, saved more than all the rest together.**

## All eight formats, side by side

Here is the trimmed table in every format we tried.

{{bars Tokens for the same 100 rows and six short fields | tokens | CSV=2949, Tab-separated=2945, Markdown table=3354, JSON on one line=4437, YAML=5321, HTML table=5978, JSON indented=6541, XML=7937}}

Two of these surprised us. YAML has a reputation for being light, and it's lighter than indented JSON. But it still repeats every heading, and JSON on one line beats it. And a Markdown table, which most people find the easiest to read, costs only 14% more than CSV.

We also tried a trick that gets passed around: shortening the headings, so "requires_python" becomes "p". It saved less than 5%, and left a file nobody could understand. Common words are cheap already.

## Then the advantage vanished

We ran the test again on a different kind of table, where each row had a name, a version and a description of up to 600 characters.

| Format | Short fields | With a long description |
|---|---:|---:|
| CSV | 1.00 | 1.00 |
| Markdown table | 1.14 | 1.03 |
| JSON on one line | 1.50 | 1.04 |
| YAML | 1.80 | 1.06 |
| JSON indented | 2.22 | 1.11 |
| XML | 2.69 | 1.19 |

*Tokens compared with CSV.*

The format is packaging. When the contents are small, you're mostly paying for the box. When the contents are a paragraph, the box hardly matters. If your data is customer reviews or support emails, choose whichever format is easiest for you and work on trimming the text.

## Does the model understand it as well?

A cheap file isn't a saving if the answers get worse. We only counted tokens, so for this we need other people's work.

**For common formats, the news is mostly good.** Damon McMillan ran 9,649 trials across 11 models, asking them to work with descriptions of databases. YAML came out at 75.4% accuracy, Markdown at 74.9% and JSON at 72.3%. Taken together the differences weren't statistically significant. The gap between strong and weak models was 21 points, so the choice of model mattered much more. CSV wasn't in that test.

**For unusual formats, be careful.** Several compact notations have been invented to save tokens. Lorenz Kutschka and Bernhard Geiger at the Know Center in Graz tested two of them, called TOON and TRON, on models calling tools. TOON cut total tokens by between 2% and 18%, depending on the model. But accuracy dropped by 1 to 9 points on average, and in the worst case one model went from 89% to 53%. When models also had to *write* in the new notation, some made mistakes, tried again, and ended up using **more** tokens than plain JSON. The authors say TOON isn't safe as a default for long jobs with tools.

Their tests used open models of under about 100 billion parameters, so a leading model might cope better. Even so, the lesson makes sense. A model has seen an enormous number of CSV and JSON files. It has seen very few in a format invented recently.

## When CSV is the wrong choice

- **Rows with things inside things.** An order with twelve items doesn't fit in one row without squashing. Our test with a list in each row had CSV cheapest again, but only because we joined the list with semicolons. If the structure matters to the question, keep JSON.
- **Many columns.** In a wide CSV the heading for column 23 is a long way above the value. We haven't measured when this starts to cause errors. Above about ten columns, we'd check some answers by hand.
- **Commas and line breaks in the data.** These need quotation marks around them. Use a proper export and not a hand-made one.
- **When the model writes the answer for another program.** Ask for JSON. Programs check it easily, and many providers can guarantee that it's valid.

## Is any of this worth your time?

It depends on how often you send the file. At $2 per million input tokens, our original file cost about 3.6 cents each time and the final one 0.6 cents. For one question, forget about it. For a job that runs 10,000 times a day, that's $357 a day against $59.

There's a second gain that isn't on the bill. A smaller file leaves out things that could distract the model, and it leaves more room in the context window. [Long inputs have their own problems](/research/million-token-context-windows).

## The order to do it in

1. Open the export and ask of each column: would I need this to answer the question myself? Delete the rest, starting with links, hashes and IDs.
2. Filter the rows as well. If you're asking about December, send December.
3. If it's a flat table of short values, send CSV or a Markdown table.
4. Otherwise send JSON on one line.
5. Ask ten questions you know the answers to, with the old file and the new one, before you switch.

**The small print.** This was one table of real data and two variations on it. The tokenizers are OpenAI's, from GPT-4 and GPT-4o, and both gave nearly the same ratios. Other companies' tokenizers will differ in detail. We'd expect the order to hold, because repeated headings cost something everywhere, but we couldn't test that.
