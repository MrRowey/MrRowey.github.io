---
layout: default
title: Projects
description: Selected software, open source and infrastructure projects by Josh Rowey.
permalink: /projects/
---

<section class="portfolio-page-header">
  <div class="container page-header-inner">
    <div><h1>Projects</h1><p>Personal software, open source contributions and experiments.</p></div>
    <a class="btn btn-outline" href="https://github.com/MrRowey?tab=repositories"><i class="fa-brands fa-github" aria-hidden="true"></i> All repositories <span aria-hidden="true">↗</span></a>
  </div>
</section>
<section class="section">
  <div class="container">
    <h2>Personal software</h2>
    <div class="grid portfolio-grid">
      {% assign featured = site.data.projects | where: 'featured', true %}
      {% for project in featured %}{% include project-card.html project=project %}{% endfor %}
    </div>
  </div>
</section>
<section class="section section-alt">
  <div class="container">
    <h2>Earlier open source work</h2>
    <div class="grid portfolio-grid history-grid">
      {% assign past = site.data.projects | where: 'featured', false %}
      {% for project in past %}{% include project-card.html project=project %}{% endfor %}
    </div>
  </div>
</section>
<section class="section">
  <div class="container contact-cta"><div><h2>AstraCore home lab</h2><p>My self-hosted lab is a place to practise virtualisation, networking and service management.</p></div><a class="btn btn-outline" href="{{ '/' | relative_url }}#homelab">Explore home lab <span aria-hidden="true">→</span></a></div>
</section>
