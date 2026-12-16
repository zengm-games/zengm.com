---
layout: post
title: Better AI logic for avoiding two good QBs on the same team
date: 2026-12-15
tags:
  - post
  - AI
  - Football
  - Trades
---

Despite what some may think, the FBGM AI already makes some effort to avoid signing 2 good QBs. When making draft picks or free agent signings, it bases the decision not on "how good is this player" but "how much does this player improve my team". That avoids many cases of acquiring 2 good QBs. Although still it will sometimes happen... since QB is such an important position, backup QB is still somewhat important. Or, maybe you have a 70 ovr QB and can now sign a 72 ovr QB, that +2 difference in ovr could be the biggest improvement a team can make. In real life, these situations happen too, and teams do not always have perfectly balanced rosters all the time.

<!--more-->

Additionally, there are other situations where the AI does not account for depth. When re-signing players, it just looks at how good a player is. My concern was that I don't want the AI to just let a good player walk for nothing. And when making trades it also does not account for depth. My concern there was that I don't want the AI to give up good players for very cheap, instead they would need some complex logic that combines "what the player is worth to my team" and "what the player is worth to another team".

Another problem is the other side of re-signing logic. Teams can choose to re-sign or not, but players also get a choice. In Basketball GM, playing time influences player mood, so if you bench a star they are more likely to refuse to re-sign. In FBGM that logic does not exist, so a good player will happily re-sign after riding the bench all year.

So in the preceding three paragraphs I described many ways in which teams can wind up with 2 good QBs. Which of those actually matters the most in practice? Turns out, a lot of them! But broadly they fit into two categories, which happen about equally often:

1. Team has the opportunity (trade, free agency, or draft) to get a better QB, even though they already have a good one. Currently they keep the old QB as a backup.

2. Team with a good QB acquires a young QB with potential (usually through the draft) and at some point he improves so that now there are 2 good QBs.

Those two categories are also things that happen in real life, I'm sure you can think of situations like that from past seasons.

The difference is, what happens after the 2 good QBs are both under contract by the same team? There are some famous cases where they both hang around for a while, but usually what happens is one of them is traded away.

This means that unfortunately, the solution must be in the trade system. Which is really tricky to balance. I wish it could be as simple as "accept the trade if it improves both teams" but that would be very exploitable by the user! Like you could find any team with a good backup QB, make them some offer of a lesser player that fits in better on their depth chart, and you'd get a good QB for cheap.

Instead, I made two changes. First, when searching for AI-AI trades, it preferentially tries to include good players buried on the depth chart, like good backup QBs. That results in more good backup QBs being traded. Then, to prevent them from just becoming backups on the new team, the AI adjusts _incoming_ players based on the depth chart, but not outgoing players. In other words, a team is not willing to just trade away a good backup for cheap. But they are less willing to accept a player who doesn't fit on their depth chart.

In total, those two trade changes decreased by 50% the number of "good backup QBs" (defined as "backup QBs better than the average starting QB").

The remaining good backup QBs tend to be marginal. Like maybe he is slightly better than the median starting QBs, but he's 32 years old so other teams with higher potential young QBs aren't going to trade much for him.

I've been talking about QBs in football, because that's where this problem is most important. Like signing two great OL is not as much of a problem, both can play. Similar logic could apply to other sports too. For basketball and baseball I skipped it because positions matter less so it's not worth slowing down trades. For hockey it matters a bit for goalies. Not as much as QB, because your backup goalie does play, but I did find that AI teams were able to improve their rosters a bit by more actively looking to trade a really good backup goalie.

A related effect you might notice from this is that there tend to be more AI-AI trades. That is just an unintentional byproduct of how it picks players to aggressively shop - somehow that makes it more likely to find successful trades.
