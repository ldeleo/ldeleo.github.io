---
title: "What is an AI-native company?"
book: "The AI-Native Company"
topic: "Definition"
slug: "ai-native/definition"
lang: "en"
description: "What is an AI-native company? What others mean by the phrase, the working definition this book uses and how it has changed, and seven questions that guide a conversation about how far along a company is."
author: "Lorenzo de Leo"
datePublished: "2026-11-13"
dateModified: "2026-12-02"
version: "v0.7"
keyPoints:
  - "People use \"AI-native\" for different things: a product, a market, a growth pattern, an operating model, a network, a start date. Each source answers a different question, and none of them is wrong."
  - "The side I care most about is how a company is built. The last time building got cheaper, it changed one layer of the company. This time I think it can reach all of it."
  - "My working definition: an AI-native company is built as one system of people and agents, with loops that close fast and explicit points where a person decides. It is a degree, not a badge."
  - "The definition has changed in public since July 2026. The latest change, on December 1, made a second brain one way to hold the shared context, not a requirement."
  - "You can't read it from a website. Seven questions about how a company is built can start the conversation. I don't score them, because without KPIs a score would be a guess."
changelog:
  - version: "v0.7"
    date: "2026-12-02"
    note: "Reorganized the chapter around one question; the definition itself did not change. The chapter now moves in four steps: what others mean by the phrase, the definition I use and why, how it has changed, and how to see it from the inside. The nine sources are summarized in three groups near the top, and their full entries moved to the end of the page. The four companies now come after the definition, and points that were repeated now appear once. I also made the sentence plainer, from \"whose construction assumes a system of\" to \"is built as one system of\", with the same meaning. Whether being AI-native is a lasting advantage will get its own argument in Investing."
  - version: "v0.6"
    date: "2026-12-02"
    note: "Line fixes. One caution remains beside the definition, and the Technology chapter is linked where it is named."
  - version: "v0.6"
    date: "2026-12-02"
    note: "I changed the working definition. Until December 1 it required shared memory, which I had come to treat as a second brain. After seeing a team run as a system of people and agents around one team agent, with no second brain, I decided a second brain is one way to hold the context, not a requirement. The sentence now names the system of people and agents, the loops and the points where a person decides. The diagram and the timeline were updated to match, and a few lines that still treated shared memory as a required piece were brought into line."
  - version: "v0.5"
    date: "2026-12-01"
    note: "The definition itself is unchanged, and I want to say plainly where I stand on it: shared memory has been part of it until now, and I am considering dropping or relaxing the shared-memory and second-brain piece, because I saw a team run as a system of people and agents around one team agent, with no second brain. Around it, I named the phrase in the opening, merged two overlapping introductions, reordered the map from the outside in, moved the comparison with the last time building got cheaper into its own section, replaced a diagram with a table, added Anthropic's November figure, and took the scores out of the questions."
  - version: "v0.4"
    date: "2026-12-01"
    note: "The definition used to say shared memory without saying what it could look like; now it says it can be a full second brain or the memory of one team agent, because I saw a team run as a system of people and agents without a second brain."
  - version: "v0.3"
    date: "2026-11-16"
    note: "Rewrote the prose for readability; no change to the definition, the map or the test."
  - version: "v0.2"
    date: "2026-11-14"
    note: "Reframed the source map as research, moved the spine to the book page, and described ENYA as one person working with agents."
  - version: "v0.1"
    date: "2026-11-13"
    note: "Draft. First version of the Definition topic: map of definitions, examples, working definition and the AI-native test. This is where it started: my July 2026 essay, \"What's an AI-native startup?\", whose wording this working definition replaces."
---

# What is an AI-native company?

The phrase "AI-native" is everywhere this year. It shows up in pitch decks, in memos from public-company CEOs, in a request for startups, and in a telecom standard that has been using a cousin of the term for years. From where I sit, "AI startup" in 2026 is starting to feel like "internet company" did in 2005: a label that fits almost every company and says less every month. "AI-native" was supposed to be the sharper version. It has come to mean several useful things at once.

A venture firm uses "AI-native" to name a market category, a research team to describe a growth pattern, a consultancy for an enterprise operating model, a telecom standard for a network, and a founder to say "we used AI from day one." Each of them is answering a different question, and none of them is wrong. This chapter asks the question underneath all of them: what does it actually mean for a company to be AI-native, and how can you tell?

