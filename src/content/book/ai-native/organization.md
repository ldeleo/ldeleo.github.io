---
title: "Organization"
book: "The AI-Native Company"
topic: "Organization"
slug: "ai-native/organization"
lang: "en"
description: "How a company is structured when people and agents work at the same level, starting with the question of how to measure what that work is worth. The first section of the Organization chapter."
author: "Lorenzo de Leo"
datePublished: "2026-11-16"
dateModified: "2026-12-02"
version: "v0.4"
keyPoints:
  - "Most org charts I see were drawn for people, with AI added inside each box. I would design for people and agents together, at the same level, with a person who answers for each result, and build agents around a goal or a task rather than a job title."
  - "If AI does more and more of the work inside a company, the obvious next question is how to measure what that work is worth, especially per person. I don't have a good answer yet, and from what I can find, nobody has a settled one."
  - "Each obvious measure captures something real but fails in a way you can see: tokens spent, adoption, output volume, cost per task, quality, rate of improvement and revenue per employee."
  - "The part that resists measurement is the human part. Once agents do more of the execution, a person's value moves toward deciding what should exist and catching what the agents miss, and good judgment mostly shows up as mistakes that never happened."
  - "I propose a rough first measure. It works at the level of a workflow rather than a person, and it sits next to two simple records of human judgment. It has real flaws, which I list."
  - "Even a sensible formula may be too inaccurate or too expensive to apply, so I don't think there is one universal measure. The practical place to start is the functions where work is already measured, and I'd like readers to argue with all of it."
changelog:
  - version: "v0.4"
    date: "2026-12-02"
    note: "Updated the opening to quote the December 2 definition."
  - version: "v0.4"
    date: "2026-12-02"
    note: "Added an introduction on what changes in the structure when people and agents work at the same level: designing for both, not adding an agent to each box of the old org chart. Linked Judgment for the shift from execution to criteria and supervision. Added a drawing to \"Tokens spent.\" Cross-linked \"What I'd ask a founder\" with the seven questions in Definition."
  - version: "v0.3"
    date: "2026-12-02"
    note: "Line fixes. The workflow return sits in its own block, the invitation is a share box, and the upcoming section is about the memory of every relationship."
  - version: "v0.3"
    date: "2026-12-01"
    note: "Moved into the Organization chapter as its first section."
  - version: "v0.2"
    date: "2026-11-16"
    note: "Draft of \"I haven't found the KPI,\" written as a standalone essay."
---

# Organization

