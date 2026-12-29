---
title: "Organization"
book: "The AI-Native Company"
topic: "Organization"
slug: "ai-native/organization"
lang: "en"
description: "How a company is organized when it is built for people and agents together: start from the work, not the org chart. Then how to measure what that work is worth."
author: "Lorenzo de Leo"
datePublished: "2026-11-16"
dateModified: "2026-12-28"
version: "v1.0"
keyPoints:
  - "My first setup was an agent in every box of an org chart. It copied the old model, broken telephone included. Now I’d start from the goals and the work, then decide who does each piece."
  - "A person’s job moves from doing the work to setting the criteria, making the calls and reviewing. One named person answers for each result."
  - "The design of the company stops being a project and becomes a job. The founders own it first."
  - "Nobody has a settled way to measure what the work of people and agents is worth. The measures that hold up best describe a workflow, not a person."
  - "Acceleration is whether the company keeps getting faster. Speed can be bought. Sustained acceleration is the cleaner signal of how AI-native a company really is."
changelog:
  - version: "v1.0"
    date: "2026-12-28"
    note: "First public edition. How I’d design a company of people and agents: the work before the chart, what a person’s job becomes, and a job that didn’t exist. Then how to measure what the work is worth: where each common measure falls short, a first measure, and speed and acceleration."
---

# Organization

