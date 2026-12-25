---
layout: page
title: Turkish Ice Cream Machine
description: MakeNTU (Makerathon)
importance: 4
category: Other Projects
img: assets/img/make_partner.jpg
period: May. 2026
summary: We built a playful Turkish ice cream machine for MakeNTU, combining mechanism design, hardware
  control, and a lot of hands-on debugging to bring the classic teasing ice cream experience to life.
  In this Makerathon competition, we won the Best Maker Award! Thanks a lot to my teammates for all
  the hardworks and the collaboration!
resources:
- label: GitHub
  url: https://github.com/work-tomorrow/turkish-ice-cream
---

{{ page.period }}

{{ page.summary }}

{% include figure.liquid path=page.img alt=page.title class="img-fluid" %}

{% for resource in page.resources %}[{{ resource.label }}]({{ resource.url | relative_url }}){% unless forloop.last %} · {% endunless %}{% endfor %}
