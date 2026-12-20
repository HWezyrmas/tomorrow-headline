---
number: 11
date: 2027-02
title: The free Apple Watch that was really a credit check
dek: How I tried to fix a postpaid offer by moving the risk instead of cutting the price, and why the last click decides everything.
tags: [Telecom, Product, Go to market]
cover: cover.webp
coverAlt: A neon rooftop billboard showing a smartphone and a smartwatch under a price tag, with a credit card sliding into its side like a key
thumb: thumb.webp
draft: true

signal:
  title: "I didn't cut the price. I moved the risk."
  rail: The offer that never launched
  image: story.webp
  imageAlt: A friendly robot behind a bank counter hands a glowing smartwatch to a customer, under a credit card with a shield and a tick
  caption: Illustration for this month's story

oneNumber:
  value: "25 JD"
  text: "The monthly price of an iPhone 16 in the offer as designed, paid to the customer's bank. Below any other retailer in the market at the time."
  source: From the campaign brief I wrote
  rail: "25 JD, and who was really paying"

build:
  rail: What I made with Claude this month
  items:
    - { kind: This magazine, name: The Tomorrow Headline, text: "A masthead that assembles itself when the page loads, and a strip where my head turns slowly while the icons shuffle.", status: Live }
    - { kind: Title sequence, name: hamzasein.com intro, text: "A 15 second ident made from 148 pictograms and my own head, cut like a TV title sequence.", status: In progress }

next:
  title: "Placeholder: next month's headline"

pauses:
  - { statement: The cheapest price is rarely the strongest offer., question: Where in your product is someone else already measuring the risk you are paying for? }
  - { statement: An offer is only as good as its last click., question: "Who owns your checkout, and do they know the whole campaign depends on it?" }
---

The operator I worked for had one of the smallest <term def="A mobile plan you pay for after you use it, with a monthly bill and a contract, instead of topping up in advance.">postpaid</term> voice bases in its market. Our CEO was ready to put a very large investment behind our partnership with Apple, on one condition. We had to come back with a value proposition the market would actually believe.

<curiosity>If a phone deal gives away a free Apple Watch, who is really paying for it?</curiosity>

The usual move in telecom is to discount harder. A bigger subsidy, a cheaper phone, a louder billboard. I went the other way.

## What the customer saw

If you held a credit card from one of three partner banks, you could buy an iPhone 16 from our eShop on your bank's instalment plan. In return you got:

- The iPhone 16 from 25 JD a month, paid to your bank. No other retailer in the market could match that price.
- A free case and a free charger, since iPhones no longer come with a power adapter in the box.
- A premium postpaid line, free for six months, with plenty of data, minutes and SMS.
- A streaming subscription, free for six months.
- A free Apple Watch in month seven, once you paid your first bill on the line.

The headline was simple: "It never happened before. iPhone 16, 25 JD a month." Social media and outdoor carried the hook. The offer page on the eShop explained the rest.

## The real problem was risk, not price

Every postpaid line comes with a <term def="The part of a phone's price the operator pays for you, in exchange for you staying on a monthly plan.">device subsidy</term>. You pick a phone and the operator covers part of it. Finance protects that subsidy by booking a <term def="Money a business expects never to collect, because some customers stop paying. It is counted as a cost before it happens.">bad debt</term> cost against every line in the business case, because some customers stop paying.

That cost was the biggest hurdle. So I didn't try to make the subsidy cheaper. I tried to make the customer less risky.

First, the bank carries the phone. The customer pays by credit card on instalments, and the bank pays us up front. The device never sits with us as a debt.

Second, the bank tells us who is a safe bet. After six months, each bank sent us a rating score for these customers, built only for this campaign. No payment history changed hands, just the score, and customers agreed to it when they bought: the terms and conditions said we would exchange information with their bank. A customer who scores well after six months of instalments is a very different risk from a stranger walking into a shop.

That is what the Apple Watch really was. Not a gift on day one, but the line's subsidy, unlocked in month seven for people who had already proven they pay. We could release it without recording a bad debt on the postpaid business case.

<pullquote>I didn't make the subsidy cheaper. I moved the risk to the party that already measures it.</pullquote>

## Four partners, one checkout

An offer like this only works if buying it feels simple. Behind the scenes it took four parties.

- **The banks:** instalment plans on their cards, and the campaign rating score after six months.
- **Our <term def="The service that takes a card payment on a website and talks to the customer's bank.">payment gateway</term>:** a <term def="Paying for something in monthly instalments, chosen right at checkout instead of upfront.">buy now, pay later</term> journey inside our own checkout. You type your card number, the gateway recognises your bank, asks it which instalment plans you have, and shows them right there on the page.
- **Apple's authorised distributor:** I pitched them the campaign, and they gave us a discount on the iPhones plus the free accessories.
- **Our own teams:** finance for the business case, development for the eShop journey.

## Where it broke

I left the company before the campaign went live, and I don't think it launched the way I designed it.

Two things worked against it. As launch got closer, more and more senior voices stepped in with their own ideas, and the concept kept shifting. And the development team struggled to build the journey the way I had specified it.

That second one is the one that hurts. The checkout is where the funnel turns into action. Every billboard, every post and every landing page exists to get someone to that one moment. If that moment is slow, confusing or broken, everything before it is wasted.

## What I took from it

- **The cheapest price isn't always the strongest offer.** Taking the risk out can be worth more than taking money off.
- **The last click is the product.** Treat checkout as part of the offer, not as an IT ticket.
- **A complex offer needs a simple door.** Four partners and a month-seven reward is a lot to explain. The page has to make it feel like one easy deal.
