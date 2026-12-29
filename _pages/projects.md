---
layout: page
title: Projects
permalink: /projects/
description: A collection of course projects, personal experiments, and learning notes.
nav: true
nav_order: 3
display_categories: [Course Projects, Other Projects]
---

<link rel="stylesheet" href="{{ '/assets/css/showcase.css' | relative_url }}">
{% for category in page.display_categories %}
<section class="project-showcase">
  <div class="project-section-heading"><h2>{{ category }}</h2></div>
  <div class="project-showcase-grid">
    {% assign projects = site.projects | where: "category", category | sort: "importance" %}
    {% for project in projects %}
    <article class="project-entry" id="{{ project.slug }}">
      {% if project.video %}
      <div class="project-image">
        {% if project.video_left and project.video_right %}
        <div class="video-labels"><strong>{{ project.video_left }}</strong><strong>{{ project.video_right }}</strong></div>
        {% endif %}
        <video src="{{ project.video }}" poster="{{ project.poster }}" aria-label="{{ project.video_label | escape }}" autoplay muted loop playsinline controls></video>
      </div>
      {% elsif project.img %}
      <a class="project-image" href="{{ project.url | relative_url }}">
        <img src="{{ project.img | relative_url }}" alt="{{ project.img_alt | default: project.title | escape }}" loading="lazy">
      </a>
      {% endif %}
      <div class="project-entry-body">
        <p class="project-category">{{ project.description }}</p>
        <h3><a href="{{ project.url | relative_url }}">{{ project.title }}</a></h3>
        {% if project.summary %}<p class="project-summary">{{ project.summary }}</p>{% endif %}
        {% if project.period %}<p class="project-date">{{ project.period }}</p>{% endif %}
        {% if project.resources %}
        <div class="project-actions">
          {% for resource in project.resources %}
          <a href="{{ resource.url | relative_url }}">{{ resource.label }}</a>
          {% endfor %}
        </div>
        {% endif %}
      </div>
    </article>
    {% endfor %}
  </div>
</section>
{% endfor %}
