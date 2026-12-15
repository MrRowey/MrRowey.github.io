# Josh Rowey - Portfolio Website

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Deployed-brightgreen)](https://mrrowey.github.io)
[![Jekyll](https://img.shields.io/badge/Jekyll-4.4.1-red)](https://jekyllrb.com/)
[![Ruby](https://img.shields.io/badge/Ruby-3.0+-red)](https://www.ruby-lang.org/)

> Personal portfolio website showcasing my work as a Primary School ICT Technician, tech enthusiast, and open source contributor.

📍 **Live Site**: [https://mrrowey.github.io](https://mrrowey.github.io)

## � Features

- **Responsive Design** - Mobile-first, works on all devices
- **SEO Optimized** - Meta tags, sitemaps, and structured data
- **Blog System** - Jekyll-powered blog with pagination
- **Project Showcase** - Portfolio collection for featured work
- **Contact Integration** - Social links and contact forms
- **Performance Focused** - Fast loading with optimized assets

## 🛠️ Tech Stack

- **Static Site Generator**: Jekyll 4.4.1
- **Styling**: SCSS/CSS3 with modern features
- **Deployment**: GitHub Pages
- **SEO**: Jekyll SEO Tag plugin
- **Analytics**: Ready for Google Analytics integration
- **Comments**: Disqus-ready for blog posts

## 📄 Site Structure

```
├── 🏠 Home - Overview and featured content
├── 👨‍💼 About - Professional background and skills
├── 💼 Projects - Portfolio of featured work
├── 📝 Blog - Technical posts and insights
├── 📋 CV - Professional résumé
└── 📞 Contact - Get in touch
```

## 🏃‍♂️ Quick Start

### Prerequisites
- Ruby 3.0+ installed
- Bundler gem installed (`gem install bundler`)

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/MrRowey/MrRowey.github.io.git
   cd MrRowey.github.io
   ```

2. **Install dependencies**
   ```bash
   bundle install
   ```

3. **Start the development server**
   ```bash
   bundle exec jekyll serve
   ```

4. **Open in browser**
   ```
   http://localhost:4000
   ```

### Production Build

```bash
bundle exec jekyll build
```

## 📁 Project Structure

```
├── _config.yml          # Site configuration
├── _includes/            # Reusable components
│   ├── head.html
│   ├── nav.html
│   └── footer.html
├── _layouts/             # Page templates
│   ├── default.html
│   └── post.html
├── _posts/               # Blog posts
├── _projects/            # Portfolio projects (collection)
├── assets/               # Static assets
│   ├── css/
│   ├── js/
│   └── images/
├── _site/                # Generated site (don't edit)
└── pages/                # Static pages
```

## 🔧 Configuration

Key configurations in `_config.yml`:
- **SEO settings** - Title, description, social media
- **Navigation** - Site menu structure  
- **Collections** - Projects and posts
- **Plugins** - SEO, sitemap, pagination, feeds

## 📝 Content Management

### Adding Blog Posts
Create new files in `_posts/` with format: `YYYY-MM-DD-title.md`

```markdown
---
layout: post
title: "Your Post Title"
date: 2025-01-01
categories: [tech, education]
tags: [jekyll, web-development]
---

Your content here...
```

### Adding Projects
Create new files in `_projects/` directory:

```markdown
---
title: "Project Name"
description: "Brief project description"
image: /assets/images/projects/project.jpg
demo_url: https://example.com
github_url: https://github.com/username/repo
tags: [html, css, javascript]
---

Project details and documentation...
```

## 🚀 Deployment

The site automatically deploys to GitHub Pages when changes are pushed to the `main` branch.

### Manual Deployment
If needed, you can trigger a manual deployment by:
1. Going to the repository's Actions tab
2. Running the "Build and Deploy" workflow

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 About the Developer

**Josh Rowey** - Primary School ICT Technician passionate about technology education and open source development.

- 🌐 Website: [mrrowey.github.io](https://mrrowey.github.io)
- 💼 LinkedIn: [Connect with me](https://www.linkedin.com/in/josh-row-938394255/)
- 🐙 GitHub: [@MrRowey](https://github.com/MrRowey)

---

⭐ **Star this repository** if you found it helpful!
