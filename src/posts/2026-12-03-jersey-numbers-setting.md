---
layout: post
title: Jersey Numbers setting
date: 2026-12-03
tags:
  - post
  - Jersey Numbers
  - Settings
---

You can now customize how jersey numbers are selected. Previously it was hardcoded for each sport. But now you can change the probability different numbers are selected, you can use different sets of probabilities for different positions, and you can make it generate "jersey numbers" that are any text, not just normal numbers.

<!--more-->

Originally Basketball GM jersey numbers were generated based on real data - more popular numbers were more common.

With Football GM, it's a bit more complicated because football has [strict rules](https://www.youtube.com/watch?v=zeCtFkHQtEo) about jersey numbers at different positions. So for FBGM I made it select a valid jersey number by position, but I gave all valid jersey numbers the same probability. That worked fine at first.

With hockey and baseball, I implemented them the same as BBGM, although actually in real life those sports do have some patterns where players at different positions tend to choose different numbers even if there are no rigid rules like football.

Then, in 2021, [the NFL changed its jersey number rules](https://www.nfl.com/news/nfl-passes-rule-expanding-eligible-jersey-numbers) and allowed a lot more jersey numbers at different positions. But many of those new numbers were very rare. Like technically now WR can wear numbers in the 20s/30s/40s but that is very uncommon. But when I updated FBGM with the new rules, it was still picking jersey numbers with uniform probability, so the FBGM jersey numbers have been kind of weird for the past several years.

Well that is finally fixed! It now supports both position-specific numbers and different probabilities for those numbers _at the same time_. Astounding, I know. Sorry it took so long. But I feel like there's a lot of things I could say that about and still haven't done!

The main thing you'll notice is that FBGM jersey numbers look a lot more realistic, and hockey and baseball do too (pitchers and G/D have different probabilities now).

In addition, there is a setting to allow you to edit it at Tools > League Settings > Jersey Numbers. Do whatever you want there. You can even use non-numeric values, like if you want A-Z to be the "jersey letters" you can!

Another cool jersey number feature that has existed for a while but now will become more noticeable as people cusotmize the settings is what happens when there are no jersey numbers available. In the past that happened only when there were tons of retired jersey numbers, which was rare. But now it's easy to do if you change the settings to have only a small set of valid numbers. In that case, it overflows and starts picking 3 digit numbers!
