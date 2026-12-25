---
layout: page
title: RecoveryDAgger
description: Reinforcement Learning
importance: 1
category: Course Projects
img: assets/img/archi.png
period: Sep. 2025 ~ Dec. 2025
summary: In this project, we built RecoveryDAgger, a query-efficient imitation learning method that
  helps agents recover from risky or unfamiliar states before asking an expert for help. Starting
  from DAgger, we added a recovery policy with ensemble Q-networks and tested it in Gymnasium PointMaze.
resources:
- label: Report
  url: /assets/pdf/DAgger.pdf
- label: GitHub
  url: https://github.com/NTU-RL2025-02/RecoveryDAgger
---

{{ page.period }}

{{ page.summary }}

{% include figure.liquid path=page.img alt=page.title class="img-fluid" %}

{% for resource in page.resources %}[{{ resource.label }}]({{ resource.url | relative_url }}){% unless forloop.last %} · {% endunless %}{% endfor %}
