---
layout: page
title: "CRAFT: Leveraging Critic Representations for Action Chunk Generation in Contrastive Reinforcement Learning"
description: Robot Learning and Perception
importance: -2
category: Course Projects
video: https://gaga999.github.io/CRAFT/static/videos/pairs/puzzle_3x3_play_5.mp4
poster: https://gaga999.github.io/CRAFT/static/videos/pairs/puzzle_3x3_play_5.jpg
video_left: Action (baseline)
video_right: Latent (our method)
video_label: Puzzle 3×3 Play, with Action on the left and Latent on the right
period: Nov. 2026 ~ Dec. 2026
summary: This project investigates how learned action representations improve goal-conditioned offline
  reinforcement learning. We explore the advantages of latent-space policies over direct action-space
  policies, focusing on the roles of contrastive RL representations and learned action priors.
resources:
- label: Project Website
  url: https://gaga999.github.io/CRAFT/
---

{{ page.period }}

{{ page.summary }}

<link rel="stylesheet" href="{{ '/assets/css/showcase.css' | relative_url }}">
<div class="video-labels"><strong>{{ page.video_left }}</strong><strong>{{ page.video_right }}</strong></div>
<video width="100%" src="{{ page.video }}" poster="{{ page.poster }}" aria-label="{{ page.video_label }}" muted loop playsinline controls></video>

[{{ page.resources.first.label }}]({{ page.resources.first.url }})
