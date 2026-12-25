---
layout: page
permalink: /publications/
title: Publications
nav: true
nav_order: 2
---

<!-- _pages/publications.md -->

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<link rel="stylesheet" href="{{ '/assets/css/selected-publications.css' | relative_url }}">
<div class="publications selected-publications">

{% bibliography %}

</div>

<script src="{{ '/assets/js/publication-captions.js' | relative_url }}"></script>
