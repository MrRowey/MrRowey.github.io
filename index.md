---
layout: default
title: Technical Support & Personal Projects
description: Josh Rowey is a UK-based technical support engineer, hobbyist software developer and home lab enthusiast.
---

<section class="hero portfolio-hero">
  <div class="container hero-layout">
    <div class="hero-content">
      <p class="hero-role">Technical Support Engineer · UK</p>
      <h1>Hi, I'm Josh<span class="hero-name-accent"> Rowey.</span></h1>
      <p class="hero-subtitle">Solving technical problems.<br>Building useful software.</p>
      <p class="hero-description">I work in technical support escalations at Neat, and build personal software and self-hosted infrastructure outside work.</p>
      <div class="hero-buttons">
        <a href="{{ '/projects/' | relative_url }}" class="btn btn-primary">Explore my projects <span aria-hidden="true">→</span></a>
        <a href="{{ '/cv.html' | relative_url }}" class="btn btn-outline">View my CV</a>
      </div>
      <div class="hero-social"><a href="https://github.com/MrRowey"><i class="fa-brands fa-github" aria-hidden="true"></i> GitHub</a><a href="https://www.linkedin.com/in/josh-row-938394255/"><i class="fa-brands fa-linkedin" aria-hidden="true"></i> LinkedIn</a></div>
    </div>
    <figure class="hero-visual">
      <img src="{{ '/assets/images/engineering-hero.webp' | relative_url }}" alt="" width="960" height="720" fetchpriority="high">
      <figcaption>Illustrative home lab hardware</figcaption>
    </figure>
  </div>
</section>

<section class="section" id="projects">
  <div class="container">
    <div class="section-heading"><div><h2>Selected projects</h2><p>Practical applications built for everyday problems.</p></div><a class="text-link" href="{{ '/projects/' | relative_url }}">All projects <span aria-hidden="true">→</span></a></div>
    <div class="grid portfolio-grid">
      {% assign featured = site.data.projects | where: 'featured', true %}
      {% for project in featured %}
        {% include project-card.html project=project %}
      {% endfor %}
    </div>
  </div>
</section>

<section class="section section-alt" id="homelab">
  <div class="container lab-layout">
    <div class="lab-intro">
      <p class="eyebrow">Personal infrastructure</p>
      <h2>AstraCore</h2>
      <p>A home lab for exploring local-first computing, self-hosting and infrastructure. I use it to run services, test ideas and learn through hands-on experimentation.</p>
      <a class="text-link" href="https://astracore.me">Visit AstraCore <span aria-hidden="true">↗</span></a>
    </div>
    <div class="lab-services">
      <article class="lab-service"><span class="service-icon"><i class="fa-solid fa-server" aria-hidden="true"></i></span><div><h3>Virtualisation</h3><p>Proxmox, Linux containers and virtual machines.</p></div></article>
      <article class="lab-service"><span class="service-icon"><i class="fa-solid fa-cubes" aria-hidden="true"></i></span><div><h3>Self-hosted services</h3><p>Media, reverse proxies, monitoring and development tools.</p></div></article>
      <article class="lab-service"><span class="service-icon"><i class="fa-solid fa-network-wired" aria-hidden="true"></i></span><div><h3>Networking</h3><p>DNS, service access and practical troubleshooting.</p></div></article>
    </div>
  </div>
</section>

<section class="section" id="about">
  <div class="container about-layout">
    <div>
      <h2>About me</h2>
      <p>I’m an IT professional and hobbyist developer with a BSc in Computing and IT from the University of Derby. My background spans school IT support, technical troubleshooting and open source development.</p>
      <p>Outside work, I enjoy spending time with my family, exploring the outdoors and tinkering with software and my home lab. I previously contributed to Forged Alliance Forever, collaborating with an international open source community.</p>
      <a class="text-link" href="{{ '/cv.html' | relative_url }}">More about my experience <span aria-hidden="true">→</span></a>
    </div>
    <div class="skills-panel" id="skills">
      <h2>What I work with</h2>
      <div class="skill-group"><h3>Technical support</h3><ul class="project-stack"><li>Escalations</li><li>Troubleshooting</li><li>Documentation</li></ul></div>
      <div class="skill-group"><h3>Infrastructure</h3><ul class="project-stack"><li>Proxmox</li><li>Linux</li><li>DNS</li><li>Networking</li></ul></div>
      <div class="skill-group"><h3>Development</h3><ul class="project-stack"><li>Git</li><li>GitHub</li><li>Web development</li><li>PowerShell</li></ul></div>
    </div>
  </div>
</section>

<section class="section section-alt" id="certifications">
  <div class="container">
    <div class="section-heading"><div><h2>Education &amp; credentials</h2><p>Formal education and continued professional development.</p></div><a class="text-link" href="{{ '/cv.html' | relative_url }}#education">Education history <span aria-hidden="true">→</span></a></div>
    <div class="credential-list">
      <article class="credential-item"><span class="credential-icon"><i class="fa-solid fa-graduation-cap" aria-hidden="true"></i></span><div><h3>BSc Computing &amp; IT</h3><p>University of Derby · 2:1</p></div></article>
      <article class="credential-item"><img src="{{ '/assets/images/badges/cybersecurity.png' | relative_url }}" alt="" loading="lazy" width="64" height="64"><div><h3>Introduction to Cybersecurity</h3><p>Cisco · <a href="https://www.credly.com/badges/b768f2f8-8566-419b-a064-f161e6d79817/public_url">Verify</a></p></div></article>
      <article class="credential-item"><img src="{{ '/assets/images/badges/hardware-basics.png' | relative_url }}" alt="" loading="lazy" width="64" height="64"><div><h3>Computer Hardware Basics</h3><p>Cisco · <a href="https://www.credly.com/badges/1c343d58-4c9d-4b19-bb64-75e515dadf15/public_url">Verify</a></p></div></article>
    </div>
  </div>
</section>

<section class="section">
  <div class="container writing-review">
    {% if site.posts.size > 0 %}
    <div>
      <div class="section-heading"><h2>Latest writing</h2><a class="text-link" href="{{ '/blog.html' | relative_url }}">All posts <span aria-hidden="true">→</span></a></div>
      {% assign latest = site.posts.first %}
      <article class="writing-card"><time datetime="{{ latest.date | date_to_xmlschema }}">{{ latest.date | date: "%d %B %Y" }}</time><h3><a href="{{ latest.url | relative_url }}">{{ latest.title }}</a></h3><p>{{ latest.excerpt | strip_html | truncatewords: 30 }}</p><a class="text-link" href="{{ latest.url | relative_url }}">Read article <span aria-hidden="true">→</span></a></article>
    </div>
    {% endif %}
    <div id="testimonials" class="recommendation">
      <h2>Recommendation</h2>
      <blockquote><p>“Very dedicated and knowledgeable lead of his school's IT team.”</p><cite>Bruno Reddy OBE<br><span>Creator of Times Tables Rock Stars &amp; NumBots</span></cite></blockquote>
    </div>
  </div>
</section>

<section class="section contact-strip" id="contact">
  <div class="container contact-cta"><div><h2>Let's connect.</h2><p>Interested in my work or an open source collaboration?</p></div><a class="btn btn-primary" href="{{ '/contact.html' | relative_url }}">Get in touch <span aria-hidden="true">→</span></a></div>
</section>
