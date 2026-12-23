---
layout: default
title: Projects
description: Selected software, open source and infrastructure projects by Josh Rowey.
permalink: /projects/
---

<section class="portfolio-page-header">
  <div class="container">
    <h1>Projects</h1>
    <p>Personal software, open source contributions and experiments.</p>
  </div>
</section>
<section class="section">
  <div class="container">
    <div class="grid portfolio-grid">
      {% for project in site.data.projects %}{% include project-card.html project=project %}{% endfor %}
    </div>
    <p class="portfolio-more"><a href="https://github.com/MrRowey?tab=repositories">Browse my GitHub repositories →</a></p>
    <h2>Infrastructure &amp; home lab</h2>
    <p>My self-hosted lab is a place to practise virtualisation, networking and service management.</p>
    <a href="{{ '/' | relative_url }}#homelab">Explore my home lab →</a>
  </div>
</section>