The answer comes in four steps. First, what others mean by the phrase, with each source read for the job it was written to do. Second, the meaning I use and why I chose it: I end up at a definition about how a company is built, not about what it sells or when it started. Third, how that definition has changed since July 2026, because it has, and I would rather show the edits than hide them. Last, seven questions for seeing how far along a company actually is, which can only be answered from the inside.

Like the rest of this living book, the chapter is versioned. The changelog at the bottom of the page records what changed and when.

## What others mean by it

I read nine sources closely. Each was written for a purpose: a founder's guide helps founders judge what they sell, a spending report tracks where money goes, and a telecom white paper describes networks. Read that way, they fall into three groups, ordered from what an outsider can see to how a company works inside. The full quotes, and what I take from each source, are in [The sources in detail](#the-sources-in-detail) at the end of the chapter.

### What the company sells

CRV's founder guide asks one question: *"if you remove the AI, does the product cease to function?"* It adds a second one I have started asking myself: *"when the models get better, are you happy or sad?"* ([CRV, March 2026](https://www.crv.com/content/what-is-ai-native)) Y Combinator's Summer 2026 requests ask for *"AI-native companies that don't sell software—they sell the service"* ([Y Combinator](https://www.ycombinator.com/rfs)). Emergence Capital calls that category AI-native services and names its trap, *"Mirage PMF,"* growth that is *"powered by human labor rather than AI leverage"* ([Emergence, March 2026](https://www.emcap.com/thoughts/the-ai-native-services-playbook)).

All three look at the product and the business model. I take CRV's two questions and the idea of a company that sells the work itself. I also take Mirage PMF and use it beyond services: when revenue grows fast but the work behind it is still mostly people doing things by hand, that tells you something about how the company is built, whatever it sells.

### How the company performs

a16z's spending report splits vertical AI into products that supercharge human employees and products that act as *"AI employees"* ([a16z, October 2025](https://a16z.com/the-ai-application-spending-report-where-startup-dollars-really-go/)). Bessemer benchmarks AI startups by growth and margin, and then asks a question I want to leave standing: *"Today, the question isn't if your team uses AI, but how well you orchestrate it into a compounding, high-velocity system."* ([Bessemer, August 2025](https://www.bvp.com/atlas/the-state-of-ai-2025))

Both look at numbers an outsider can see. I take a16z's split, because a company that runs mostly on the second kind of tool has to be organized differently from one that runs on the first. I take Bessemer's question because two companies can report the same growth and the same margins and still be built very differently underneath.

### How the company is built

McKinsey, drawing on interviews with 15 AI-centric companies, observes that *"jobs are being redefined as collaborations between humans and agents"* ([McKinsey, June 2026](https://www.mckinsey.com/capabilities/business-building/our-insights/the-seven-operating-truths-of-ai-native-companies)). Anthropic's founder playbook says *"the lean 10-person unicorn has gone from scrappy underdog story to deliberate plan of action"* ([Anthropic](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup)). Ericsson, writing about telecom networks, is plain that *"simply using AI to replace existing or add new functionalities … does not make an implementation AI native,"* and it measures maturity in levels ([Ericsson](https://www.ericsson.com/en/reports-and-papers/white-papers/ai-native)). IBM defines AI-native as *"designed from the ground up with AI as a core component, not bolted on later as a mere feature,"* and leaves a path open for older companies that *"comprehensively re-orient their business model around data and AI models"* ([IBM, February 2026](https://www.ibm.com/think/topics/ai-native)).

These four look inside the company. From McKinsey I take the collaboration, a job done by a person and an agent working as one. From Anthropic I take the small team as a deliberate design rather than a stage to grow out of. From Ericsson I take two ideas that travel well outside telecom: using AI is not the same as being AI-native, and you get there by degrees. IBM's definition is the closest to mine, including the path for companies that were not born this way. One idea from Y Combinator belongs in this group too: the "queryable" company, a firm whose knowledge, decisions and history can be read and written as one system, so that what it learns flows straight back into what it does.

In short:

| Group | Sources | What I take |
| --- | --- | --- |
| What the company sells | CRV, Y Combinator, Emergence | Whether the AI is the product; selling the work itself; Mirage PMF |
| How the company performs | a16z, Bessemer | Tools that help a person versus tools that do the job; how well the work is orchestrated |
| How the company is built | McKinsey, Anthropic, Ericsson, IBM, and YC's "queryable" company | People and agents working as one; the small team by design; degrees, not a switch; designed in, not bolted on |

I use all three groups. The third is the one I want to take further, because it describes something the first two can't show on their own: whether the company itself is built differently.

## Words that sit next to it

Before getting to my definition, it helps to separate "AI-native" from the phrases that sit next to it. They often get used as if they meant the same thing. They don't, and the differences become clear once you put each one in a plain sentence.

**AI-enabled**, and its cousins AI-powered, AI-augmented and AI-enhanced, usually means a feature added to a product or a process that already existed and worked without AI. At some point, a model was added to it. It is the middle of the three kinds of company in [the book's introduction](/ai-native): people use AI as a tool, and the structure around them stays as it was. In the questions at the end of this chapter, that tends to show up as a function automated and an org chart left unchanged.

**AI-first** is a commitment. A company, often one that already exists, decides that AI will sit at the center of the product and of its decisions. Duolingo's CEO put it cleanly in April 2025: *"Making minor tweaks to systems designed for humans won't get us there. In many cases, we'll need to start from scratch."* ([The Verge](https://www.theverge.com/news/657594/duolingo-ai-first-replace-contract-workers)) That is a statement about where the company is heading. Whether it has arrived is a different question.

**Agentic** describes a capability. The system doesn't only answer; agents take actions. That capability matters, but it is not yet a description of the company. From what I see, an agent becomes part of how a company works when people and the agent work from the same context, and when there is a clear point where a person decides. An agent with neither is closer to a tool on the side.

**"AI from day one"** describes a start date. Many new companies call themselves AI-native because they used AI from their first day. That's true, and it matters: they don't have to undo anything. But on its own it says when they started, not how they're built. A company can use AI from day one and still be organized like any company of its kind, with the same org chart, knowledge in the founders' heads, and AI in a few tools on the side. So I don't read the phrase as a claim to argue with. I read it as the start of a better question: *what did you build differently because AI was there from the start?*

[[more:Building|Start AI-native or transform: who wins]]

| Phrase | What it points at | What it tells you | What it leaves open |
| --- | --- | --- | --- |
| AI-enabled | A feature or a function | AI was added to something that already worked without it | Whether the structure around it changed |
| AI-first | A direction | The company has decided AI will sit at the center | Whether it has arrived |
| Agentic | A capability | The system takes actions, not only answers | Whether people and agents work from the same context, and where a person decides |
| AI from day one | A start date | The company used AI from its first day | What it built differently because of that |
| AI-native | How the company is built | People and agents work as one system | How far along it is: a degree, not a badge |

The first four phrases each describe something real, but none of them says how the company is built. That is the gap the definition in this chapter tries to fill, and before I state it, I want to explain why I think it is the right gap to fill.

## Why I look at how a company is built

Defining AI-native by how a company is built is a bet: that the design of the company is where the difference gets made. Building has gotten cheaper before, and the last time is a useful way to test the bet.

Over roughly the past fifteen years, opening an online store went from a custom software project to something one person could set up in a weekend, thanks to hosted commerce platforms, online payments and off-the-shelf logistics. As I read that history, once the making got cheap, the advantage moved elsewhere: to taste, to distribution, and to everything that has to happen around the tool. A cheap store did not make anyone a good merchant.

The difference this time is how much of the company the change can reach. The last wave made one layer cheaper. You could open a store without a team of engineers, but you still hired people to choose the products, talk to customers and ship the orders. This wave can reach those jobs too, so building, selling, support and the loop that connects them can all change at the same time. Last time, cheaper building changed the store. This time it can reach the whole company around it.

| | Last time: the online store | This time: AI |
| --- | --- | --- |
| What got cheaper | One layer: building the store | Building, selling, support and the loop that connects them |
| What still needed people | Choosing products, talking to customers, shipping orders | Some of each of these can now be shared with agents |
| Where the advantage went | To taste, distribution and everything around the tool | I expect it to go to how the company is built |

If this wave made only one layer cheaper, the tools would be the interesting question. I think it reaches further, so the design of the company becomes the interesting question.

There is also a practical reason to look there. How a company is built is the part that is hardest to see from outside. A product can be demoed and growth can be charted, but where a company's knowledge lives and who decides what are things you only find out by asking. That is why this chapter ends with questions for a conversation rather than a checklist you could run on a website.

## My working definition

Here is the definition I use, as of December 2026:

> **An AI-native company is built as one system of people and agents, with loops that close fast and explicit points where human judgment decides.**

Each part of that sentence is doing a job. *One system of people and agents* means the agents are not tools on the side of the work: people and agents share it, each with a role of their own, and both work from the same context. *Loops that close fast* means that what the company learns, from a customer, a mistake or a result, flows back into what it does next, in days rather than quarters. *Explicit points where human judgment decides* means the company knows in advance where a person makes the call, and who answers for the result.

The sentence doesn't say what the shared context has to look like, and that is on purpose. It can be a second brain, a memory of files that every person and every agent reads and writes, which is how I work. It can also be the working memory of one agent that a team talks to. The [Technology] chapter compares the two.

[[diagram:system|The core is people and agents working as one system. The context they work from can be a second brain, or one agent a team talks to.]]

One caution comes with this definition: <mark class="book-mark">it isn't a yes-or-no label.</mark> Companies sit at different points along the way, and the direction a company is moving in matters as much as where it stands today.

[The introduction](/ai-native#spine) to this book pairs the definition with a claim about competition, that the advantage goes to whoever builds this kind of system first. Whether that advantage lasts is a separate question from what the word means, and I take it up later in the book.

[[more:Investing|The moat is not "I use AI"]]

## How the definition got here

This isn't the definition I started with. Before showing how it changed, I want to say why this page shows its changes at all.

### A lesson from cloud-native

"Cloud-native" went through this same argument about a decade ago. For a while it meant whatever a vendor needed it to mean. It settled because a community wrote a definition down and kept maintaining it. The Cloud Native Computing Foundation's version is now at v1.1, approved in February 2024, and it describes practices, not products: *"loosely coupled systems that interoperate in a manner that is secure, resilient, manageable, sustainable, and observable."* ([CNCF](https://github.com/cncf/toc/blob/main/DEFINITION.md))

That is what this page is trying to do, on a much smaller scale. The cloud-native definition took years and a whole foundation to settle, and this one is a single person keeping a page. But the habit is the same: write down what you mean, give it a version and a date, and when you change your mind, show the edit instead of hiding it.

### From July to December

In July 2026 I wrote: *"An AI-native startup is a company whose operating model, infrastructure, and learning loops are built around AI from the beginning."* ([Substack, July 3, 2026](https://lorenzodeleo.substack.com/p/whats-an-ai-native-startup))

I still agree with most of it. Five months of conversations, and of writing the questions at the end of this chapter, changed four things:

- **"From the beginning" became less important.** I had put the start date into the definition. Then I kept meeting counterexamples, including one in my own July piece, which opened with Anthropic: a company that wasn't founded this way and is getting there gradually. And once nearly every new company can say it used AI from day one, a definition that everyone passes stops separating anything. Now I look at how the company is built, whenever it started.
- **"Built around AI" became "people and agents."** Putting AI at the center made it sound like the goal was to remove people. The same July piece ended somewhere else: the real skill is to *"design a system of people and AI where judgment lands at the right points,"* and to know *"exactly what not to automate."* That conclusion belonged in the definition, not at the end of the essay.
- **"Infrastructure" became "shared memory," and then "shared context."** Infrastructure is something anyone can buy. When I tried to write questions that actually separate companies, the ones that worked were about where the company's memory lives and who can read and write it. So by November the definition required shared memory, which I had come to treat as a second brain. In December I loosened that, as the next paragraph explains. The context still matters more than the engine, but it no longer has to take one form.
- **"Startup" became "company."** An incumbent can rebuild itself this way, and a startup can fail to. The questions need to work for both.

**The latest change.** On November 30 I saw a small team run as a system of people and agents around one team agent, with no second brain. Until then I had left the shared-memory wording up while I was still unsure, rather than rewrite it quietly. On December 1 I decided that <mark class="book-mark">a second brain is one way to hold the context, the way I use, not a requirement.</mark> The full story, and how the two setups compare, is in [Technology]. In this version I also made the sentence plainer, changing "whose construction assumes a system of" to "is built as one system of." The meaning is the same.

[[diagram:timeline]]

This is a working definition. It is dated on purpose, and I expect it to change again.

[[cta:hear]]

## Four companies at different points

A definition is easier to hold when you can see companies against it. Here are four, at different points on the way, and each one shows a different part of the definition. They are not grades, and each is dated, because a company's position can change quickly.

- **Anthropic (2026): the loop, and a company that changed how it is built.** Anthropic has said that as of May 2026 more than 80% of the code it merges was authored by Claude, up from low single digits before Claude Code launched in research preview in February 2025 ([Anthropic](https://www.anthropic.com/institute/recursive-self-improvement); [VentureBeat](https://venturebeat.com/technology/anthropic-says-80-of-its-new-production-code-is-now-authored-by-claude-how-your-enterprise-can-keep-up)). Six months later, announcing Claude Fable 5.2 on November 9, 2026, it wrote: *"Over 90% of the changes merged into Anthropic's core codebase are now written by Claude (with human guidance)."* ([Anthropic, November 9, 2026](https://www.anthropic.com/claude-fable-and-mythos-5-2)) The two figures are not measured in exactly the same way, so I read them as a direction and not as a precise trend line. Both are self-reported, and both cover code, not the whole company. Anthropic wasn't founded that way. The AI worked its way into how the company produces what it sells.
- **Crosby (2025): shared context and judgment points, in a business that doesn't sell software.** Crosby is a law firm. It sells contract review, not an AI tool. Its own description is *"a hybrid AI law firm"* that combines *"the speed and intelligence of AI with the safety of lawyers-in-the-loop"* ([Crosby, June 2025](https://crosby.ai/blog/introducing-crosby-the-worlds-first-hybrid-law-firm)). Agents take the first pass, flag common issues and prepare redlines, while its attorneys focus on strategic decisions. It builds a knowledge base for each customer that becomes more bespoke over time ([Sequoia](https://sequoiacap.com/article/partnering-with-crosby-a-law-firm-at-the-speed-of-ai); [TechCrunch](https://techcrunch.com/2025/06/17/sequoia-backed-crosby-launches-a-new-kind-of-ai-powered-law-firm/)). A shared context, a fast loop and an explicit point where a human decides: it looks like the same kind of system, in a profession that runs on judgment.
- **Shopify (2025): an incumbent asking the right question as policy.** Before asking for more headcount, teams *"must demonstrate why they cannot get what they want done using AI"* ([The Verge](https://www.theverge.com/news/644943/shopify-ceo-memo-ai-hires-job)). A company doesn't have to be new to ask the question that matters.
- **Klarna (2024–2025): automation is not the same as design.** Its AI assistant took over about two-thirds of support chats. A year later, the CEO said cost had been *"a too predominant evaluation factor"* and quality suffered, and Klarna brought humans back for more of the work ([CNBC](https://www.cnbc.com/2025/05/14/klarna-ceo-says-ai-helped-company-shrink-workforce-by-40percent.html)). A spokesperson later said the remark referred to outsourced human agents ([Silicon Republic](https://www.siliconrepublic.com/machines/klarna-ai-hiring-humans-forrester)). Getting the human part right is part of the system, not a retreat from it.

Put the four side by side and one thing stands out to me. In none of these cases did where the company started, what it sells or how much AI it uses settle how AI-native it was. What looked more telling was how the work was built: where its memory lived, how fast the loop closed and who decided. Those are the things the questions below ask about.

## Seven questions only the inside of a company can answer

An angel investor who sees pitch decks in both New York and Bogotá told me something that frames this section. In New York, she said, it's visible in the pitch whether a company is AI-native. In Latin America, most pitches still say "we have this business model, and we use AI for this part of the process," which leaves the obvious question unanswered: what does that change? The difference she sees is real and worth noticing. But a pitch, however clear, can only show what a company means to be. The questions below are about what it has actually built.

That is the practical problem. You can't see how a company is built from its website or its product, and companies rarely publish their internal setup. Most startups I meet are not AI-native yet, and even the ones that describe themselves that way are usually only part of the way there. So the questions have to be asked in conversation, and they have to ask for evidence. <mark class="book-mark">The useful answer is not the company's policy but the last time something actually happened.</mark>

Until August, I wasn't asking these questions explicitly when I talked with founders. For someone whose whole thesis is about AI-native companies, that was a gap, and writing them down is how I'm closing it. They are guidelines I am testing, a starting point for a conversation and not a finished instrument, and I expect to change them.

Before the seven questions, there is a warm-up. I call it question zero: tell me what you sell, in one line, without using the word AI. It comes first because it clears the ground. In a pitch, how a company is built and what it sells often blur together. If the description only works with "AI" in it, AI may be the story the company tells rather than the way it is built. Once the founder has said plainly what the company sells, the seven questions can look at how it is built without the label getting in the way.

Then:

1. **What did you decide not to hire for, and what carries that work now?** An AI-native team can name a function a company like theirs would normally staff, the system that runs it, and the person who stands behind its output.
2. **Where does the company's memory live, and who can read and write it, people and agents alike?** The tool downloads. The context doesn't. If the knowledge sits in the founders' heads and in a separate island for each tool, the agents start from zero every day.
3. **Tell me about the last time a customer signal changed what you ship or how you sell. How long did it take?** This is the loop I pay the most attention to. A company that does this in days, with the system carrying the signal, is different from one that waits for the quarterly review.
4. **Which decisions have a model in the loop, which never do, and who signs for the result?** In my experience, the founders who get this right aren't the ones who automate the most. They're the ones who know exactly what not to automate, and who answers when the system is confidently wrong.
5. **What does a new person's first month look like?** In an AI-native company you're onboarded into the system, not into someone's memory.
6. **What breaks first if volume goes 10x tomorrow?** I want a specific bottleneck, usually a point of judgment or trust. "We'd hire in every function" tells me the structure hasn't changed.
7. **If your models switched off for a month, what would stop? And if you changed provider next week, what would you lose?** If only a feature stops, AI sits on top of the company. If changing provider would cost everything, the intelligence is borrowed.

**Why there is no score.** An earlier version of this page scored each question and added the points into a percentage. I took that out. I don't use a score myself: when I talk with founders, I read the answers together, as a conversation. A score would also look more precise than it is. Nobody has applied these questions to enough companies to know what a one or a two means, so the number would be a subjective call presented as a measurement, closer to a horoscope than to a data-driven test. A scored version would need KPIs underneath it, and from what I see, very few companies measure a loop like the one in question three. That measurement problem is what I take up in the [Organization] chapter, in the section "I haven't found the KPI." If it gets solved, a scored version may become possible.

[[cta:questions]]

Two limits are worth stating. The questions don't tell you whether a company is a good business: a company can be early on this path and a great business, or far along it and a poor one, for reasons that have nothing to do with how it is built. And a company's age doesn't decide where it stands. Shopify, founded long before this wave, wrote question one into policy. Klarna found its answer to question four the hard way, when it had to bring people back into its support work. Many companies that call themselves AI-native only because they used AI from day one look to me closer to AI-enabled, and that isn't a criticism.

**My own setup, as of November 2026.** I hold ENYA, the fund I am building, to the same questions, because it is the one setup I can see from the inside; it is one example, not the best way and not the only one. Against the questions, the memory and the points where I decide are where I want them, but the learning loop runs in days to weeks, which is still slower than I'd like. How it is put together is in [Technology]. The part worth copying is the method: a shared context, clear points where a person decides, and loops that close. The implementation, built for one person and a fund, won't map onto a clinic or a logistics company.

[[cta:cases]]

## What's next

Four things I expect to change on this page.

First, the judgment question. As agents take on more of the work, I expect question four, *who signs for the result*, to become the one I lean on most.

[[more:Judgment|Trust before autonomy]]

Second, how the two setups hold up in practice: a second brain, and a single team agent, which I discuss in [Technology]. I will come back here if that comparison changes how I write the definition.

Third, the word itself. IBM predicts the term's usefulness will fade as AI becomes ubiquitous, and I think that's right. "Internet company" stopped meaning much once nearly every company was one. When that happens to "AI-native," the question underneath won't go away. It will just stop needing a label.

Fourth, the cases. Right now this page leans on examples from the US. The Latin American ones I'm looking for will probably look different. I expect them to be built with less capital, closer to the customer and with less room for fake progress.

[[more:Investing|The view from Latin America]]

The label will fade. What will be left is the design question: how do people and agents work as one system, and who builds that system first?

## The sources in detail

These are the nine sources from the start of the chapter, in their own words, with what each one emphasizes and what I take from it. They follow the same three groups: what the company sells, how it performs and how it is built.

### The product test (CRV)

CRV's founder guide asks one question: *"if you remove the AI, does the product cease to function?"* It adds a second question I have started asking myself: *"when the models get better, are you happy or sad?"* ([CRV, March 2026](https://www.crv.com/content/what-is-ai-native))

What CRV emphasizes is the product: whether the AI is the thing itself or a feature attached to it, and whether better models make the product stronger. I take both questions. A founder's guide is meant to help people judge what a company sells, and these two questions do that well. There is another side to the same subject, though: how the company itself is built, meaning who does the work, where its knowledge lives and who decides. That side is what the [seven questions](#seven-questions-only-the-inside-of-a-company-can-answer) are for. Questions about roles, such as which work people do and which agents do, follow from how the company is built, and I return to them in [Organization] and [Judgment].

### The market category (Y Combinator)

Y Combinator opened its Summer 2026 Requests for Startups with *"AI has stopped being a feature and started being the foundation."* One request asks for *"AI-native companies that don't sell software—they sell the service. Instead of giving you a tool, they just do the work."* Another, "The AI Operating System for Companies," starts from this observation: *"The best AI-native companies we're seeing have figured out something most haven't: they've made their entire company queryable."* It describes the result as turning *"a company from an open loop into a closed loop."* ([Y Combinator, Requests for Startups, Summer 2026](https://www.ycombinator.com/rfs))

What Y Combinator emphasizes is where founders might build next, which is exactly what a request for startups is for. I take two ideas from it. The first is a company that sells the work itself rather than a tool for doing it. The second is the "queryable" company: a firm whose knowledge, decisions and history can be read and written as one system, so that what it learns flows straight back into what it does. That is what YC means by turning an open loop into a closed one, and it is an idea I build on throughout this book.

### The business model (Emergence Capital)

Emergence names a category, AI-native services: companies that sell the outcome rather than the tool. It also names a trap, *"Mirage PMF: The illusion of product-market fit created by revenue growth that's powered by human labor rather than AI leverage."* ([Emergence, March 2026](https://www.emcap.com/thoughts/the-ai-native-services-playbook))

What it emphasizes is one business model, services, and a failure mode inside it. I take Mirage PMF, and I use it beyond services. When a company's revenue is growing fast but the work behind it is still mostly people doing things by hand, that tells you something about how the company is built, whatever it sells.

### The buying pattern (a16z)

a16z's spending report observes that *"while big companies are getting incremental benefits to existing team structures, at startups we're seeing truly AI-native companies emerge."* It splits vertical AI into products that supercharge human employees and ones that act as *"AI employees."* ([a16z, October 2025](https://a16z.com/the-ai-application-spending-report-where-startup-dollars-really-go/))

What it emphasizes is the market: what companies are actually paying for, and where that spend shows up. I take the split. Tools that make a person faster, and tools that do a job a person used to do, are different purchases, and a spending report is exactly the place to see that.

### The growth profile (Bessemer)

Bessemer's State of AI benchmarks two kinds of AI startups, "Supernovas" and "Shooting Stars," by growth and margin. On how the best teams work, it asks: *"Today, the question isn't if your team uses AI, but how well you orchestrate it into a compounding, high-velocity system."* ([Bessemer, August 2025](https://www.bvp.com/atlas/the-state-of-ai-2025))

What Bessemer emphasizes is the shape of growth: how fast a company grows and at what margin. Then, in that one sentence, it turns to how the work itself is organized. That is the part I take, and Bessemer's question is a good way to start finding out how a company is built underneath its numbers.

### The enterprise operating model (McKinsey)

McKinsey's "seven operating truths" come from interviews with 15 AI-centric companies and describe *"what it takes to successfully place AI at the center of the organization."* It observes that *"jobs are being redefined as collaborations between humans and agents."* ([McKinsey, June 2026](https://www.mckinsey.com/capabilities/business-building/our-insights/the-seven-operating-truths-of-ai-native-companies))

What it emphasizes is the operating model of a company that is already large and in the middle of changing itself. I take the collaboration: a job done by a person and an agent working as one is the picture I recognize. McKinsey drew it from inside large companies. I build on it from the other end, with small teams and early-stage companies that can work this way from the start.

### The builder's playbook (Anthropic)

Anthropic's founder playbook walks through each stage of a startup *"when AI is core to your technical and organizational development,"* and notes that *"the lean 10-person unicorn has gone from scrappy underdog story to deliberate plan of action."* ([Anthropic](https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup))

What it emphasizes is the sequence: how you actually build, once AI is core to the company and not only to the product. I take the sequence, and I take the small team as a deliberate design rather than a stage a company is expected to grow out of. Anthropic's playbook explains how to get there step by step. The definition in this chapter is my attempt to describe what "there" looks like.

### The network standard (Ericsson)

Outside startups, telecom has used "AI native" for years: *"the concept of having intrinsic trustworthy AI capabilities, where AI is a natural part of the functionality, in terms of design, deployment, operation, and maintenance."* Ericsson is plain that *"simply using AI to replace existing or add new functionalities … does not make an implementation AI native,"* and it measures maturity in levels. ([Ericsson](https://www.ericsson.com/en/reports-and-papers/white-papers/ai-native))

What Ericsson emphasizes is a network, not a startup, but two of its ideas travel well outside telecom. The first is that using AI is not the same thing as being AI-native. The second is that you get there by degrees rather than by flipping a switch. Both ideas shape the definition and the questions in this chapter.

### The system definition (IBM)

IBM defines AI-native as something *"designed from the ground up with AI as a core component, not bolted on later as a mere feature."* It notes that legacy enterprises can qualify if they *"comprehensively re-orient their business model around data and AI models,"* and it predicts that *"the term's usefulness [will] fade over time as AI's ubiquity advances."* ([IBM, February 2026](https://www.ibm.com/think/topics/ai-native))

What IBM emphasizes is the system. AI is part of the design from the start rather than a layer added at the end, and there is a path for companies that were not born this way. I take both points, and of all the sources here, IBM's definition is the closest to the one I use. I also take its prediction about the word, which I come back to in [What's next](#whats-next).

---

## Sources

**Definitions**
- CRV, "What Is AI-Native? The Founder's Guide (2026)," March 31, 2026. https://www.crv.com/content/what-is-ai-native
- IBM, "What is AI native?", February 3, 2026. https://www.ibm.com/think/topics/ai-native
- Y Combinator, Requests for Startups, Summer 2026 batch: Diana Hu, "The AI Operating System for Companies"; Gustaf Alströmer, "AI-Native Service Companies." https://www.ycombinator.com/rfs
- a16z, "The AI Application Spending Report: Where Startup Dollars Really Go," October 2, 2025. https://a16z.com/the-ai-application-spending-report-where-startup-dollars-really-go/
- Emergence Capital, "The AI-Native Services Playbook," March 30, 2026. https://www.emcap.com/thoughts/the-ai-native-services-playbook
- Bessemer Venture Partners, "The State of AI 2025," August 13, 2025. https://www.bvp.com/atlas/the-state-of-ai-2025
- McKinsey, "The seven operating truths of AI-native companies," June 11, 2026. https://www.mckinsey.com/capabilities/business-building/our-insights/the-seven-operating-truths-of-ai-native-companies
- Anthropic, "The Founder's Playbook: Building an AI-Native Startup." https://claude.com/resources/guides/the-founders-playbook-building-an-ai-native-startup
- Ericsson, "Defining AI native: A key enabler for advanced intelligent telecom networks." https://www.ericsson.com/en/reports-and-papers/white-papers/ai-native
- Cloud Native Computing Foundation, Cloud Native Definition v1.1. https://github.com/cncf/toc/blob/main/DEFINITION.md

**Examples**
- Duolingo CEO memo, April 2025, via The Verge. https://www.theverge.com/news/657594/duolingo-ai-first-replace-contract-workers
- Anthropic, "When AI builds itself" (figure as of May 2026: more than 80% of merged code authored by Claude). https://www.anthropic.com/institute/recursive-self-improvement
- Anthropic, "Introducing Claude Fable 5.2 and Claude Mythos 5.2," November 9, 2026 (over 90% of merged changes written by Claude, with human guidance). https://www.anthropic.com/claude-fable-and-mythos-5-2
- Anthropic code share, via VentureBeat, June 2026. https://venturebeat.com/technology/anthropic-says-80-of-its-new-production-code-is-now-authored-by-claude-how-your-enterprise-can-keep-up
- Crosby, "Introducing Crosby, the world's first hybrid law firm," June 17, 2025. https://crosby.ai/blog/introducing-crosby-the-worlds-first-hybrid-law-firm
- Sequoia, "Partnering with Crosby: A Law Firm at the Speed of AI," June 17, 2025. https://sequoiacap.com/article/partnering-with-crosby-a-law-firm-at-the-speed-of-ai
- TechCrunch, "Sequoia-backed Crosby launches a new kind of AI-powered law firm," June 17, 2025. https://techcrunch.com/2025/06/17/sequoia-backed-crosby-launches-a-new-kind-of-ai-powered-law-firm/
- Shopify CEO memo, April 2025, via The Verge. https://www.theverge.com/news/644943/shopify-ceo-memo-ai-hires-job
- Klarna, via CNBC, May 2025. https://www.cnbc.com/2025/05/14/klarna-ceo-says-ai-helped-company-shrink-workforce-by-40percent.html
- Klarna spokesperson clarification, via Silicon Republic. https://www.siliconrepublic.com/machines/klarna-ai-hiring-humans-forrester

**Where this started**
- Lorenzo de Leo, "What's an AI-native startup?", July 3, 2026. https://lorenzodeleo.substack.com/p/whats-an-ai-native-startup