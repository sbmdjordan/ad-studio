# Ad Studio: market research to Meta ads

Most ads start with a guess about who the buyer is and what they care about. This tool replaces the guess with research: you describe what you sell, it finds what real customers say online, and it turns that into ready-to-run image ads for Facebook and Instagram.

It's for anyone who wants to test ad messages without spending days on research and design first.

## What it does

1. **You describe the product** in a sentence or two.
2. **It finds where buyers talk**: forums, review sites, communities. You keep the ones you trust.
3. **It researches them** and groups buyers into segments, each with their problems, wanted outcomes, objections and direct quotes.
4. **You pick a segment.** It drafts an offer for it, which you can sharpen.
5. **It writes one headline per selling angle** the research supports. You edit, remove or add.
6. **It makes one square image ad per headline**, each in a different design. Facebook tends to treat look-alike ads as one, which would spoil a headline test.

You can also upload a screenshot of a winning ad and it builds a reusable design from the layout.

## How it's built

- React web app; a Node server holds the API keys so they never reach the browser.
- Perplexity for web research, Claude for the writing. Each stage can switch to OpenAI, OpenRouter or another compatible model.
- Ads are drawn in the browser from 27 templates, no AI involved.

## How to run it

Needs Node 20+ and at least one API key.

```bash
npm install
cp .env.example .env   # add your key(s)
npm run dev            # open http://localhost:5173
```
