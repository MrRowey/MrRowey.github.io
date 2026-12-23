---
layout: default
title: Blog
description: Notes on technical support, open source development and home lab projects.
permalink: /blog.html
---

<section class="portfolio-page-header"><div class="container page-header-inner"><div><h1>Blog</h1><p>Notes on technology, projects and things I've learned along the way.</p></div><a class="btn btn-outline" href="{{ '/feed.xml' | relative_url }}"><i class="fa-solid fa-rss" aria-hidden="true"></i> Subscribe via RSS</a></div></section>
<section class="section">
  <div class="container blog-feed">
    {% for post in site.posts %}
      <article class="card blog-entry">
        <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%d %B %Y" }}</time>
        <h2><a href="{{ post.url | relative_url }}">{{ post.title | escape }}</a></h2>
        <p>{{ post.excerpt | strip_html | truncatewords: 45 }}</p>
        <ul class="project-stack" aria-label="Topics">{% for tag in post.tags %}<li>{{ tag | replace: '-', ' ' | escape }}</li>{% endfor %}</ul>
        <a class="text-link" href="{{ post.url | relative_url }}">Read article <span aria-hidden="true">→</span></a>
      </article>
    {% else %}
      <p>No posts have been published yet.</p>
    {% endfor %}
  </div>
</section>
