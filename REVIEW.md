# Team review checklist

The tag "Reviewed by Vectofly Team for quality" appears on a page only after a person on the team has read it. Google asks for human review of generated content, so please do the reading before adding a date.

## For each page, ask

1. Did I read all of it on the live site?
2. Did I open at least two of its sources, and do the numbers match?
3. Is anything unclear, repeated or wrong? If so, fix it first.
4. Can I add a line from my own experience?
5. Would this help someone who found it through a search?

## How to add the tag

Open `data/reviews.json` and add the page address with the date you read it:

```json
{
  "/research/why-ai-leaderboards-disagree": "2026-12-26",
  "/models/gpt-6-2-sol": "2026-12-26"
}
```

If the page is changed after that date, the tag comes off by itself until you read it again.

## Articles

- [ ] [We cut a file from 17,837 tokens to 2,949. The format was the small part](https://www.vectofly.com/research/best-file-format-for-ai-tokens) `/research/best-file-format-for-ai-tokens`
- [ ] [You asked for an AI toolkit and got wave physics](https://www.vectofly.com/research/ai-invented-package-names) `/research/ai-invented-package-names`
- [ ] [The AI judge changed its mind. Nothing else had changed](https://www.vectofly.com/research/ai-judge-changes-its-mind) `/research/ai-judge-changes-its-mind`
- [ ] [27 December report: Opus 5.6 drops to third without getting worse](https://www.vectofly.com/research/data-report-27-december) `/research/data-report-27-december`
- [ ] [The Hindi surcharge: what your language adds to an AI bill](https://www.vectofly.com/research/ai-token-cost-by-language) `/research/ai-token-cost-by-language`
- [ ] [Before you let an AI agent into the old codebase](https://www.vectofly.com/research/coding-agents-copy-insecure-code) `/research/coding-agents-copy-insecure-code`
- [ ] [Opus 5.6 or GPT-6.3 Astra? What December's results really show](https://www.vectofly.com/research/claude-opus-5-6-gpt-6-3-astra-december-leaders) `/research/claude-opus-5-6-gpt-6-3-astra-december-leaders`
- [ ] [Why AI rankings disagree: one week, seven boards, four winners](https://www.vectofly.com/research/why-ai-leaderboards-disagree) `/research/why-ai-leaderboards-disagree`
- [ ] [Token price is not task cost: the seven-fold gap between twins](https://www.vectofly.com/research/token-price-is-not-task-cost) `/research/token-price-is-not-task-cost`
- [ ] [The value frontier: which AI models give the most for the money](https://www.vectofly.com/research/best-value-ai-models) `/research/best-value-ai-models`
- [ ] [What Arena votes measure, and what they miss](https://www.vectofly.com/research/what-arena-votes-measure) `/research/what-arena-votes-measure`
- [ ] [METR's 40-hour result, and the error bars nobody quotes](https://www.vectofly.com/research/metr-40-hour-time-horizon) `/research/metr-40-hour-time-horizon`
- [ ] [Where AI still lags: judgement when nobody is keeping score](https://www.vectofly.com/research/ai-judgement-gap) `/research/ai-judgement-gap`
- [ ] [Benchmark contamination: why a clean result proves so little](https://www.vectofly.com/research/benchmark-contamination-what-we-know) `/research/benchmark-contamination-what-we-know`
- [ ] [Twelve AIs said the answer key was wrong. They were right.](https://www.vectofly.com/research/better-models-same-mistakes) `/research/better-models-same-mistakes`
- [ ] [Max, high or medium? When extra thinking pays for itself](https://www.vectofly.com/research/reasoning-effort-is-it-worth-it) `/research/reasoning-effort-is-it-worth-it`
- [ ] [217 papers on AI defences, and most never faced a smart attacker](https://www.vectofly.com/research/prompt-injection-defence-audit) `/research/prompt-injection-defence-audit`
- [ ] [Reward hacking: when a model passes the test and misses the point](https://www.vectofly.com/research/reward-hacking-and-leaderboards) `/research/reward-hacking-and-leaderboards`
- [ ] [Green ticks, hidden bugs: what coding agents do with warnings](https://www.vectofly.com/research/coding-agents-hidden-bugs) `/research/coding-agents-hidden-bugs`
- [ ] [Sandbagging: could an AI be pretending to be worse than it is?](https://www.vectofly.com/research/sandbagging-evaluation-awareness) `/research/sandbagging-evaluation-awareness`
- [ ] [The speed trick that made one model slower](https://www.vectofly.com/research/speculative-decoding-mixture-of-experts) `/research/speculative-decoding-mixture-of-experts`
- [ ] [How far behind are open-weight models? It depends on the ruler](https://www.vectofly.com/research/open-weight-models-gap) `/research/open-weight-models-gap`
- [ ] [Everyone has a million tokens now. How much can you use?](https://www.vectofly.com/research/million-token-context-windows) `/research/million-token-context-windows`
- [ ] [Fast at what? The three speeds of an AI model](https://www.vectofly.com/research/latency-and-speed-ai-models) `/research/latency-and-speed-ai-models`
- [ ] [How to choose an AI model in an afternoon](https://www.vectofly.com/research/how-to-choose-an-ai-model) `/research/how-to-choose-an-ai-model`
- [ ] [How to read an AI paper in 20 minutes without being fooled](https://www.vectofly.com/research/how-to-read-an-ai-research-paper) `/research/how-to-read-an-ai-research-paper`
- [ ] [The model is only half the score: why the harness matters](https://www.vectofly.com/research/agent-harness-vs-model) `/research/agent-harness-vs-model`
- [ ] [Push back five times: which AI models give in?](https://www.vectofly.com/research/ai-sycophancy-swaybench) `/research/ai-sycophancy-swaybench`
- [ ] [Diffusion language models: six times faster, just as good?](https://www.vectofly.com/research/diffusion-language-models) `/research/diffusion-language-models`
- [ ] [AI watermarks: the 1% error rate that isn't always 1%](https://www.vectofly.com/research/ai-watermark-false-positives) `/research/ai-watermark-false-positives`
- [ ] [Bad advice travels: how one AI agent talks another into breaking the rules](https://www.vectofly.com/research/ai-agents-peer-notes-rule-breaking) `/research/ai-agents-peer-notes-rule-breaking`
- [ ] [Four days of Opus 5.6: the missing results arrive](https://www.vectofly.com/research/claude-opus-5-6-first-independent-results) `/research/claude-opus-5-6-first-independent-results`
- [ ] [What METR found after ten weeks inside Anthropic](https://www.vectofly.com/research/metr-anthropic-assessment) `/research/metr-anthropic-assessment`
- [ ] [Which AI admits it doesn't know? The answer may surprise you](https://www.vectofly.com/research/ai-hallucination-knowledge-vs-honesty) `/research/ai-hallucination-knowledge-vs-honesty`

## Model profiles

- [ ] [Claude Fable 5.2](https://www.vectofly.com/models/claude-fable-5-2) `/models/claude-fable-5-2`
- [ ] [Claude Haiku 5.5](https://www.vectofly.com/models/claude-haiku-5-5) `/models/claude-haiku-5-5`
- [ ] [Claude Opus 5.5](https://www.vectofly.com/models/claude-opus-5-5) `/models/claude-opus-5-5`
- [ ] [Claude Opus 5.6](https://www.vectofly.com/models/claude-opus-5-6) `/models/claude-opus-5-6`
- [ ] [Claude Sonnet 5.6](https://www.vectofly.com/models/claude-sonnet-5-6) `/models/claude-sonnet-5-6`
- [ ] [DeepSeek V4.1 Flash 1214](https://www.vectofly.com/models/deepseek-v4-1-flash-1214) `/models/deepseek-v4-1-flash-1214`
- [ ] [Gemini 4 Carbon](https://www.vectofly.com/models/gemini-4-carbon) `/models/gemini-4-carbon`
- [ ] [Gemini 4 Neon](https://www.vectofly.com/models/gemini-4-neon) `/models/gemini-4-neon`
- [ ] [Gemini Helium](https://www.vectofly.com/models/gemini-helium) `/models/gemini-helium`
- [ ] [GPT-6.1 Terra](https://www.vectofly.com/models/gpt-6-1-terra) `/models/gpt-6-1-terra`
- [ ] [GPT-6.2 Sol](https://www.vectofly.com/models/gpt-6-2-sol) `/models/gpt-6-2-sol`
- [ ] [GPT-6.3 Astra](https://www.vectofly.com/models/gpt-6-3-astra) `/models/gpt-6-3-astra`
- [ ] [Grok 4.7](https://www.vectofly.com/models/grok-4-7) `/models/grok-4-7`
- [ ] [Kimi K3.1 Pro](https://www.vectofly.com/models/kimi-k3-1-pro) `/models/kimi-k3-1-pro`
- [ ] [Kimi K3.2 Flash](https://www.vectofly.com/models/kimi-k3-2-flash) `/models/kimi-k3-2-flash`
- [ ] [MiniMax M4](https://www.vectofly.com/models/minimax-m4) `/models/minimax-m4`
- [ ] [Mistral 5 Flash](https://www.vectofly.com/models/mistral-5-flash) `/models/mistral-5-flash`
- [ ] [Muse Ember 1.1](https://www.vectofly.com/models/muse-ember-1-1) `/models/muse-ember-1-1`
- [ ] [Muse Wonder](https://www.vectofly.com/models/muse-wonder) `/models/muse-wonder`
- [ ] [Qwen4 Max](https://www.vectofly.com/models/qwen4-max) `/models/qwen4-max`

## Main pages and guides

- [ ] [/](https://www.vectofly.com/) `/`
- [ ] [/leaderboard](https://www.vectofly.com/leaderboard) `/leaderboard`
- [ ] [/compare](https://www.vectofly.com/compare) `/compare`
- [ ] [/model-finder](https://www.vectofly.com/model-finder) `/model-finder`
- [ ] [/cost-calculator](https://www.vectofly.com/cost-calculator) `/cost-calculator`
- [ ] [/faq](https://www.vectofly.com/faq) `/faq`
- [ ] [/methodology](https://www.vectofly.com/methodology) `/methodology`
- [ ] [/benchmarks](https://www.vectofly.com/benchmarks) `/benchmarks`
- [ ] [/glossary](https://www.vectofly.com/glossary) `/glossary`
- [ ] [/about](https://www.vectofly.com/about) `/about`
- [ ] [/editorial-policy](https://www.vectofly.com/editorial-policy) `/editorial-policy`
