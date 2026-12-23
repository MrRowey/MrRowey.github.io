---
layout: default
title: Technical Support & Personal Projects
description: Josh Rowey is a UK-based technical support engineer, open source contributor and home lab enthusiast.
---

<section class="hero portfolio-hero">
  <div class="container hero-layout">
    <div class="hero-content">
      <p class="eyebrow">Technical Support Engineer · United Kingdom</p>
      <h1>Hi, I'm Josh Rowey.</h1>
      <p class="hero-subtitle">Solving technical problems.<br>Building useful software.</p>
      <p class="hero-description">I work in technical support escalations at Neat Technology, with a background in educational IT, open source development and self-hosted infrastructure.</p>
      <div class="hero-buttons">
        <a href="{{ '/projects/' | relative_url }}" class="btn btn-primary">Explore my projects</a>
        <a href="{{ '/cv.html' | relative_url }}" class="btn btn-outline">View my CV</a>
      </div>
    </div>
    <div class="hero-panel">
      <img src="{{ '/assets/images/bannerImage.png' | relative_url }}" alt="" class="portfolio-banner">
      <div class="hero-panel-body">
        <p><strong>What I work with</strong></p>
        <ul class="project-stack">
          <li>Technical support</li><li>Proxmox</li><li>Networking</li><li>Open source</li>
        </ul>
        <a href="https://github.com/MrRowey">GitHub profile <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </div>
</section>

<section class="section" id="about">
  <div class="container about-layout">
    <div>
      <h2>About me</h2>
      <p>I hold a BSc in Computing and Information Technology from the University of Derby. My background spans school IT support, troubleshooting, infrastructure management and collaborative open source development.</p>
      <p>Outside work, I enjoy experimenting with my home lab and building software that solves everyday problems. I previously contributed to Forged Alliance Forever, collaborating with an international community on web and gameplay improvements.</p>
    </div>
    <div class="card current-focus">
      <h3>Currently</h3>
      <ul>
        <li>Technical support escalations at Neat Technology</li>
        <li>Personal software and self-hosted projects</li>
        <li>Continuing to develop my networking skills</li>
      </ul>
    </div>
  </div>
</section>

<section class="section" id="projects">
  <div class="container">
    <div class="section-heading"><h2>Selected projects</h2><a href="{{ '/projects/' | relative_url }}">All projects →</a></div>
    <div class="grid portfolio-grid">
      {% assign featured = site.data.projects | where: 'featured', true %}
      {% for project in featured %}
        {% include project-card.html project=project %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="section" id="homelab">
  <div class="container">
    <h2>Home lab</h2>
    <p>My personal environment for experimenting with infrastructure, service deployment and networking.</p>
    <div class="grid portfolio-grid">
      <article class="card"><h3>Virtualisation</h3><p>Compact Proxmox hosts, Linux containers and virtual machines.</p></article>
      <article class="card"><h3>Self-hosted services</h3><p>Media services, reverse proxies, service monitoring and local development tooling.</p></article>
      <article class="card"><h3>Networking</h3><p>DNS, service access and practical troubleshooting in a controlled lab environment.</p></article>
    </div>
  </div>
</section>

<section class="section" id="skills">
  <div class="container">
    <h2>Skills &amp; experience</h2>
    <div class="grid portfolio-grid">
      <article class="card"><h3>Support</h3><p>Technical troubleshooting, escalation handling, documentation and user support.</p></article>
      <article class="card"><h3>Infrastructure</h3><p>Windows Server, Active Directory, Proxmox, Linux, DNS and networking.</p></article>
      <article class="card"><h3>Development</h3><p>Git, GitHub, web development, PowerShell and collaborative open source projects.</p></article>
    </div>
  </div>
</section>

<section class="section" id="certifications">
  <div class="container">
    <h2>Education &amp; credentials</h2>
    <div class="grid portfolio-grid">
      <article class="card"><h3>BSc Computing &amp; IT</h3><p>University of Derby · 2:1</p><a href="{{ '/cv.html' | relative_url }}">View education history</a></article>
      <article class="card credential-card"><img src="{{ '/assets/images/badges/cybersecurity.png' | relative_url }}" alt="" loading="lazy" width="72" height="72"><h3>Introduction to Cybersecurity</h3><p>Cisco</p><a href="https://www.credly.com/badges/b768f2f8-8566-419b-a064-f161e6d79817/public_url">Verify credential</a></article>
      <article class="card credential-card"><img src="{{ '/assets/images/badges/hardware-basics.png' | relative_url }}" alt="" loading="lazy" width="72" height="72"><h3>Computer Hardware Basics</h3><p>Cisco</p><a href="https://www.credly.com/badges/1c343d58-4c9d-4b19-bb64-75e515dadf15/public_url">Verify credential</a></article>
    </div>
  </div>
</section>

<section class="section" id="testimonials">
  <div class="container">
    <h2>Recommendation</h2>
    <blockquote><p>“Very dedicated and knowledgeable lead of his school's IT team.”</p><cite>Bruno Reddy OBE — Creator of Times Tables Rock Stars &amp; NumBots</cite></blockquote>
  </div>
</section>

{% if site.posts.size > 0 %}
<section class="section">
  <div class="container">
    <div class="section-heading"><h2>Latest writing</h2><a href="{{ '/blog.html' | relative_url }}">All posts →</a></div>
    {% assign latest = site.posts.first %}
    <article class="card"><time datetime="{{ latest.date | date_to_xmlschema }}">{{ latest.date | date: "%d %B %Y" }}</time><h3><a href="{{ latest.url | relative_url }}">{{ latest.title }}</a></h3><p>{{ latest.excerpt | strip_html | truncatewords: 32 }}</p></article>
  </div>
</section>
{% endif %}

<section class="section" id="contact">
  <div class="container contact-cta"><h2>Let's connect</h2><p>Interested in my work or an open source collaboration?</p><a class="btn btn-primary" href="{{ '/contact.html' | relative_url }}">Get in touch</a></div>
</section>
