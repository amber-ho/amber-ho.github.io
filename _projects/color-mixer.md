---
layout: page
title: Color Mixer
description: Cornerstone EECS Design and Implementation
importance: 2
category: Course Projects
img: assets/img/color.png
period: Feb. 2025 ~ Jun. 2025
summary: We built a smart Color Mixer that turns digital or scanned colors into real paint. Powered
  by Mixbox + Kubelka–Munk models, it automatically mixes the target color while the UI monitors
  the machine’s current status for a smoother experience. It was my first project in NTUEE, and it
  opens my eyes to the world of getting things done with hardware and software.
resources:
- label: Poster
  url: /assets/pdf/colormixer.pdf
- label: GitHub
  url: https://github.com/AaronWu-train/color-mixer
---

{{ page.period }}

{{ page.summary }}

{% include figure.liquid path=page.img alt=page.title class="img-fluid" %}

{% for resource in page.resources %}[{{ resource.label }}]({{ resource.url | relative_url }}){% unless forloop.last %} · {% endunless %}{% endfor %}
