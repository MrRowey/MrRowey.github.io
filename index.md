---
layout: default
title: 'Josh Rowey - ICT Technician & Tech Enthusiast'
description: 'Primary School ICT Technician with 7+ years experience. Open source contributor, home lab enthusiast, and technology educator based in the UK.'
---

<!-- Hero Section -->
<section class="hero">
  <div class="container">
    <div class="hero-content">
      <h1>Hi, I'm <span class="highlight">Josh Rowey</span></h1>
      <p class="hero-subtitle">Primary School ICT Technician | Tech Enthusiast | Open Source Contributor</p>
      <p class="hero-description">
        Passionate about using technology to enrich education and empower both students and teachers. 
        With 7+ years of hands-on experience and a BSc in Computing & IT from the University of Derby.
      </p>
      <div class="hero-buttons">
        <a href="#projects" class="btn btn-primary">View My Work</a>
        <a href="#contact" class="btn btn-outline">Get In Touch</a>
      </div>
    </div>
  </div>
</section>

<!-- About Me -->
<section class="section about-section fade-up" id="about">
  <div class="container">
    <h2><i class="fas fa-user icon-header"></i> About Me</h2>
    <p>
      Hi, I’m <strong>Josh</strong> — a Primary School ICT Technician with 7+ years of hands-on experience, passionate about using technology to enrich education and empower both students and teachers.
    </p>
    <p>
      I hold a BSc in Computing and Information Technology from the University of Derby, where I built a strong foundation in problem-solving, systems management, and IT innovation.
    </p>
    <p>
      <strong>Education-focused</strong> — I support multiple primary schools, maintaining and enhancing their IT environments for reliability and accessibility.
    </p>
    <p>
      <strong>Community Contributor</strong> — I have contributed to <strong>FAForever</strong>, an open-source gaming project, collaborating on development, user experience, and community tools.
    </p>
    <p>
      <strong>Family First</strong> — Proud dad and stepdad to two boys. We enjoy nature walks, spontaneous adventures, and cozy weekends with cinema nights.
    </p>
    <p>
      Whether I’m supporting teachers, building home tech projects, or helping improve gaming tools, I’m always exploring meaningful, creative ways to use technology.
    </p>
  </div>
</section>


<!-- Featured Projects Section -->
<section class="section" id="projects">
  <div class="container">
    <h2><i class="fas fa-star icon-header"></i> Featured Projects</h2>
    <p class="section-subtitle">Open source contributions and personal projects showcasing my technical expertise</p>

  <div class="grid">
  
    <div class="card">
      <h3><i class="fas fa-bullseye icon"></i> FAF Patchnotes Site</h3>
      <p>The Patchnotes site was the go-to platform for creating graphical balance changelogs, making it easier for the FAForever community to quickly understand the changes. Since the patchnotes are now automatically generated in the FA repository, and the manual work to create the patchnotes pages became too time-consuming, the site was phased out at the end of 2024.</p>
      <p>However, I still use the repository as a personal playground to test new skills and experiment with what I’ve learned.</p>
      <ul>
        <li><i class="fas fa-puzzle-piece icon"></i> Static version live and stable</li>
        <li><i class="fas fa-paint-brush icon"></i> Transitioning to a Jekyll-based UI</li>
        <li><i class="fas fa-play icon"></i> Repo still used as a testing ground for new ideas</li>
      </ul>
      <a href="https://github.com/MrRowey/FAF-Patchnotes-Site" target="_blank" rel="noopener noreferrer">View on GitHub</a>
    </div>

    <div class="card">
      <h3><i class="fas fa-newspaper icon"></i> FAF News Publisher (WPF)</h3>
      <p>A Windows desktop app created to streamline content publishing for the FAForever news team, making it easier for non-coders to create news posts without needing to know Visual Studio Code or GitHub.</p>
      <p>During development, we discovered an alternative solution to the problem, and as a result, the project has been publicly archived. However, this experience gave me valuable insights into OAuth authentication and how to work with it in real-world applications.</p>
      <ul>
        <li><i class="fas fa-tools icon"></i> Built with WPF and C#</li>
        <li><i class="fas fa-exchange-alt icon"></i> Simplified news creation for non-technical users</li>
        <li><i class="fas fa-lightbulb icon"></i> Gained experience working with OAuth authentication</li>
      </ul>
      <a href="https://github.com/MrRowey/FAF-News-Publisher-WPF" target="_blank" rel="noopener noreferrer">View on GitHub</a>
    </div>

  </div>
  </div>
</section>