This chapter is about how people and agents divide the work: the roles, the size of the company, the people it hires and the rhythm of the days. In [Definition](/ai-native/definition#my-working-definition) I set out what I mean by an AI-native company: one hybrid system where humans and agents operate at the same level, and humans own the judgment. Here I look at what that system looks like from the inside of the company.

Most of the org charts I see in startups were drawn for people. Each box is a role, each line says who reports to whom, and AI shows up as a tool inside the boxes. As agents take on a larger share of the execution, I think that drawing describes less and less of how the work actually moves.

What I would try instead is to design people and agents as parts of the same system, at the same level. <mark class="book-mark">I don't mean that an agent has the same authority as a person.</mark> A person still decides, and a person still answers for the result. I mean that an agent is not a tool sitting in someone's drawer, and a person is not a leftover waiting to be automated away. Both do work in the company. Both can be wrong. I think the company has to be designed for that pair, not for people first and AI second.

The way I first approached it, and the way I still see it done, is to leave the old recipe alone and drop a new ingredient into it. You take the org chart you already have and put an agent in each box: a CFO agent, a CMO agent, a support agent where the support team used to sit. That copied the old structure, including the parts that were already awkward. I would rather build an agent around a goal or a task, such as handling invoices and payments, than around a human job title. It is less exciting, but in my experience it is easier to build, and easier to check whether the agent is doing that job, sometimes even with a number. A new ingredient usually changes the recipe. That is the design question of this chapter, and I will come back to it in "Don't clone the org chart," in the list below.

How many agents to have is a smaller question than it looks. In my own setup I have gone from many to one and back to a few. Technically, one agent that can call on others is often enough. I still keep more than one, mostly because it helps me keep kinds of work apart in my own head. That is a need for order, a psychological one, more than a technical one, and I don't pretend otherwise.

The shift underneath the structure, from doing the work to setting criteria and supervising it, is the subject of [Judgment]. Here I stay with the structure. What I say about it comes from the startups I meet and from my own setup, so I offer it as observation rather than a model.

This first section is ready to read now. It takes up a question I have not been able to settle: if agents do more and more of the work, how do you measure what that work is worth, especially per person?

I start with measurement because roles, size, hiring and rhythm only mean something if you can tell whether the arrangement is working. The section ends with the questions I ask founders about it, in [What I'd ask a founder](#what-id-ask-a-founder).

The other sections of this chapter are still coming:

- Don't clone the org chart
- Two hours of AI, six hours of humans
- Individual brains, the group brain, and the validator
- Compressed is not understaffed
- Revenue per employee is a denominator problem
- Every hire has a growth-rate price
- AI can remove the apprenticeship before the profession
- The first 20% is the AI-era interview
- Coase, revisited: why the AI-native firm is smaller
- AI as the memory of every relationship

## The question, as I heard it

The question came back to me while I was listening to a podcast. On episode #308 of *Moonshots*, released on November 4, 2026, the hosts were talking about benchmarks: standardized tests that show whether an AI system is getting better at something people care about. Peter Diamandis suggested that a company could build a benchmark of its own, for the efficiency of its employees or for how fast its product improves. Salim Ismail, whom I first met during my years at Rokk3r, answered that he and his team were already trying to track one: "economic value produced per unit of human involvement" ([Moonshots #308, around 37:05](https://www.youtube.com/watch?v=x09f_BuJsoY)).

Dave Blundin picked the thread up a few seconds later and named the harder half of the problem. "The flip side of that is your token utilization," he said. "Like how efficient are your people in using AI? And that's a hairy one, but it's incredibly urgent. And even a coarse metric there would be extremely valuable to the world right now" ([around 37:40](https://www.youtube.com/watch?v=x09f_BuJsoY)). A token, for readers who haven't met the word, is the unit AI models are billed in, roughly a piece of a word. Counting tokens tells you how much AI a person used.

Later in the same episode, the hosts turned to a striking line in Anthropic's IPO filing. It is worth quoting exactly, because it is easy to repeat loosely. In its S-1, filed on October 26, 2026, Anthropic wrote that "the value of our own internal Claude usage at list prices has grown by over 250 times from January 2026 to September 2026, and in April 2026, this monthly value first exceeded our monthly personnel expense, excluding stock-based compensation" ([Anthropic S-1](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)).

The wording of Anthropic's sentence matters, so here is what it says and what it doesn't. Anthropic is not saying it spent more cash on AI than on its people. It is saying that the AI its employees used, priced at what a customer would pay for the same usage, was worth more each month than its cash personnel costs. The comparison is a value, not a bill, and it leaves out stock compensation. Even so, it is the first time I have seen a company set AI consumption and payroll side by side in a public filing, as two inputs into the same work.

## The version I had been carrying

The podcast didn't give me a new idea so much as bring back an old one I had never finished. Earlier this year, Jensen Huang described a thought experiment on the *All-In* podcast. He imagined an Nvidia engineer paid $500,000 a year and said: "If that $500,000 engineer did not consume at least $250,000 worth of tokens, I am going to be deeply alarmed" ([Business Insider, March 20, 2026](https://www.businessinsider.com/jensen-huang-500k-engineers-250k-ai-tokens-nvidia-compute-2026-3)). He compared an engineer who doesn't use AI to a chip designer who refuses design software and works with paper and pencil.

I had been using a version of that example in workshops and talks, because it makes a point people feel right away. A token budget turns AI from an optional tool into a resource the company expects you to spend, the way it expects you to use the software it pays for. But whenever I told the story, the same question followed it, and I didn't have a good answer. If the company gives you that budget and you spend it, how does anyone know what the spending produced?

The question of what the spending produced is the subject of this section. I'll take it in the order I worked through it, starting with the measures that are easiest to collect.

## The ladder

I think of the possible measures as rungs on a ladder. The lowest rungs measure what goes into the work and are easy to count. The higher rungs measure what comes out of it and are much harder to count. Every rung tells you something true, and every rung breaks in a specific way. The way it breaks is what makes the next rung necessary.

### Tokens spent

The first rung is the one in Huang's example: how much AI each person consumes. It is cheap to measure and hard to argue with, and it does catch one real problem, which is people who don't use the tools at all. The difference between companies here is enormous. In Ramp's data on more than 85,000 US businesses, the top 1% of companies paying for AI spent a median of $10,199 per employee per month on it in October 2026, while the median company spent $16.32 ([Ramp AI Index](https://ramp.com/data/ai-index)). That gap is also why I keep saying that most startups I meet are not AI-native yet. At most companies, AI is still a small line item rather than the way the work gets done.

The trouble starts when the count becomes a goal. Economists know this pattern as Goodhart's law, usually stated in Marilyn Strathern's words: "When a measure becomes a target, it ceases to be a good measure." In 2026 it happened in public, with a name: "tokenmaxxing." At Meta, an employee built an internal leaderboard that celebrated heavy users as "Token Legends." In September 2026 the company told engineers it "will not use AI adoption dashboards or token counts to evaluate impact," and rewrote its review guidance to say that outcomes "can be supported by AI or other means" ([WIRED, September 2026](https://www.wired.com/story/meta-pushes-its-new-ai-agent-on-employees-but-eases-off-on-tokenmaxxing/)). Amazon retired an informal leaderboard called KiroRank in May 2026, after reports that employees were inflating their usage to climb it ([Business Insider, May 29, 2026](https://www.businessinsider.com/amazon-ai-leaderboard-tokenmaxxing-2026-5)).

Counting usage can be gamed in the opposite direction too, by people who want AI to look worse rather than better. In a survey of 1,600 US knowledge workers commissioned by the AI company Writer and run by Workplace Intelligence in December 2024, 31% of employees said they were "sabotaging their company's generative AI strategy," and the figure rose to 41% among millennial and Gen Z employees. Most of that "sabotage" was mild, such as refusing to use the tools or using tools the company hadn't approved. But one in ten workers said they were "tampering with performance metrics to make it appear AI is underperforming, intentionally generating low-quality outputs, refusing to use generative AI tools or outputs, or refusing to take generative AI training" ([Writer, March 18, 2025](https://writer.com/blog/enterprise-ai-adoption-survey/); report wording as quoted by [CIO](https://www.cio.com/article/4022953/31-of-employees-are-sabotaging-your-gen-ai-strategy.html)). The survey was paid for by a company that sells AI, and some analysts objected to calling all of this sabotage, so I treat the numbers as a signal rather than a census.

Taken together, the two stories make the same point from opposite sides. Some employees inflate their usage to look modern, and others depress the results to look irreplaceable, and a count of tokens can't tell the two apart from real work. What a company needs to know is what each token produced, measured against outcomes that the company itself defines for each kind of work.

The lesson isn't that Huang was wrong. A floor on spending makes sense in the same way that giving every designer a software license makes sense. But nobody ever judged a chip designer by how many hours the design software was open. Tokens measure the input, just as headcount and hours always did.

<figure class="book-illustration">
  <picture>
    <source srcset="/images/book/organization/tokens-gas-bill.webp" type="image/webp" />
    <img src="/images/book/organization/tokens-gas-bill.jpg" width="1280" height="720" alt="A proud baker in a chef's hat raises a rolling pin beside a large gas range. Rust-coloured flames fill the inside of the oven and leap from the burners on top. On the wall, the gas meter shakes with its needle pushed far along the dial. On the oven tray in front sits one tiny bread roll." loading="lazy" decoding="async" />
  </picture>
  <figcaption class="diagram-caption">A token count is like a gas bill. It shows how much went in, not how many rolls came out.</figcaption>
</figure>

### Adoption

The second rung asks a softer question: are people using AI as part of how they work? Shopify made this famous in April 2025, when Tobi Lütke told employees that "reflexive AI usage is now a baseline expectation" and added AI questions to performance and peer reviews ([Inc., April 2025](https://www.inc.com/ben-sherry/shopify-ceo-to-employees-use-ai-now/91173063)).

What Lütke said eighteen months later is the most useful part of that story. Asked about the review question on the *Sources* podcast in October 2026, he said the answers "didn't matter." The point of the question was to "give a company a reputation to live up to," and he wasn't sure it was still on the form ([Search Engine Journal, October 31, 2026](https://www.searchenginejournal.com/shopify-ceo-ai-peer-review-ratings/595379/)). I read that as an honest admission that adoption works as a cultural signal rather than a measure. It tells everyone what the company expects, but it can't tell you whether the work got better.

### Output volume

The third rung counts what comes out: lines of code, pull requests, documents, tickets closed. Here the numbers become dramatic. In the same filing, Anthropic reports that over 90% of the contributions to its codebase in September 2026 were written by Claude. It also reports that the average daily volume of code contributed per engineer was over 45 times the 2024 average ([Anthropic S-1/A](https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm)).

Volume, though, is not value, and the best research on software teams shows how the two come apart. Google's 2025 DORA report found that AI adoption is now associated with teams shipping more changes, but also with more instability in what they ship ([DORA 2025](https://dora.dev/research/2025/dora-report/)). More code reaches production, and more of it breaks. A measure that rewards volume rewards both halves of that finding equally.

There is also a quieter problem with this rung, which is that people are poor judges of their own speed. In 2025, METR, a research group that evaluates AI systems, ran a randomized trial with experienced open-source developers. With AI tools, they took 19% longer to finish their tasks, even though they believed they had been faster ([METR, July 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). When METR tried to repeat the study in 2026, it ran into an unexpected obstacle. Many developers now declined to take part, because the study asked them to do some tasks without AI and they no longer wanted to work that way. METR concluded that its new data was "an unreliable signal" ([METR, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)). I find that detail remarkable. The baseline every before-and-after comparison depends on, people doing the work without AI, is disappearing.

### Cost per task

The fourth rung tries to fix the problems with volume by asking what a finished piece of work costs, including the AI, and comparing that with what it cost when people did it by hand. Engineering-measurement firms have started to formalize this. DX's framework, for example, tracks the "human-equivalent hours" of work agents complete. It sets the net time saved against the money spent on AI, and it computes an "agent hourly rate" ([DX AI Measurement Framework](https://getdx.com/blog/ai-measurement-framework-guide/)).

Cost per task gets one important thing right, which is that supervision has a cost. Every hour a person spends reviewing, correcting and approving an agent's work belongs in the calculation. Anthropic's own research makes the point from the other side. When it estimated that Claude cuts the time needed for a typical task by about 80%, it noted that it "can't account for additional time humans spend… validating the quality or accuracy of Claude's work" ([Anthropic, November 2025](https://www.anthropic.com/research/estimating-productivity-gains)).

The rung breaks when AI produces work that has no earlier cost to compare against. When Anthropic surveyed its own engineers in 2025, they reported that 27% of their AI-assisted work consisted of tasks that "wouldn't have been done otherwise" ([Anthropic, December 2025](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)). Those are dashboards, experiments and tools that nobody would have paid a person to build. Cost per task can't see that work at all, because there was never a human version to compare it with.

### Quality

The fifth rung measures whether the work is right. In software, that means how often changes fail, how often they are reverted or rewritten, and how much review they need. Outside software, it means error rates, complaints and rework. This is the first rung that starts to measure the thing I care most about, which is catching what the agents miss.

The research shows why catching matters so much. In a well-known field experiment run by Harvard Business School and Boston Consulting Group, consultants using GPT-4 completed 12.2% more tasks, worked 25.1% faster and produced work rated more than 40% higher in quality, as long as the tasks fell inside what the model could handle. On a task just outside that boundary, though, consultants using AI were 19 percentage points less likely to reach the correct answer than those working without it ([Dell'Acqua et al., HBS working paper, 2023](https://www.hbs.edu/faculty/Pages/item.aspx?num=64700)). The authors called that boundary a "jagged frontier." Knowing where it runs, and noticing when a task has crossed it, is human work.

Quality measures have two weaknesses. They lag, because a defect may surface months after the work shipped. And they are hard to attribute, because an error that never happened can't be traced to the person who prevented it.

### Rate of improvement

The sixth rung measures change rather than level. Later in the same *Moonshots* episode, Salim described the question he asks the companies he works with: "How quickly does your system increase its own capability?" He went further, suggesting the benchmark should be "how quickly and how can you measure rate of improvement of your processes" rather than the process itself ([Moonshots #308, around 56:03](https://www.youtube.com/watch?v=x09f_BuJsoY)).

I like this rung a lot, because it fits a company built as a system that learns, the kind I describe in [Definition](/ai-native/definition). A workflow where people and agents share one context should get better each time it runs, and a measure of that improvement rewards building the system rather than just using the tools. The weakness is that there is no common unit. One team's "rate of improvement" can't be compared with another's, which makes this rung easy to tell stories with and hard to check.

### Revenue per employee

The top rung is the one investors already read: revenue, or better, gross profit, divided by the number of people. It is real money, and it is reported. Anthropic says its revenue per employee over the previous twelve months exceeded $6.6 million as of September 30, 2026, up from $1.4 million a year earlier ([Anthropic S-1](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)). Bessemer found that the fastest-growing AI startups it studied averaged $1.13 million of annual recurring revenue per employee in their first year, four to five times a typical software benchmark ([Bessemer, State of AI 2025](https://www.bvp.com/atlas/the-state-of-ai-2025)).

Bessemer's own data shows why this rung isn't enough. The same group of startups averaged only about 25% gross margins, so a company can look lean on headcount while giving away most of each dollar to pay for the models underneath. And even when the margin is healthy, revenue per employee is a number about the whole company. It can tell you a company is efficient, but not which people, decisions or systems made it so.

## What the ladder shows

Climbing the ladder, I notice a pattern. The lower rungs are easy to measure and easy to game, and the higher rungs are meaningful but too broad to say anything about a person. In between, the measures that work best describe a workflow, not an individual.

The gap between individuals and companies shows up in survey data too. In McKinsey's 2026 State of AI survey, 80% of respondents said AI had improved their own productivity, but only 37% said it had any effect on their company's operating profit, about the same share as a year earlier ([McKinsey, August 25, 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)). People feel faster, and the company doesn't see it in its results. Economists have seen this before. In 1987 Robert Solow wrote that "you can see the computer age everywhere but in the productivity statistics," and the gains from computers took years of reorganization to show up ([Federal Reserve, Vice Chair Jefferson, November 13, 2026](https://www.federalreserve.gov/newsevents/speech/jefferson20261113a.htm)).

I think the deeper reason the ladder stops short is the one I keep returning to in this book. When agents do more of the execution, a person's value moves to two other places. The first is deciding what should exist: what to build, what is worth doing and what criteria the work has to meet. I wrote about criteria at more length in ["When building gets cheap, judgment is the company"](https://lorenzodeleo.substack.com/p/when-building-gets-cheap-judgment), because once cost stops filtering the options, criteria have to do that job. The second is catching what the agents miss. Sequoia's Julien Bek drew the same line from a different direction: "Writing code is mostly intelligence. Knowing what to build next is judgement" ([Sequoia, March 2026](https://sequoiacap.com/article/services-the-new-software)). The question of who decides, by what criteria and who answers for the result belongs in [Judgment].

Both kinds of human value are hard to see in the numbers, for the same reason. A good decision often shows up as work that was never done, such as the feature nobody built or the project that was stopped early. A good catch shows up as a failure that never reached a customer. Most measures count things that happened, and judgment mostly shows up in things that didn't.

## What still seems unsolved

From everything I could find, five problems are still open. I list them because I don't want to pretend the proposal that follows solves them.

The first is credit. When a person working with several agents ships something, nobody has a defensible way to say how much of the result came from the person, how much from the agents and how much from the system they work in. Without that, any per-person number is partly a guess.

The second is valuing judgment, for the reason above. Its value lies mostly in what didn't happen, and a measure built from events can't count non-events.

The third is the baseline. Every comparison needs a "before," and METR's struggle to find developers willing to work without AI, together with Anthropic's work that "wouldn't have been done otherwise," suggests that the before is disappearing.

The fourth is cost. The bottom half of any return calculation keeps moving, because list prices differ from what a company actually pays and token prices keep falling. Anthropic's own comparison, made at list prices, shows how easily the two get mixed up.

The fifth is time. Rebuilding a company around agents takes investment before it pays off, so a measure that is read every quarter can punish exactly the work that makes a company AI-native.

## A first version, offered to be argued with

Dave Blundin said even a coarse metric would be valuable, and I agree with him. A rough measure that people can argue about is more useful than a perfect one that doesn't exist. So here is a first version. I don't think it is right, and I would rather publish it and be corrected than wait.

The measure works at the level of a single workflow, such as closing the month's books, answering support tickets or shipping a product feature, rather than at the level of a person. For each workflow, over a set period, I would divide the value of the outcomes it delivered by everything it took to deliver them:

<p class="formula">Workflow return = value of accepted outcomes ÷ (all human hours × their loaded cost + actual AI spend)</p>

Each part needs a definition. "Value of accepted outcomes" means value measured where the customer or the business feels it: revenue earned, cost avoided or risk removed, minus anything that had to be redone or that failed after delivery. "All human hours" includes every hour of review, correction and supervision, not just the hours spent doing the work. "Loaded cost" means what an hour of a person's time really costs the company, including benefits and overhead, not just salary. "Actual AI spend" means what the company really paid for tokens and tools, not a list price. The number I would watch is not the ratio in any one month but whether it improves from one period to the next, which brings Salim's rate of improvement into the measure.

Beside that ratio I would keep two simple records, with no score attached. The first is a short log of the decisions people made about the workflow: what they chose to build, change or stop, and how each decision looked three months later. The second is a count of problems caught before they reached a customer, set against problems that got through. Neither record produces a number for anyone's performance review. Their purpose is to make the two human contributions visible next to the workflow's results, so that a conversation about a person starts from their decisions and their catches, not from how many tokens they burned.

The flaws are real, and I can already see several. Putting a value on outcomes is the hardest part, and in many workflows it will be an estimate dressed up as a number. A team can make the ratio look better by choosing easy workflows or by quietly narrowing what counts as an outcome. The measure can't see new work with no obvious value yet, such as an experiment that may matter next year. Early on, while a team is rebuilding a workflow, the ratio will probably get worse before it gets better. And by design it says nothing direct about any individual, which will frustrate anyone who wants a number per person.

The flaw I am least sure about is the last one, that the measure says nothing directly about individuals. My instinct is that in an AI-native company, a person's contribution should be judged through the workflows they shape rather than by a figure of their own. But I hold that view loosely, and I may be wrong.

## Could anyone actually calculate it?

Writing a formula down is the easy part. The harder question, and I think it applies to every metric in this section and not only to mine, is whether a company could calculate it accurately, at a cost it would accept, without changing the work it is trying to measure. A measure can be logically sound and still be useless if nobody can produce it.

Start with accuracy. The denominator asks for all the human hours a workflow consumed, including review and supervision. Most knowledge workers don't track their time, and those who do track it in rough blocks that are filled in afterward from memory. Supervision is the hardest part to capture, because it happens in small pieces scattered through the day: a glance at an agent's draft, a correction in a chat thread, a decision made in a meeting about something else. METR ran into a version of this in its 2026 study, noting that its measurements of time spent "are unreliable for the fraction of developers who use multiple AI agents concurrently" ([METR, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)). If a research team paying developers to log their work struggles to measure time, an ordinary company will struggle more.

Loaded cost has its own problem. The cost of an hour depends on choices an accountant has to make, such as how much office space, management time and benefits to assign to each person. Different reasonable choices produce different numbers. The value in the numerator is softer still, as I said above. So even with good effort, the ratio will be an estimate built from other estimates, and I think it is more honest to treat it as a direction of travel than as a precise figure.

Then there is the cost of measuring. Getting accurate results would mean time tracking, tagging work to workflows, reviewing outcomes and keeping the data clean. All of that takes time from the same people whose time is being measured, and it often needs new tools as well. Past a certain point the measurement starts to consume a meaningful share of the efficiency it is trying to prove. A small team that is rebuilding itself around agents may simply not be able to afford a precise answer.

Finally, measuring changes the work. People who know their hours are being counted start to manage the count, which is Goodhart's law again. They may stop logging supervision because it makes the ratio look worse, or they may log it generously because it makes their role look essential. The two opposite games I described earlier, inflating usage and depressing results, would simply move to the new number. Any metric has to be designed with the assumption that people will respond to it.

None of these problems makes the measure pointless, but it does change what I think the goal should be. <mark class="book-mark">The goal shouldn't be one precise number for the whole company. It should be a measure that is good enough to show direction, cheap enough to keep running and hard enough to game that people don't bother.</mark>

## Start where the work is already measured

Accepting that a measure can only be good enough, rather than exact, leads me away from looking for a universal formula. I think the measures have to depend on the goal of each function, and that the sensible place to begin is where the work is already counted and where a record from before AI exists.

Some functions have been measured for decades. A customer service team already logs tickets, resolution times, re-opened cases and customer satisfaction. A sales team already tracks pipeline, conversion rates, deal size and the cost of acquiring a customer. A collections team knows how much it recovered and what it spent to recover it. In these functions, the shape of workflow return almost fills itself in. The outcome is a resolved ticket, a closed deal or a recovered payment, and the human and AI costs can be attached to it without inventing a new measurement system. The history of the research supports this. The best-known study of AI at work, by Erik Brynjolfsson and colleagues, was done in a customer support operation, measuring issues resolved per hour, and it found that the number of issues resolved per hour rose by about 14 to 15% on average, with much larger gains for newer and less experienced agents ([Brynjolfsson, Li and Raymond, *Quarterly Journal of Economics*, 2025](https://academic.oup.com/qje/article/140/2/889/7990658)). Stanford's 2026 AI Index makes the general point: the gains so far are "largest in structured, measurable work where outputs are easy to monitor" ([Stanford HAI, 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy)).

Other roles are not quantified by nature. Strategy, product direction, design, research and much of what managers do have no ticket count and no clean record of what the work looked like before AI. Forcing a ratio onto them would produce exactly the kind of estimate dressed up as a number that I warned about. For those roles I would accept a rougher, more qualitative judgment, built mostly from the two records above. The question becomes which decisions a person made, how they held up and what they caught, reviewed by people who understand the work, rather than a figure calculated by a dashboard.

Putting the two kinds of function side by side suggests a practical order. A company can apply workflow return first in the functions that already have the data and a baseline, learn from it what the measure gets wrong, and only then decide how far it can stretch into the work that resists counting. The shape stays the same everywhere: value delivered, set against everything it took to deliver it, with human judgment kept visible beside the number. What changes from one function to the next is how each part gets measured, and how much precision the company can honestly claim.

## What I'd ask a founder

These questions are not a second version of the [seven in Definition](/ai-native/definition#seven-questions-only-the-inside-of-a-company-can-answer). Those ask how the company is built. These ask whether the company can see what the work of people and agents is worth.

The measurement problem looks different from an investor's point of view. A company's numbers rarely show how its work is done, so I find it more useful to ask a few questions. Most of the startups I meet are not AI-native yet, and the answers make that clear quickly, which is useful in itself.

The first question I ask is what the company spends on AI per person each month, and what that spending produced last quarter. Most founders can answer the first half. Far fewer can answer the second, and how they handle that gap tells me a lot. The second question is which workflow they have rebuilt around agents from start to finish, and what a finished outcome in that workflow costs now compared with before. The third is how they know the agents' work is right: who checks it, and how many mistakes got through last month. The fourth is what a top performer at the company looks like today that they would not have looked like two years ago.

The third question is about whether you can see quality as a number. Who signs for the result is a different question. It is the fourth of the [seven in Definition](/ai-native/definition#seven-questions-only-the-inside-of-a-company-can-answer), and I come back to it in [Judgment].

I'll come back to those questions in [Investing], later in the book.

## What's next

I am writing this book in public, and this section is a good example of why. I have laid out the measures I tried, why each one breaks, a first version of my own and the practical reasons it may not survive contact with a real company. I expect all of it to change.

[[cta:measure]]

When a reader changes my mind, I'll update this page, record the change and the date in the changelog, and credit the reader with their permission.

The rest of this chapter is still ahead: how the work is divided, how large the company is, who gets hired and how the days run. I'll publish those sections here as they are ready.