In [Definition](/ai-native/definition/#my-working-definition) I set out what I mean by an AI-native company: one hybrid system with humans and agents at its core, where agents carry the execution and humans own the judgment. This lens is about how that company is organized. It has two parts. The first is the design: who does what, where a person decides, and which roles a company like this needs. The second is how to measure what the work is worth.

<p class="part-divider" id="design">Part 1 · Design</p>

## I copied the org chart

When I started building ENYA, I did what came naturally to someone who had run a company: I built a team. But this time, it was a team of agents. There was a marketing agent, a finance agent, a legal one, a researcher and a developer, each with a name and a job title. I had put an agent where each person would have been.

It didn't work. Each agent knew only its own corner, so they had to pass work to each other, and I let them. That copied the org chart, marketing sending its budget to finance and finance clearing it with compliance, and it copied the broken telephone too. Information arrived late, summarized and sometimes wrong, exactly as it does between human departments.

<figure class="book-illustration">
  <picture>
    <source srcset="/images/book/technology/broken-telephone.webp" type="image/webp" />
    <img src="/images/book/technology/broken-telephone.jpg" width="1280" height="720" alt="Four small robots in a row hold tin-can telephones joined by dashed strings: the first two hold their cans at chest level, the third talks into his can, and the fourth holds his can to his ear with a happy smile. Speech bubbles above them pass a drawing along: a house, then a barn, then a barn sprouting horse legs, head, and tail, then a horse." loading="lazy" decoding="async" />
  </picture>
  <figcaption class="diagram-caption">Agents passing messages from box to box did what people do. Each hand-off lost or bent a little of the message, until what arrived at the end was broken.</figcaption>
</figure>

It is still the way I see it done most often. A company takes the org chart it already has and puts an agent in each box: a CFO agent, a CMO agent, a support agent where the support team used to sit. Sometimes that means a person replaced by an agent, a human CFO swapped for an agent CFO. More often the people stay where they are, and each of them builds agentic assistants named after a role, or the company ends up with a mix of the two. Either way the shape of the company stays what it was, including the parts that were already awkward.

I was using a new tool to copy an old model. An org chart is drawn for people. Each box is a role, because one person can't be the marketing expert and the finance expert at once: each takes years of study, experience and full-time focus. So companies split the work into separate boxes and draw lines to say who reports to whom.

An agent doesn't have that limit. The same system can read a financial model, draft a campaign and check a contract, pulling from the same shared context without passing a summary across a department wall. The reason for the boxes was gone, and I had kept the boxes.

The agents get added to the structure, and the structure itself never gets questioned. That is where most of what they make possible gets lost. A cook who is handed an ingredient that didn't exist before doesn't just stir it into yesterday's dish, because it changes what is worth cooking. <mark class="book-mark">A new ingredient usually changes the recipe.</mark>

Part of the reason the recipe stays the same is that the change is hard to see from the surface. From the outside, it's easy to look at a setup like mine and call it a fancier contact list, or to say "I already do that without AI," and at the surface both are true. The difference is underneath. When AI works at the level of infrastructure, it changes how the work flows and what the same resources can get done. An agent in each box of the old chart keeps the surface and leaves that part untouched.

The other part of the reason is that nobody has handed companies a standard to follow. For about twenty years, how a company worked came standard: Microsoft Office, and more recently Google Workspace. Everyone worked in the same spreadsheet and the same slides, there were courses and certifications on top of those tools, and people put them on their resumes. I don't see an equivalent for AI yet. The tools are still changing, and so are the workflows. There is no standard setup you install and then simply work with. Without one, the chart a company already has is the easiest thing to copy.

So a founder or a company has two options. They can wait for the Excel or the Google Docs of the AI era to show up. Or they can get their hands dirty now, take what value they can from the partial solutions available today, and define their own workflow instead of expecting someone else to define it. I've been taking the second. You learn a lot along the way, and it's also fun. That is also why this lens doesn't offer a recipe. What I can offer are the criteria and the ways of thinking I use to write my own, starting with where to begin.

## Start from the work, not the chart

The first list I would make isn't a list of roles. It is a list of goals, and of the work each goal needs. Getting the invoices paid is a goal. So is knowing whom to meet in a city I'm visiting. For each piece of that work the question is who does it, an agent, a person or both, and where a person decides. The org chart, if the company still wants one, is drawn from that list.

The agents come from the same list. I'd build each one around a goal or a task, such as handling invoices and payments, and not around a human job title. An agent built around one goal is simpler to build, measure and improve, because it is clear what it is for and what doing it well looks like.

<figure class="book-illustration">
  <picture>
    <source srcset="/images/book/organization/org-or-task.webp" type="image/webp" />
    <img src="/images/book/organization/org-or-task.jpg" width="1280" height="720" alt="On the left, an org chart of agents at desks. On the right, one agent built around a goal takes a stack of papers to a tray stamped PAID." loading="lazy" decoding="async" />
  </picture>
  <figcaption class="diagram-caption">Left, an agent in every box of the old chart. Right, one agent built around a goal: getting the invoices paid.</figcaption>
</figure>

Building around goals doesn't mean one agent for each goal. The match works in both directions.

A single goal can be carried by more than one agent. Keeping an accurate file on everyone I deal with is one goal, but writing a file and checking it are two different pieces of work. An agent that checks its own work has the same blind spots it had when it did the work, much as a person proofreading their own text reads what they meant to write. A second agent with the job of checking catches what the first one missed.

It also works the other way: one agent can cover many projects of the same kind. I don't build a separate agent for each startup I look at. One agent that reviews all of them sees more cases, and each case teaches it something about the next one. That doesn't contradict having different agents for different kinds of work. Reviewing startups and paying invoices are different goals with different criteria, so they get different agents. Many startups are the same kind of work, so they share one.

What decides how the agents are drawn is the goal and the kind of work, not the person and not the project.

Here is part of that list for my own work.

| Goal | What agents do | Where I decide |
| --- | --- | --- |
| Publish what I think | My agents capture my calls, email and conversations, and a publishing agent looks through them every day for something worth publishing and drafts it | I approve, cut or rewrite every piece |
| Evaluate every startup that comes in | One agent reviews every startup and its deck against my criteria, the same agent for all of them | I decide whom to meet and whether to invest |
| Know the people and companies I deal with | One agent keeps a file on each person, organization and project, and a second agent checks its work every day | I correct what is wrong |
| Meet the right people when I travel | Go through those files and propose whom to see | I choose |

A fourth column, who answers for the result, would say the same thing in every row: I do, because I'm the only human in this company. In a company with more people, that is the column I'd fill in first.

## What a person's job becomes

Those last two things, where I decide and who answers for the result, are where my own job now sits, and the clearest example I have is the first row, my writing. I don't sit down to write posts. My agents [capture my calls, my email and my conversations](/ai-native/technology/#the-layers) with them, which is where I think out loud about what I've read and what I've seen. Every day, Deborah, the agent that runs my publishing, goes through that material looking for anything worth publishing, and brings it to me as a draft. This book started that way.

So most of a writer's work, finding the idea, shaping it and drafting it, happens without me. I sit at the two ends of the loop. At the start, the thinking is mine, and drafts in my name say only what I've said or done. At the end, I decide: I approve, cut or rewrite. I still rewrite a good share of what Deborah drafts, and every rewrite shows the system what good looks like to me, so it learns my criteria from it.

I'd keep that last step even if the drafts were perfect. Approving, cutting or rewriting is where I decide what is good enough to go out in my name, and that decision stays mine even when the draft needs no change. I get to do my job, and what's publishable arrives almost as a present.

The loop publishes my thinking, not other people's business. A founder's numbers and plans stay in the fund's records, and before any real story goes out, the question is who publishing it exposes.

It is also my own answer to the first of the [seven questions](/ai-native/definition/#seven-questions-only-the-inside-of-a-company-can-answer) in Definition: a kind of work people usually hire for or outsource, carried by a system, with a person standing behind what it produces.

By the way, this publishing loop is only a few weeks old, and I'm not optimizing for likes or followers. What it produces so far is volume: more pieces, more often. Volume is easy to count, but a count of posts says nothing about whether any of them was worth publishing, and the same gap shows up in every company that measures AI by what comes out of it. I come back to it in the second part of this lens, under [output volume](#output-volume). Whether it creates value is something I'll only know later, and I'll report it here.

That is the shift I expect in most jobs in a company built this way. <mark class="book-mark">A person's job moves from doing the work to setting the criteria, making the calls, reviewing, and catching what the system misses.</mark>

A natural question at this point is what people do with the time that frees up. When someone asked me that, my answer was that if you give me six free hours, I'm going to work more. The reason is gratification. Doing something complex in a fraction of the time feels good, and the reward now comes sooner, so I want more of it. That's where the hours I get back go. More of that work is strategic now and less of it is repetitive, and more of my day goes to what actually matters. So AI isn't making me idle. It's making me more productive, and it's making the work more satisfying.

We are far from a world run on AI, and I won't predict exactly how it turns out, but I can already see the signs: I don't see a lazy future, I see a more productive one.

What doesn't move to the agents, however much they take on, is answering for the result. Every workflow still needs one named person who stands behind what it produces. In my writing, agents find the idea, shape it and draft it, and I approve, cut or rewrite before anything goes out. When something is published in my name, it is mine to answer for.

## New roles, and old roles with a new scope

If each job shifts this way, the roles around them shift too. Some are old roles whose scope changes, and at least one is new. When people ask me for one concrete example of what changes in a company built this way, I don't point to a faster version of an old job. I point to a job that didn't exist.

Before the three roles I'd name, one clarification about what a role is. A role is not a headcount. At the start, one person can hold several of them, and in a small company that person is often a founder. Later the roles can move to co-founders, to new hires, to agents, or to a mix, and they don't have to move together.

### The design role

This is the job that didn't exist. For a long time, designing a company was a project. You drew the structure, maybe with consultants, put it in place and went back to work, and the design held for years because the tools underneath it barely moved. That no longer holds.

There is no standard way yet of working with AI, and I'm not sure there will ever be one. The tools and workflows keep moving, and all of it moves faster than any consulting engagement.

With AI, a company can build its own tools and even its own software, almost for free and fitted to exactly how it works. I may be pushing that to an extreme, and it won't be true for every company, but I expect it to be true for AI-native ones.

**Building gets cheap; owning what you built doesn't.** Once a company has built its own tools, someone has to keep them working and change them as the tools and workflows around them move.

So the design of the company stops being a project and becomes a job. That is less of a burden than it sounds. A project ends, and then the company lives with whatever was decided, even when the world around it has changed. A job keeps the design in step with the company. Nobody thinks of selling as a project the company finishes once, because the market keeps moving. How the company works now keeps moving too.

The job is the design of how the company works: what it is trying to achieve, the workflows that get it there, who does each piece, a person or an agent, and with which tools. It mixes IT, AI research, coaching and organizational design, but it starts from the goals, not from the technology.

The risk with a technical profile is building things because the technology is cool. The specialist parts can be outsourced or given to agents. What whoever holds the role can't do without is an understanding of where the business is going, and enough of both sides, the people and the machines, to know which experiments are worth running.

The role so often starts with a founder because where the company is going is the founders' call. The role needs to understand that direction well enough to design how the company gets there.

I didn't set out to write one, but this book is in a way the manual for that role. And since the role starts with the founders, it's a manual for them first.

I see the role growing in three steps.

**The founders own it.** I wouldn't hire for it, or hand it to a consultant, at the start. The design of the company is too critical and too close to how the founders think. They should learn enough to do it themselves.

**Agents help, and the founder decides.** This is the step I'm at. I was already doing this job, and it's a big part of why I'm writing this book. Then I gave it an agent: a coach whose goal is to make me more effective. I named it Kurt Coach-ain. (I like rock-and-roll inspired names for my agents, like Jimmy Landrix and Dad Grohl.)

Once a company is hybrid, coaching only the human is weaker coaching. A coach has to work on three things: the person, the AI system the person works with, and how the two work together, because a lot of what can get better sits in how they fit. So the coaching can't stop at me. It looks at the organization around me and at its structure, suggests changes, and keeps searching for ideas and tools that might fit how I work.

What makes it a coach is its criteria. The coaching agent runs on the same infrastructure as my other agents. The others are judged on the work they do, and it is judged on how the work gets done.

The agent doesn't hold the role. I do, and the judgment stays mine. It suggests changes, and I decide which ones to make.

Giving it an agent made the role official: something I see and talk to every day, not an idea I get back to when I have time. It's still new, so I'll report on it as it runs.

**A senior person owns it.** When the company grows, with more people, more systems and more agents, the role outgrows the founders' week. Then it becomes a job for a senior person, a co-founder or a hire, with or without agents of their own, who owns its judgment. It should report to the founders and carry real weight, not sit with a consultant or in a support function.

Whoever holds it decides how AI-native the company stays as it scales, and that becomes the company's engine to grow faster than others. As the company grows, the way it works has to keep changing with it. The person who owns that redesign is what lets those changes keep happening, instead of leaving the company on a design that fitted an earlier size.

It is a different job from a COO's. A COO runs the company as it's designed. This role keeps redesigning it.

How the role fits with everyone else is the part I can't write down yet, because I don't think it has been done. Everyone should still own their own workflows, and a role whose job is to keep redesigning them could become a bottleneck, or take that ownership away.

If everything about the role could be written down, it would be an execution job. It's a judgment job, and it keeps changing because the company does. The tension is the reason the role exists: it is there to deal with it on purpose, before it turns into a problem.

How this role is measured is in [Speed and acceleration](#speed-and-acceleration), at the start of the second part.

### An AI-native Chief of Staff

The second role is an old one with a wider scope. A Chief of Staff used to be close to the founder's calendar: meetings, follow-ups, the work between functions. In a company of people and agents, the job widens to coordinating all of it: the people, the agents, the workflows that connect them, and the priorities that decide what each of them works on this week. The design role decides how the company should work. The Chief of Staff keeps it working that way, day to day. The two overlap, and at the start one person can hold both, but they are not one role. One redesigns the machine; the other keeps it running and notices where it catches.

I see signs that this shift is already reaching recruiting. Sarah Orlando and Meg Sahni of Radical Ventures wrote that founders in their portfolio are hiring an AI-native Chief of Staff as one of the first hires, someone who learns a function, automates most of it, and hires only for what's left ([Sarah Orlando and Meg Sahni, "Your Next Chief of Staff Should Manage Agents, Not Calendars," Dec 14, 2026](https://www.linkedin.com/pulse/your-next-chief-staff-should-manage-agents-calendars-sarah-orlando-7gmgc/)). I read it as a sign of where things are going, not as a template.

### The validator

The third role is also an old one with a new scope. Companies have long had someone who guards their standards, often under a title like head of governance. In a company where people and agents write into a shared system, that role gets a new job: reviewing what enters the shared system and guarding its standards, so that a mistake one agent writes down doesn't become a fact that every other person and agent repeats. Agents can do much of the checking. A person sets the standard and answers for what gets in.

A role like this has mostly lived in large organizations. I think we may start seeing a version of it in much smaller startups than before, because as soon as a small team shares a system with its agents, it has the problem the role exists to solve. [Technology](/ai-native/technology/#two-setups-with-different-jobs) describes where the validator sits in a shared setup.

## From one person to a team

In my company today, I hold all three of those roles, because I'm the only human in it. Going from a team of one to a team of several is where they start to separate, and it is its own design question. There is no manual for it yet. What I can say is what changes because agents are part of the team.

The first thing that changes is where the roles sit. I talked with a small startup team that made the opposite choice to mine. Instead of giving each person their own agents, they put one agent in the middle, like an employee, and everyone talks to it. They built nothing custom to run the company: their engineering went into the product. The agent reads what comes in, summarizes it and sorts it into code, product and commercial before anyone looks at it. It is an organizational choice as much as a technical one, and [Technology](/ai-native/technology/#its-not-only-about-the-second-brain) compares their setup with mine.

The two setups distribute the roles differently. Around one shared agent, the roles gather in one place. Someone has to own that agent: what it is allowed to do, what it passes to whom, and what it should never do without asking. That is close to the Chief of Staff's job, and the validator's work sits right next to it, because everything the team knows goes through the same agent. When each person has their own agents, the roles spread out. Each person sets the criteria for their own agents, and the hard part moves to the places where their work meets: what passes into the shared system, and how each person's agents learn what the others' agents already know. Neither is right in general. What matters is that the team knows which one it chose, and where its roles ended up because of that.

The second thing that changes is what overlap costs. My rule for a founding team is older than AI. I call it <mark class="book-mark">the minimum viable team: the smallest group that covers the main areas of the business, with as little overlap as possible</mark>, so everybody has a real job.

Agents change how many people a minimum viable team needs. They don't change the coverage, because execution can be handed to an agent and answering for the result can't.

Overlap also means something new. Between people it used to be insurance: a second person who could cover the same ground. When two of them both thought they owned a decision, the clash surfaced slowly, in a meeting or an email thread, and got sorted out there. Agents don't wait for that meeting. They act at once on whatever they are told, so two people who both think they decide is a problem that shows up the same day.

The third thing that changes is how the team learns. A hybrid team needs two loops.

The first is the criteria loop. Earlier I described the loop behind my writing, with Deborah: every rewrite shows the system what good looks like to me. It teaches the system what a good output is.

The second is the workflow loop. It doesn't look at the output. It changes how the work itself is organized: who does what, which step an agent owns, and what gets dropped. In a hybrid team it is the loop that keeps refining how people and agents work together.

You can have sharp criteria inside a clunky workflow. Every draft can be excellent and still pass through three people who don't need to see it. The criteria loop would never notice. Only the workflow loop would.

The two loops run on similar mechanics: something gets tried, a person reviews it, and the system changes. That is why there is another reading. You can also think of them as two faces of one learning system, one looking at what the work produces and the other at how it is produced. Whether they are two loops or one is a question of framing more than of practice, and I'll leave it open. For running a team, I find it more useful to treat them as two, because they tend to have different owners: the criteria loop belongs to whoever owns a workflow, and the workflow loop is much of what the design role does.

In my setup the criteria loop closes in days to weeks, and the daily scan behind my writing sets its rhythm. How a team sets the rhythm of its workflow loop, so that what it learns this week changes how it works next week, is the question I'd most like to see answered by someone running one.

<p class="part-divider" id="measuring-the-work">Part 2 · Measuring the work</p>

The question that comes right after the design is the one I have not been able to settle: if agents do more and more of the work, how do you measure what that work is worth, especially per person? The rest of this lens is about that question, and it ends with [questions about the measurement](#what-id-ask-a-founder).

## Speed and acceleration

Think of what a company delivers as distance travelled. What the company has delivered by time t is f(t). Speed, f′(t), is how much a workflow delivers in a week, at what cost and at what quality. Acceleration, f″(t), is whether the company keeps getting faster.

A company with high speed and no acceleration is doing well today, and anyone who is accelerating will overtake it. <mark class="book-mark">A company that accelerates is getting better at getting better:</mark> each change to how it works makes the next one easier to find, test and keep.

Traditional startups can accelerate too, through better hires, playbooks and learning. Changing how a human-only company works means retraining people and rewriting habits, so that acceleration is slow and tends to flatten into a cruising speed.

In an AI-native company, workflows and shared memory can be redesigned in days, and every improvement compounds across the people and agents using them.

The first consequence is how the design role is measured. Whoever owns the design of the system owns acceleration for the whole company: choosing which workflow measures the company tracks, checking whether they still measure the right things, and seeing whether, taken together, they are rising faster than they were.

<div class="formula formula-levels" role="group" aria-label="Three levels: f of t is what the company has delivered by time t. Its first derivative, f prime, is speed: how fast each workflow delivers, owned by whoever runs it. Its second derivative, f double prime, is whether the company keeps getting faster, owned by the design role.">
  <div class="level">
    <span class="level-sym">f(t)</span>
    <span class="level-name">Output</span>
    <span class="level-desc">what the company has delivered by time t</span>
  </div>
  <span class="level-arrow" aria-hidden="true">→</span>
  <div class="level">
    <span class="level-sym">f′(t)</span>
    <span class="level-name">Speed</span>
    <span class="level-desc">how fast each workflow delivers, owned by whoever runs it</span>
  </div>
  <span class="level-arrow" aria-hidden="true">→</span>
  <div class="level">
    <span class="level-sym">f″(t)</span>
    <span class="level-name">Acceleration</span>
    <span class="level-desc">whether the company keeps getting faster; owned by the design role</span>
  </div>
</div>

The second consequence is that acceleration is a cleaner signal of how AI-native a company really is than any snapshot of speed. Anyone with a budget can buy speed with more tools or tokens. Sustained acceleration over time is much harder to fake.

It is what I meant at the start of this book: being AI-native isn't the moat, it's the fastest way to build one.

## The question, as I heard it

So how do you actually measure speed and acceleration? The question came back to me while I was listening to a podcast. On episode #308 of *Moonshots*, released on November 4, 2026, the hosts were talking about benchmarks: standardized tests that show whether an AI system is getting better at something people care about. Peter Diamandis suggested that a company could build a benchmark of its own, for the efficiency of its employees or for how fast its product improves. Salim Ismail answered that he and his team were already trying to track one: "economic value produced per unit of human involvement" ([Moonshots #308, around 37:05](https://www.youtube.com/watch?v=x09f_BuJsoY)).

Dave Blundin picked the thread up a few seconds later and named the harder half of the problem. "The flip side of that is your token utilization," he said. "Like how efficient are your people in using AI? And that's a hairy one, but it's incredibly urgent. And even a coarse metric there would be extremely valuable to the world right now" ([around 37:40](https://www.youtube.com/watch?v=x09f_BuJsoY)). A token, for readers who haven't met the word, is the unit AI models are billed in, roughly a piece of a word. Counting tokens tells you how much AI a person used.

Later in the same episode, the hosts turned to a striking line in Anthropic's IPO filing. It is worth quoting exactly, because it is easy to repeat loosely. In its S-1, filed on October 26, 2026, Anthropic wrote that "the value of our own internal Claude usage at list prices has grown by over 250 times from January 2026 to September 2026, and in April 2026, this monthly value first exceeded our monthly personnel expense, excluding stock-based compensation" ([Anthropic S-1](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)).

The wording of Anthropic's sentence matters, so here is what it says and what it doesn't. Anthropic is not saying it spent more cash on AI than on its people. It is saying that the AI its employees used, priced at what a customer would pay for the same usage, was worth more each month than its cash personnel costs. The comparison is a value, not a bill, and it leaves out stock compensation. Even so, it is the first time I have seen a company set AI consumption and payroll side by side in a public filing, as two inputs into the same work.

## What a token budget leaves open

The podcast didn't give me a new idea so much as bring back an old one I had never finished. In March 2026, Jensen Huang described a thought experiment on the *All-In* podcast. He imagined an Nvidia engineer paid $500,000 a year and said: "If that $500,000 engineer did not consume at least $250,000 worth of tokens, I am going to be deeply alarmed" ([Business Insider, March 20, 2026](https://www.businessinsider.com/jensen-huang-500k-engineers-250k-ai-tokens-nvidia-compute-2026-3)). He compared an engineer who doesn't use AI to a chip designer who refuses design software and works with paper and pencil.

I had been using a version of that example in workshops and talks, because it makes a point people feel right away. A token budget turns AI from an optional tool into a resource the company expects you to spend, the way it expects you to use the software it pays for. But whenever I told the story, the same question followed it, and I didn't have a good answer. If the company gives you that budget and you spend it, how does anyone know what the spending produced?

I'll take that question in the order I worked through it, starting with the measures that are easiest to collect.

## The ladder

The possible measures sit as rungs on a ladder. The lowest rungs measure what goes into the work and are easy to count. The higher rungs measure what comes out of it and are much harder to count. Every rung tells you something true, and every rung breaks in a specific way. The way it breaks is what makes the next rung necessary.

<figure class="book-illustration">
  <picture>
    <source srcset="/images/book/organization/the-ladder.webp" type="image/webp" />
    <img src="/images/book/organization/the-ladder.jpg" width="1152" height="864" alt="A ladder of seven rungs. From the bottom: Tokens spent, Adoption, Output volume, Cost per task, Quality, Rate of improvement, and Revenue per employee at the top." loading="lazy" decoding="async" />
  </picture>
  <figcaption class="diagram-caption">From tokens spent at the bottom to revenue per employee at the top. The lower rungs count inputs. The higher rungs count what the work is worth.</figcaption>
</figure>

### Tokens spent

The first rung is the one in Huang's example: how much AI each person consumes. It is cheap to measure and hard to argue with, and it does catch one real problem, which is people who don't use the tools at all. The difference between companies here is enormous. In Ramp's data on more than 85,000 US businesses, the top 1% of companies paying for AI spent a median of about $10,000 per employee per month on it in October 2026, versus about $16 ([Ramp AI Index](https://ramp.com/data/ai-index)). At most companies, AI is still a small line item rather than the way the work gets done.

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

The third rung counts what comes out: lines of code, pull requests, documents, tickets closed. Here the numbers become dramatic. In its amended S-1, Anthropic reports that over 90% of the contributions to its codebase in September 2026 were written by Claude. It also reports that the average daily volume of code contributed per engineer was over 45 times the 2024 average ([Anthropic S-1/A](https://www.sec.gov/Archives/edgar/data/2130357/000162828026072484/anthropicpbc-sx1ax2.htm)).

Volume, though, is not value, and the best research on software teams shows how the two come apart. Google's 2025 DORA report found that AI adoption is now associated with teams shipping more changes, but also with more instability in what they ship ([DORA 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report)). More code reaches production, and more of it breaks. A measure that rewards volume rewards both halves of that finding equally.

There is also a quieter problem with this rung, which is that people are poor judges of their own speed. In 2025, METR, a research group that evaluates AI systems, ran a randomized trial with experienced open-source developers. With AI tools, they took 19% longer to finish their tasks, even though they believed they had been faster ([METR, July 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). When METR tried to repeat the study in 2026, it ran into an unexpected obstacle. Many developers now declined to take part, because the study asked them to do some tasks without AI and they no longer wanted to work that way. METR concluded that its new data was "an unreliable signal" ([METR, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)).

The baseline every before-and-after comparison depends on, people doing the work without AI, is disappearing. Without that before, a company can still count what came out, but it cannot show what the same work would have looked like without the tools.

### Cost per task

The fourth rung tries to fix the problems with volume by asking what a finished piece of work costs, including the AI, and comparing that with what it cost when people did it by hand. Engineering-measurement firms have started to formalize this. DX's framework, for example, tracks the "human-equivalent hours" of work agents complete. It sets the net time saved against the money spent on AI, and it computes an "agent hourly rate" ([DX AI Measurement Framework](https://getdx.com/blog/ai-measurement-framework-guide/)).

Cost per task gets one important thing right, which is that supervision has a cost. Every hour a person spends reviewing, correcting and approving an agent's work belongs in the calculation. Anthropic's own research makes the point from the other side. When it estimated that Claude cuts the time needed for a typical task by about 80%, it noted that it "can't account for additional time humans spend… validating the quality or accuracy of Claude's work" ([Anthropic, November 2025](https://www.anthropic.com/research/estimating-productivity-gains)).

The rung breaks when AI produces work that has no earlier cost to compare against. When Anthropic surveyed its own engineers in 2025, they reported that 27% of their AI-assisted work consisted of tasks that "wouldn't have been done otherwise" ([Anthropic, December 2025](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)). Those are dashboards, experiments and tools that nobody would have paid a person to build. Cost per task can't see that work at all, because there was never a human version to compare it with.

### Quality

The fifth rung measures whether the work is right. In software, that means how often changes fail, how often they are reverted or rewritten, and how much review they need. Outside software, it means error rates, complaints and rework. This is the first rung that starts to measure the thing I care most about, which is catching what the agents miss.

The research shows why catching matters so much. In a well-known field experiment run by Harvard Business School and Boston Consulting Group, consultants using GPT-4 completed 12.2% more tasks, worked 25.1% faster and produced work rated more than 40% higher in quality, as long as the tasks fell inside what the model could handle. On a task just outside that boundary, though, consultants using AI were 19 percentage points less likely to reach the correct answer than those working without it. That boundary is often called a "jagged frontier." Knowing where it runs, and noticing when a task has crossed it, is human work.

Quality measures have two weaknesses. They lag, because a defect may surface months after the work shipped. And they are hard to attribute, because an error that never happened can't be traced to the person who prevented it.

### Rate of improvement

The sixth rung measures change rather than level. This rung is acceleration for a single workflow. Later in the same *Moonshots* episode, Salim described the question he asks the companies he works with: "How quickly does your system increase its own capability?" He went further, suggesting the benchmark should be "how quickly and how can you measure rate of improvement of your processes" rather than the process itself ([Moonshots #308, around 56:03](https://www.youtube.com/watch?v=x09f_BuJsoY)).

This rung fits a company built as a system that learns, the kind I describe in [Definition](/ai-native/definition/). A workflow where people and agents share one context should get better each time it runs, and a measure of that improvement rewards building the system rather than just using the tools. The weakness is that there is no common unit. One team's "rate of improvement" can't be compared with another's, which makes this rung easy to tell stories with and hard to check.

### Revenue per employee

The top rung is the one investors already read: revenue, or better, gross profit, divided by the number of people. It is real money, and it is reported. Anthropic says its revenue per employee over the previous twelve months exceeded $6.6 million as of September 30, 2026, up from $1.4 million a year earlier ([Anthropic S-1](https://www.sec.gov/Archives/edgar/data/2130357/000162828026067168/anthropicpbc-sx1.htm)). Bessemer found that the fastest-growing AI startups it studied averaged $1.13 million of annual recurring revenue per employee in their first year, four to five times a typical software benchmark ([Bessemer, State of AI 2025](https://www.bvp.com/atlas/the-state-of-ai-2025)).

Bessemer's own data shows why this rung isn't enough. The same group of startups averaged only about 25% gross margins, so a company can look lean on headcount while giving away most of each dollar to pay for the models underneath.

Even when the margin is healthy, revenue per employee is a number about the whole company. It can tell you a company is efficient, but not which people, decisions or systems made it so.

## What the ladder shows

Climbing the ladder, I notice a pattern. The lower rungs are easy to measure and easy to game, and the higher rungs are meaningful but too broad to say anything about a person. In between, the measures that work best describe a workflow, not an individual.

The gap between individuals and companies shows up in survey data too. In McKinsey's 2026 State of AI survey, 80% of respondents said AI had improved their own productivity, but only 37% said it had any effect on their company's operating profit, about the same share as a year earlier ([McKinsey, August 25, 2026](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai)). People feel faster, and the company doesn't see it in its results. Economists have seen this before. In 1987 Robert Solow wrote that "you can see the computer age everywhere but in the productivity statistics," and the gains from computers took years of reorganization to show up ([Federal Reserve, Vice Chair Jefferson, November 13, 2026](https://www.federalreserve.gov/newsevents/speech/jefferson20261113a.htm)).

The deeper reason the ladder stops short is simple. When agents do more of the execution, a person's value moves to two other places.

The first is deciding what should exist: what to build, what is worth doing and what criteria the work has to meet. I wrote about criteria at more length in ["When building gets cheap, judgment is the company"](https://lorenzodeleo.substack.com/p/when-building-gets-cheap-judgment), because once cost stops filtering the options, criteria have to do that job.

The second is catching what the agents miss. Sequoia's Julien Bek drew the same line from a different direction: "Writing code is mostly intelligence. Knowing what to build next is judgement" ([Sequoia, March 2026](https://sequoiacap.com/article/services-the-new-software)). The question of who decides, by what criteria and who answers for the result is what the definition leaves with people.

Both kinds of human value are hard to see in the numbers, for the same reason. A good decision often shows up as work that was never done, such as the feature nobody built or the project that was stopped early. A good catch shows up as a failure that never reached a customer. Most measures count things that happened, and judgment mostly shows up in things that didn't.

## What still seems unsolved

From everything I could find, five problems are still open. The proposal that follows doesn't solve them.

The first is credit. When a person working with several agents ships something, nobody has a defensible way to say how much of the result came from the person, how much from the agents and how much from the system they work in. Without that, any per-person number is partly a guess.

The second is valuing judgment, for the reason above. Its value lies mostly in what didn't happen, and a measure built from events can't count non-events.

The third is the baseline. Every comparison needs a "before," and METR's struggle to find developers willing to work without AI, together with Anthropic's work that "wouldn't have been done otherwise," suggests that the before is disappearing.

The fourth is cost. The bottom half of any return calculation keeps moving, because list prices differ from what a company actually pays and token prices keep falling. Anthropic's own comparison, made at list prices, shows how easily the two get mixed up.

The fifth is time. AI is sometimes a quick win, and sometimes the first investment is bigger than the first return. That was my case. My first months with agents and a second brain went more into building the system than my agents saved me in time. Now it is the opposite, and on top of that I learned a lot along the way. A measure read every quarter would have scored those first months as a loss. It can punish exactly the work that makes a company AI-native.

## A first version, offered to be argued with

Dave Blundin said even a coarse metric would be valuable, and I agree with him. A rough measure that people can argue about is more useful than a perfect one that doesn't exist. So here is a first version. I'd rather publish it and be corrected than wait.

The measure works at the level of a single workflow, such as closing the month's books, answering support tickets or shipping a product feature, rather than at the level of a person. For each workflow, over a set period, I would divide the value of the outcomes it delivered by everything it took to deliver them:

<div class="formula formula-fraction" role="math" aria-label="Workflow return equals the value of accepted outcomes, divided by all human hours times their loaded cost, plus actual AI spend">
  <span class="formula-lhs">Workflow return =</span>
  <span class="frac">
    <span class="frac-num">value of accepted outcomes</span>
    <span class="frac-den">all human hours × their loaded cost + actual AI spend</span>
  </span>
</div>

This is ordinary unit economics, applied per workflow. What I add is counting every hour of supervision, and keeping two records of judgment beside the number.

Each part needs a definition. "Value of accepted outcomes" means value measured where the customer or the business feels it: revenue earned, cost avoided or risk removed, minus anything that had to be redone or that failed after delivery. "All human hours" includes every hour of review, correction and supervision, not just the hours spent doing the work. "Loaded cost" means what an hour of a person's time really costs the company, including benefits and overhead, not just salary. "Actual AI spend" means what the company really paid for tokens and tools, not a list price.

The number I would watch is not the ratio in any one month but whether it improves from one period to the next, which brings Salim's rate of improvement into the measure. A single month can move for reasons that have nothing to do with the workflow getting better.

Beside that ratio I would keep two simple records, with no score attached. The first is a short log of the decisions people made about the workflow: what they chose to build, change or stop, and how each decision looked three months later. The second is a count of problems caught before they reached a customer, set against problems that got through. Neither record produces a number for anyone's performance review. Their purpose is to make the two human contributions visible next to the workflow's results, so that a conversation about a person starts from their decisions and their catches, not from how many tokens they burned.

The flaws are real, and I can already see several.

- Putting a value on outcomes is the hardest part, and in many workflows it will be an estimate dressed up as a number.
- A team can make the ratio look better by choosing easy workflows or by quietly narrowing what counts as an outcome.
- The measure can't see new work with no obvious value yet, such as an experiment that may matter next year.
- Early on, while a team is rebuilding a workflow, the ratio will probably get worse before it gets better.
- By design it says nothing direct about any individual, which will frustrate anyone who wants a number per person.

The flaw I am least sure about is the last one, that the measure says nothing directly about individuals. My instinct is that in an AI-native company, a person's contribution should be judged through the workflows they shape rather than by a figure of their own. The measure is built around a workflow, so the place to look at a person is the workflows they shape, the decisions they made and what they caught.

## Could anyone actually calculate it?

Writing a formula down is the easy part. The harder question, and I think it applies to every metric in this section and not only to mine, is whether a company could calculate it accurately, at a cost it would accept, without changing the work it is trying to measure. A measure can be logically sound and still be useless if nobody can produce it.

Start with accuracy. The denominator asks for all the human hours a workflow consumed, including review and supervision. Most knowledge workers don't track their time, and those who do track it in rough blocks that are filled in afterward from memory. Supervision is the hardest part to capture, because it happens in small pieces scattered through the day: a glance at an agent's draft, a correction in a chat thread, a decision made in a meeting about something else. METR ran into a version of this in its 2026 study, noting that its measurements of time spent "are unreliable for the fraction of developers who use multiple AI agents concurrently" ([METR, February 2026](https://metr.org/blog/2026-02-24-uplift-update/)). If a research team paying developers to log their work struggles to measure time, an ordinary company will struggle more.

Loaded cost has its own problem. The cost of an hour depends on choices an accountant has to make, such as how much office space, management time and benefits to assign to each person. Different reasonable choices produce different numbers. The value in the numerator is softer still, as I said above. So even with good effort, the ratio will be an estimate built from other estimates, and it is more honest to treat it as a direction of travel than as a precise figure.

Then there is the cost of measuring. Getting accurate results would mean time tracking, tagging work to workflows, reviewing outcomes and keeping the data clean. All of that takes time from the same people whose time is being measured, and it often needs new tools as well. Past a certain point the measurement starts to consume a meaningful share of the efficiency it is trying to prove. A small team that is rebuilding itself around agents may simply not be able to afford a precise answer.

Finally, measuring changes the work. People who know their hours are being counted start to manage the count, which is Goodhart's law again. They may stop logging supervision because it makes the ratio look worse, or they may log it generously because it makes their role look essential. The two opposite games I described earlier, inflating usage and depressing results, would simply move to the new number. Any metric has to be designed with the assumption that people will respond to it.

None of these problems makes the measure pointless, but it does change what the goal should be. <mark class="book-mark">The goal shouldn't be one precise number for the whole company. It should be a measure that is good enough to show direction, cheap enough to keep running and hard enough to game that people don't bother.</mark>

## Start where the work is already measured

Accepting that a measure can only be good enough, rather than exact, leads me away from looking for a universal formula. The measures have to depend on the goal of each function, and the sensible place to begin is where the work is already counted and where a record from before AI exists.

Some functions have been measured for decades. A customer service team already logs tickets, resolution times, re-opened cases and customer satisfaction. A sales team already tracks pipeline, conversion rates, deal size and the cost of acquiring a customer. A collections team knows how much it recovered and what it spent to recover it. In these functions, the shape of workflow return almost fills itself in. The outcome is a resolved ticket, a closed deal or a recovered payment, and the human and AI costs can be attached to it without inventing a new measurement system.

The history of the research supports this. The best-known study of AI in customer support measured issues resolved per hour, and it found that the number rose by about 14 to 15% on average, with much larger gains for newer and less experienced agents. Stanford's 2026 AI Index reports that result, and makes the general point: the gains so far are "largest in structured, measurable work where outputs are easy to monitor" ([Stanford HAI, 2026](https://hai.stanford.edu/ai-index/2026-ai-index-report/economy)).

Other roles are not quantified by nature. Strategy, product direction, design, research and much of what managers do have no ticket count and no clean record of what the work looked like before AI. Forcing a ratio onto them would produce exactly the kind of estimate dressed up as a number that I warned about. For those roles I would accept a rougher, more qualitative judgment, built mostly from the two records above. The question becomes which decisions a person made, how they held up and what they caught, reviewed by people who understand the work, rather than a figure calculated by a dashboard.

Putting the two kinds of function side by side suggests a practical order. A company can apply workflow return first in the functions that already have the data and a baseline, learn from it what the measure gets wrong, and only then decide how far it can stretch into the work that resists counting.

The shape stays the same everywhere: value delivered, set against everything it took to deliver it, with human judgment kept visible beside the number. What changes from one function to the next is how each part gets measured, and how much precision the company can honestly claim.

Read against the opening of this part, workflow return is a reading of speed, f′(t), and whether that return keeps rising is acceleration, f″(t).

<a id="what-id-ask-a-founder"></a>

## Questions about the measurement

The four questions below are not a second version of the [seven in Definition](/ai-native/definition/#seven-questions-only-the-inside-of-a-company-can-answer). Those ask how the company is built. These ask whether anyone running the company, or anyone looking at it, can see what the work of people and agents is worth.

A company's numbers rarely show how its work is done. Two companies can spend the same amount on AI, while only one of them has changed its workflows around it.

The first is what the company spends on AI per person each month, and what that spending produced last quarter. Most people can answer the first half. Far fewer can answer the second, and how they handle that gap is the interesting part.

The second is which workflow has been rebuilt around agents from start to finish, and what a finished outcome in that workflow costs now compared with before.

The third is how they know the agents' work is right: who checks it, and how many mistakes got through last month. This question is about whether quality shows up as a number. Who signs for the result is a different question. It is the fourth of the [seven in Definition](/ai-native/definition/#seven-questions-only-the-inside-of-a-company-can-answer).

The fourth is what a top performer there does today that a top performer would not have done two years ago.

I expect all of this to change. When a reader changes my mind, I'll update this page, record the change and the date in the changelog, and credit the reader with their permission.

[[cta:measure]]