<!-- Home Lab Projects Section -->
<section class="section" id="homelab">
  <div class="container">
    <h2><i class="fas fa-network-wired icon-header"></i> Home Lab Projects</h2>
    <p class="section-subtitle">Self-hosted solutions and infrastructure projects in my personal lab environment</p>
  <div class="grid">
    <div class="card">
      <h3><i class="fas fa-server icon"></i> Compact Proxmox Configuration</h3>
      <p>Lightweight virtualisation for a home lab setup.</p>
      <ul>
        <li><i class="fas fa-desktop icon"></i> Installed on compact hardware</li>
        <li><i class="fas fa-rocket icon"></i> Performance-optimised</li>
        <li><i class="fas fa-book icon"></i> Simplified home virtualisation</li>
      </ul>
    </div>
    <div class="card">
      <h3><i class="fas fa-globe icon"></i> Nginx Proxy Manager</h3>
      <p>Streamlined local network access with custom URLs.</p>
      <ul>
        <li><i class="fas fa-tools icon"></i> Deployed on Proxmox</li>
        <li><i class="fas fa-link icon"></i> Custom local service links</li>
        <li><i class="fas fa-project-diagram icon"></i> Easy network management</li>
      </ul>
    </div>
    <div class="card">
      <h3><i class="fas fa-shield-alt icon"></i> PiHole DNS Server</h3>
      <p>Network-wide ad blocking and DNS management.</p>
      <ul>
        <li><i class="fas fa-microchip icon"></i> Running on lightweight hardware</li>
        <li><i class="fas fa-ban icon"></i> Blocks ads and trackers across devices</li>
        <li><i class="fas fa-tachometer-alt icon"></i> Improved network performance</li>
      </ul>
    </div>
    <div class="card">
      <h3><i class="fas fa-camera icon"></i> Immich Photo & Video App</h3>
      <p>Self-hosted private photo and video library.</p>
      <ul>
        <li><i class="fas fa-box icon"></i> Hosted on Proxmox</li>
        <li><i class="fas fa-upload icon"></i> Auto-uploads from devices</li>
        <li><i class="fas fa-lock icon"></i> Full control over personal media</li>
      </ul>
    </div>
    <div class="card">
      <h3><i class="fas fa-film icon"></i> Plex & File Server on TrueNAS Core</h3>
      <p>Centralized media streaming and file storage.</p>
      <ul>
        <li><i class="fas fa-hdd icon"></i> TrueNAS Core hosting Plex and SMB shares</li>
        <li><i class="fas fa-tv icon"></i> High-quality media streaming</li>
        <li><i class="fas fa-folder-open icon"></i> Reliable file storage and backup</li>
      </ul>
    </div>
  </div>
  </div>
</section>

<!-- Skills Section -->
<section class="section" id="skills">
    <h2><i class="fas fa-tools icon-header"></i> Skills</h2>
    <div class="grid">
      <!-- Technical Skills Card -->
      <div class="card">
        <h3><i class="fas fa-cogs icon"></i> Technical Skills</h3>
        <div class="skills-list">
          <span class="skill-pill">Windows Server</span>
          <span class="skill-pill">Active Directory</span>
          <span class="skill-pill">Proxmox</span>
          <span class="skill-pill">TrueNAS</span>
          <span class="skill-pill">DNS Management</span>
          <span class="skill-pill">PowerShell</span>
          <span class="skill-pill">Wi-Fi Configuration</span>
          <span class="skill-pill">Nginx</span>
          <span class="skill-pill">Pi-hole</span>
          <span class="skill-pill">GitHub</span>
        </div>
      </div>
      <!-- Soft Skills Card -->
      <div class="card">
        <h3><i class="fas fa-users icon"></i> Soft Skills</h3>
        <div class="skills-list">
          <span class="skill-pill">Problem-Solving</span>
          <span class="skill-pill">Team Collaboration</span>
          <span class="skill-pill">Adaptability</span>
          <span class="skill-pill">Project Planning</span>
          <span class="skill-pill">Technical Training</span>
          <span class="skill-pill">Customer Support</span>
          <span class="skill-pill">Documentation</span>
        </div>
      </div>
    </div>
</section>

<!-- Testimonials -->
<section id="testimonials">
  <h2><i class="fas fa-comment-dots icon-header"></i> What People Say</h2>
  <blockquote>
    <p>"Very dedicated and knowledgeable lead of his school's IT team." - Bruno Reddy OBE, Creator of Times Tables Rock Stars & NumBots</p>
  </blockquote>
</section>

<!-- Badges & Certifications Section -->
<section class="section" id="certifications">
  <h2><i class="fas fa-certificate icon-header"></i> Badges & Certifications</h2>
  <div class="grid">

    <!-- Introduction to Cybersecurity -->
    <div class="card">
      <h3><i class="fas fa-lock icon"></i> Introduction to Cybersecurity</h3>
      <p>Issued by Cisco via Credly</p>
      <p>This credential demonstrates foundational knowledge of cybersecurity threats, vulnerabilities, defense strategies, and insights into career opportunities in the field.</p>
      <ul>
        <li><i class="fas fa-globe icon"></i> Global threat landscape awareness</li>
        <li><i class="fas fa-user-shield icon"></i> Defense principles and vulnerability analysis</li>
        <li><i class="fas fa-road icon"></i> Career awareness in cybersecurity</li>
      </ul>
      <a href="https://www.credly.com/badges/b768f2f8-8566-419b-a064-f161e6d79817/public_url" target="_blank" rel="noopener noreferrer">Verify on Credly</a>
    </div>

    <!-- Computer Hardware Basics -->
    <div class="card">
      <h3><i class="fas fa-desktop icon"></i> Computer Hardware Basics</h3>
      <p>Issued by Cisco via Credly</p>
      <p>This badge confirms practical skills in building, repairing, and maintaining computer hardware and mobile devices, along with fundamental troubleshooting techniques.</p>
      <ul>
        <li><i class="fas fa-microchip icon"></i> Core PC and device components</li>
        <li><i class="fas fa-tools icon"></i> Installation, upgrades, and maintenance</li>
        <li><i class="fas fa-wrench icon"></i> Basic diagnostics and troubleshooting</li>
      </ul>
      <a href="https://www.credly.com/badges/1c343d58-4c9d-4b19-bb64-75e515dadf15/public_url" target="_blank" rel="noopener noreferrer">Verify on Credly</a>
    </div>

  </div>
</section>

<!-- Call to Action Section -->
<section class="section cta-section" id="contact">
  <div class="container">
    <div class="cta-content">
      <h2>Let's Connect</h2>
      <p>Interested in collaborating on educational technology, open source projects, or discussing IT solutions? I'd love to hear from you.</p>
      <div class="cta-buttons">
        <a href="/contact" class="btn btn-primary">Get In Touch</a>
        <a href="/cv" class="btn btn-outline">View My CV</a>
      </div>
    </div>
  </div>
</section>
