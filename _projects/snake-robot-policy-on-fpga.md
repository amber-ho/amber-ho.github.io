---
layout: page
title: "Snake Robot Policy on FPGA"
description: Digital Circuit
importance: 0
category: Course Projects
img: assets/img/arena.png
img_alt: Snake robot arena
period: Nov. 2026 ~ Dec. 2026
summary: We built an eight-joint snake robot that uses camera feedback to navigate a maze. We trained
  a locomotion policy in MuJoCo using reinforcement learning, then distilled it into a lookup table
  controller. An FPGA tracks the robot, runs the controller, and updates all eight servos.
resources:
- label: GitHub
  url: https://github.com/DamnCodexLab/SlitheRLearning
---

{{ page.period }}

{{ page.summary }}

<img src="{{ page.img | relative_url }}" alt="{{ page.img_alt }}" style="width: 100%; height: auto;">

[{{ page.resources.first.label }}]({{ page.resources.first.url }})
