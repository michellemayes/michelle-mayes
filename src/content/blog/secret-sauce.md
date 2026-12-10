---
title: 'My Secret Sauce: Building for the Assistant First'
description: 'How I launched a product with Claude that people use through their AI assistant. The outline, not the full recipe.'
pubDate: 'Dec 10 2026'
tags: ['AI', 'MCP', 'Product', 'Growth']
---

*I launched a product with Claude that people mostly use through their AI assistant, not its own screens. This is the outline. The full recipe stays with me.*

---

Most SaaS products expect people to do the work in their own screens. Mine expects them to do it in a chat. People ask Claude or ChatGPT to do the job, and the assistant does it through my app.

## The model

The app keeps a person's structured data, the kind they add to every week. An AI assistant is the main way they use it, reading and writing through an MCP server. The web app is still there, but people go to it to look things over. The work happens in the chat.

Three things hold that up. First, the assistant finds you. When someone asks for help with your problem, it can suggest a connector it knows about, and directory listings and pages written for AI answers put you in that conversation.

Second, you hold what the assistant can't. Assistants forget between chats and can't keep a shared list or a library of saved things, so your app becomes the memory. The more someone saves, the more each new chat depends on you.

Third, connecting takes one tap. There's no sign-up form and no onboarding screen. People approve the connection and land back in the chat with something already there to work with.

## What surprised me

Everyone who paid used the app through an assistant. Sign-ups that never connected an assistant rarely paid. And the best sign that someone would pay wasn't how much they did on day one. It was whether they kept coming back over several weeks.

That gave me one test for every feature, email and limit: does it make it more likely the person comes back to their assistant next week with my app still connected?

Distribution went the same way. Early customers found the site through ordinary search and then connected an assistant. The biggest single jump in sign-ups came later, when one assistant's directory accepted it as an official connector.

## A few things I'm happy to share

The MCP server is the product, so I give it the care I'd give the UI. I keep the tool list short, because an assistant picks the right tool more often out of five than out of sixty.

The connect flow is the sign-up flow. When an account starts inside a chat, that one screen decides whether I get a user, and it never drops anyone on a dashboard.

The free plan caps what the assistant can change and never what it can read. Anyone can always ask what they have. Someone who uses the app every week hits the cap, and that's the person most likely to pay.

Every email points back into the chat with a prompt already filled in. Claude and ChatGPT both accept one in the URL.

I track AI answers the way people track search rankings. A weekly job asks the answer engines my buyers' questions, and when one gets something wrong about the product, I fix the page behind it.

The assistants file their own bug reports. They can flag a tool that failed or confused them, and scheduled Claude Code sessions fix what they can.

## What I'm keeping

The pricing and limits, the trial and its emails, which directories moved the needle and what each one asks for, and the routines that keep improving the product on their own.

If you're building something like this and want to trade notes, [book a chat](https://calendar.app.google/yYSHV4KQ4zJsxkdt5).
