---
layout: default
title: 'Blog - Josh Rowey'
description: 'Insights on educational technology, open source development, home lab projects, and IT solutions for primary schools.'
---

<!-- Blog Header -->
<section class="hero-small">
  <div class="container">
    <div class="hero-content">
      <h1><i class="fas fa-blog icon-header"></i> Development Blog</h1>
      <p class="hero-subtitle">Insights on educational technology, open source development, and IT solutions</p>
      <p class="hero-description">
        Sharing my experiences as an ICT Technician, documenting home lab projects, 
        and exploring the intersection of technology and education.
      </p>
    </div>
  </div>
</section>

<main class="section blog-section">
  <div class="container">
    
    <!-- Blog Categories -->
    <div class="blog-categories">
      <h3>Browse by Topic</h3>
      <div class="category-tags">
        <a href="#" class="category-tag active" data-category="all">All Posts</a>
        <a href="#" class="category-tag" data-category="education">Education Tech</a>
        <a href="#" class="category-tag" data-category="homelab">Home Lab</a>
        <a href="#" class="category-tag" data-category="opensource">Open Source</a>
        <a href="#" class="category-tag" data-category="tutorials">Tutorials</a>
      </div>
    </div>
    
    <h2 class="section-title">Latest Posts</h2>

    {% if site.posts != empty %}
      <div class="blog-list">
        {% for post in site.posts %}
          <article class="blog-post" itemscope itemtype="http://schema.org/BlogPosting">
            <header>
              <h3 class="blog-post-title" itemprop="headline">
                <a href="{{ post.url | relative_url }}" itemprop="url">{{ post.title }}</a>
              </h3>
              <time datetime="{{ post.date | date_to_xmlschema }}" class="post-date" itemprop="datePublished">
                {{ post.date | date: "%B %d, %Y" }}
              </time>
            </header>
            <section class="post-excerpt" itemprop="description">
              {{ post.excerpt | strip_html | truncatewords: 30 }}
            </section>
            <a href="{{ post.url | relative_url }}" class="read-more" aria-label="Read full post titled {{ post.title }}">
              Read More &rarr;
            </a>
          </article>
        {% endfor %}
      </div>

      {% if paginator.total_pages > 1 %}
        <nav class="pagination" role="navigation" aria-label="Pagination">
          {% if paginator.previous_page %}
            <a href="{{ paginator.previous_page_path | relative_url }}" class="pagination-prev">← Newer Posts</a>
          {% else %}
            <span class="pagination-prev disabled">← Newer Posts</span>
          {% endif %}

          <span class="pagination-page">Page {{ paginator.page }} of {{ paginator.total_pages }}</span>

          {% if paginator.next_page %}
            <a href="{{ paginator.next_page_path | relative_url }}" class="pagination-next">Older Posts →</a>
          {% else %}
            <span class="pagination-next disabled">Older Posts →</span>
          {% endif %}
        </nav>
      {% endif %}

    {% else %}
      <!-- Empty State -->
      <div class="empty-state">
        <div class="empty-state-content">
          <i class="fas fa-edit empty-state-icon"></i>
          <h3>Blog Coming Soon!</h3>
          <p>I'm working on some exciting content about:</p>
          <ul class="coming-soon-topics">
            <li><i class="fas fa-school"></i> Educational Technology Best Practices</li>
            <li><i class="fas fa-server"></i> Home Lab Setup and Management</li>
            <li><i class="fas fa-code-branch"></i> Open Source Contribution Stories</li>
            <li><i class="fas fa-tools"></i> IT Solutions for Primary Schools</li>
            <li><i class="fas fa-lightbulb"></i> Technology Innovation in Education</li>
          </ul>
          <p>Follow my journey as I share insights from 7+ years in educational technology!</p>
          <div class="coming-soon-actions">
            <a href="/contact" class="btn btn-primary">Get Notified</a>
            <a href="/" class="btn btn-outline">Explore My Work</a>
          </div>
        </div>
      </div>
    {% endif %}
    
    <!-- Blog Sidebar -->
    <aside class="blog-sidebar">
      <div class="sidebar-widget">
        <h3><i class="fas fa-user-circle"></i> About the Author</h3>
        <div class="author-card">
          <p>
            <strong>Josh Rowey</strong> is a Primary School ICT Technician with 7+ years of experience 
            supporting educational technology, contributing to open source projects, and building home lab solutions.
          </p>
          <div class="author-links">
            <a href="/cv" class="author-link">View CV</a>
            <a href="/contact" class="author-link">Contact</a>
          </div>
        </div>
      </div>
      
      <div class="sidebar-widget">
        <h3><i class="fas fa-tags"></i> Popular Topics</h3>
        <div class="topic-cloud">
          <span class="topic-tag">Jekyll</span>
          <span class="topic-tag">Proxmox</span>
          <span class="topic-tag">Education Tech</span>
          <span class="topic-tag">Open Source</span>
          <span class="topic-tag">Home Lab</span>
          <span class="topic-tag">IT Support</span>
          <span class="topic-tag">Automation</span>
        </div>
      </div>
      
      <div class="sidebar-widget">
        <h3><i class="fas fa-rss"></i> Stay Updated</h3>
        <p>Subscribe to get notified when new posts are published:</p>
        <div class="subscribe-options">
          <a href="/feed.xml" class="subscribe-link">
            <i class="fas fa-rss"></i> RSS Feed
          </a>
          <a href="https://github.com/MrRowey" class="subscribe-link">
            <i class="fab fa-github"></i> Follow on GitHub
          </a>
        </div>
      </div>
    </aside>
    
  </div>
</main>

<!-- Newsletter Signup -->
<section class="section newsletter-section">
  <div class="container">
    <div class="newsletter-content">
      <h2><i class="fas fa-envelope"></i> Never Miss a Post</h2>
      <p>Get insights on educational technology, home lab projects, and open source development delivered to your inbox.</p>
      <div class="newsletter-form">
        <p><em>Newsletter functionality coming soon! For now, follow me on GitHub or check back regularly for updates.</em></p>
        <div class="social-follow">
          <a href="https://github.com/MrRowey" class="social-link" target="_blank">
            <i class="fab fa-github"></i> Follow on GitHub
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
