---
title: "Technology"
book: "The AI-Native Company"
topic: "Technology"
slug: "ai-native/technology"
lang: "en"
description: "How an AI-native company knows and acts: where memory lives, who can read and write it, and how agents connect. The first section is live."
author: "Lorenzo de Leo"
datePublished: "2026-12-01"
dateModified: "2026-12-01"
version: "v0.1"
keyPoints:
  - "A second brain, one memory that every person and every agent reads and writes, is one way to build an AI-native company. It is not the only way."
  - "A small team can run as a system of people and one agent, with the memory living in that agent and in the channels it sits in."
  - "The two setups do different jobs. A team agent takes routine work off a small team's hands. A second brain makes what the company knows available to any person or agent, and lets it build up."
  - "This is one team's account of their own setup. I have not run it myself, and I am not saying either path is where every company should end up."
changelog:
  - version: "v0.1"
    date: "2026-12-01"
    note: "First section. A second brain is one way to build the system, not the only way. The rest of the chapter is still coming."
---

# Technology

This chapter is about how the system knows and acts: where a company's memory lives, who among its people and its agents can read that memory and write to it, and how the agents connect to the work. This first section is ready to read. It is about what shared memory can look like. The rest of the chapter is still being written.

<p class="more-note"><span class="soon" title="Coming soon">Coming soon</span> The rest of this chapter</p>

## A second brain is one way to build the system, not the only way

For most of this year I thought a second brain was the core of an AI-native company. By second brain I mean one memory of people, conversations, decisions and content that every person and every agent in the company reads and writes. It is how I work: a single memory, with a small set of agents on top of it, each with a job. That is why "shared memory" ended up in the definition in the Definition chapter, and I assumed a company without something like it would have some AI tools and not much else.

A conversation changed my mind, or at least widened it. On November 30 I asked a small startup team how they use AI to run the company day to day. I expected a version of my own setup. They have no second brain. They have one agent, and they treat it as a member of the team. It is connected to the company's shared inbox and its group chats, and it is not connected to anyone's personal email. People talk to it the way they would talk to a colleague: they send it requests, and it either does the work or passes it to specialist agents behind the scenes. A person only ever talks to the one agent. When an invoice arrives in the shared inbox, for example, the agent recognizes it and queues it for payment, and when a client conversation ends it turns the thread into notes for whoever has to act.

They told me why it looks like this. They first tried separate agents that each remembered their own conversations, and that broke when someone needed to know what all of them had been doing. A common memory that every agent reads and writes would have fixed it, but it cost more effort and computing than they wanted for day-to-day operations. So they put one agent in front and let it route the work.

I had to ask myself whether this counts as AI-native, and by the definition in this book it does. People and agents work as one system. I think the agent changes what people spend their day on, who sees which request and what a good outcome looks like, which are the same shifts a second brain produces. What I got wrong was the container. Memory still matters, and the question I ask in the test still holds: where does the company's memory live, and who can read and write it? Their answer is that it lives in one agent and in the channels that agent sits in. Mine is that it lives in a repository that many agents connect to. Both are answers.

### Two setups with different jobs

The two setups are built for different purposes, so ranking them misses the point.

The single team agent takes routine work off a small team's hands and runs it through one place. It is quick to set up, and its limits are easy to see: it knows what it has been sent and nothing else. I think that makes permissions and confidentiality simpler, because the way to limit what it knows is to limit what you send it, and there is one thing to watch. The costs sit on the other side. Its context is whatever has come through the door, its history lives inside one agent and depends on it, and several agents struggle to share what they have learned, as this team found.

A second brain does a different job. It makes everything the company knows, including decisions and the reasons for them, available to any person or agent, and it lets that knowledge build up over time. That is what lets a new person be onboarded into the system and many agents work from the same facts. The costs are real too. Someone has to design who can read and write what, and what must be checked before anything enters the memory. A memory that holds everything is a bigger thing to protect, it needs upkeep, and it is more machinery than a small team may need at the start. In my own setup I am the only human, so I have mostly sidestepped the permissions problem, not solved it. Advisors and collaborators stay outside with no access.

The two do not exclude each other. A team agent could read from and write to a second brain behind it, and a second brain could be fed by an agent that people already talk to. I have not built that combination, so I treat it as a possibility.

### What I am not claiming

This is one team's setup, described by them, and I have not run it myself. I am not saying either path is where every company should end up. What I am correcting is how I framed the topic: the system of people and agents is the core of an AI-native company, and a second brain is one way, my way, to build its memory.

Others reach similar ideas from different directions. Anthropic's engineers advise teams to find "the simplest solution possible, and only increasing complexity when needed," and they describe an orchestrator-workers pattern in which "a central LLM dynamically breaks down tasks, delegates them to worker LLMs, and synthesizes their results" ([Anthropic, "Building effective agents," Dec 19, 2024](https://www.anthropic.com/engineering/building-effective-agents)). That is close to what happens behind the team's one agent. Microsoft's 2025 Work Trend Index pictures agents joining teams as "digital colleagues, taking on specific tasks at human direction" ([Microsoft, Work Trend Index, Apr 23, 2025](https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born)). It is written about large companies, but the idea of an agent as a colleague is the same one.

This book has two jobs. One is to describe my own experience and where I think things are going. The other is to use the writing as a reason to look at how other people build, so the book covers more than my own view. This section does both: this is what I think, and this is what I saw.

Two questions stay open for me. Where does a single team agent start to strain, for example with more people or more sensitive information? And when does a second brain start to pay for its extra work? I will come back to both here and date the update when I do. How people's roles change around a team agent is covered in [Organization]. Who answers when an agent acts in the team's name is covered in [Judgment].
