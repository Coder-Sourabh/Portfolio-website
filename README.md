# 🌟 Sourabh Shedge - Professional Portfolio Website

A modern, fully responsive portfolio website built with vanilla HTML, CSS, and JavaScript. Features a clean design with dark/light mode toggle, smooth animations, and mobile-first approach.

## 📋 Table of Contents

- [Features](#features)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Customization Guide](#customization-guide)
- [Deployment](#deployment)
- [Browser Support](#browser-support)
- [Performance](#performance)
- [License](#license)

## ✨ Features

### Design & UI
- ✅ **Fully Responsive** - Mobile-first design that works on all devices
- ✅ **Dark/Light Mode** - Toggle between themes with persistent storage
- ✅ **Modern UI** - Clean, professional design with cloud-themed color palette
- ✅ **Smooth Animations** - Fade-in effects, smooth scrolling, hover transitions
- ✅ **Interactive Elements** - Animated navigation, scroll indicators, hover effects

### Sections
- 🏠 **Hero Section** - Eye-catching introduction with profile image placeholder
- 👤 **About** - Professional summary with statistics
- 💼 **Skills** - Categorized technical skills and certifications
- 🔧 **Experience** - Timeline-based work history
- 🚀 **Projects** - Showcase of key projects with tech stack
- 🎓 **Education** - Academic background and achievements
- 📧 **Contact** - Multiple contact methods with social links

### Technical Features
- ⚡ **Performance Optimized** - Debounced scroll events, lazy loading
- ♿ **Accessible** - Semantic HTML, ARIA labels, keyboard navigation
- 🎨 **CSS Variables** - Easy theme customization
- 📱 **Mobile Menu** - Hamburger menu for small screens
- 🔝 **Scroll to Top** - Convenient navigation button
- 🎯 **Active Link Highlighting** - Shows current section in navigation

## 🚀 Quick Start

### Option 1: Direct Usage
1. Download all files (`index.html`, `styles.css`, `script.js`)
2. Keep all files in the same directory
3. Open `index.html` in your web browser
4. Done! Your portfolio is ready

### Option 2: Local Server (Recommended)
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000

# Then open: http://localhost:8000
```

## 📁 Project Structure

```
portfolio/
│
├── index.html          # Main HTML structure
├── styles.css          # All styles and theme variables
├── script.js           # JavaScript functionality
└── README.md           # Documentation (this file)
```

## 🎨 Customization Guide

### 1. Personal Information

#### Update Contact Details (index.html)
```html
<!-- Find and replace these in index.html -->
<a href="mailto:YOUR_EMAIL@gmail.com">
<a href="tel:+91YOUR_PHONE_NUMBER">
```

#### Update Social Links
```html
<!-- GitHub, LinkedIn, etc. -->
<a href="https://github.com/YOUR_USERNAME">
<a href="https://linkedin.com/in/YOUR_USERNAME">
```

### 2. Color Scheme (styles.css)

Find the `:root` section and modify:

```css
:root {
    /* Primary brand colors */
    --primary-color: #1e88e5;      /* Main blue */
    --secondary-color: #26c6da;    /* Teal accent */
    --accent-color: #ff6f00;       /* Orange highlights */
    
    /* Or use your own gradient */
    --gradient-primary: linear-gradient(135deg, #YOUR_COLOR1 0%, #YOUR_COLOR2 100%);
}
```

**Popular Color Schemes:**
```css
/* Purple Theme */
--primary-color: #7c4dff;
--secondary-color: #9575cd;

/* Green Theme */
--primary-color: #00c853;
--secondary-color: #64dd17;

/* Red Theme */
--primary-color: #ff1744;
--secondary-color: #f50057;
```

### 3. Adding Profile Image

Replace the placeholder icon with your photo:

```html
<!-- In index.html, find: -->
<div class="image-placeholder">
    <i class="fas fa-user-tie"></i>
</div>

<!-- Replace with: -->
<div class="image-placeholder">
    <img src="your-photo.jpg" alt="Sourabh Shedge">
</div>
```

Then add this CSS:
```css
.image-placeholder img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
}
```

### 4. Adding/Removing Sections

To add a new section:
```html
<section id="NEW_SECTION" class="new-section section">
    <div class="container">
        <h2 class="section-title">Your Title</h2>
        <div class="section-divider"></div>
        <!-- Your content here -->
    </div>
</section>
```

Update navigation:
```html
<li><a href="#NEW_SECTION" class="nav-link">New Section</a></li>
```

### 5. Modifying Content

#### Skills
```html
<!-- Add new skill category -->
<div class="skill-category">
    <div class="category-header">
        <i class="fas fa-YOUR-ICON"></i>
        <h3>Category Name</h3>
    </div>
    <div class="skill-tags">
        <span class="skill-tag">Skill 1</span>
        <span class="skill-tag">Skill 2</span>
    </div>
</div>
```

#### Projects
```html
<!-- Add new project -->
<div class="project-card">
    <div class="project-icon">
        <i class="fas fa-YOUR-ICON"></i>
    </div>
    <div class="project-content">
        <h3>Project Name</h3>
        <!-- Add details -->
    </div>
</div>
```

### 6. Font Awesome Icons

Find icons at: https://fontawesome.com/icons

Common icons used:
- `fa-cloud` - Cloud
- `fa-code` - Code
- `fa-database` - Database
- `fa-envelope` - Email
- `fa-phone` - Phone
- `fa-linkedin` - LinkedIn
- `fa-github` - GitHub

## 🌐 Deployment Options

### GitHub Pages (Free)
1. Create a GitHub repository
2. Upload all files
3. Go to Settings > Pages
4. Select main branch
5. Your site: `https://YOUR_USERNAME.github.io/REPO_NAME`

### Netlify (Free)
1. Create account at netlify.com
2. Drag and drop your folder
3. Get instant deployment
4. Custom domain available

### Vercel (Free)
1. Create account at vercel.com
2. Import from GitHub or upload files
3. Automatic deployments

### Traditional Hosting
Upload files to any web hosting via FTP:
- cPanel
- Hostinger
- Bluehost
- GoDaddy

## 🌍 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)
- ⚠️ IE11 (requires polyfills)

## ⚡ Performance Tips

### Optimize Images
```bash
# Use WebP format
convert photo.jpg -quality 80 photo.webp

# Or use online tools:
# - TinyPNG.com
# - Squoosh.app
```

### Add Loading Optimization
```html
<!-- Lazy load images -->
<img src="image.jpg" loading="lazy" alt="Description">

<!-- Preconnect to external resources -->
<link rel="preconnect" href="https://fonts.googleapis.com">
```

### Minify Files (Production)
Use online tools:
- CSS: https://cssminifier.com/
- JS: https://javascript-minifier.com/
- HTML: https://www.willpeavy.com/tools/minifier/

## 📱 Mobile Testing

Test on actual devices or use:
- Chrome DevTools (F12 > Device toolbar)
- Firefox Responsive Design Mode
- BrowserStack (paid)
- LambdaTest (free tier)

## 🔧 Troubleshooting

### Icons not showing?
Check internet connection - Font Awesome loads from CDN

### Animations not working?
Ensure JavaScript is enabled and `script.js` is loaded

### Dark mode not persisting?
Check browser localStorage is enabled

### Mobile menu not closing?
Clear browser cache and reload

## 📝 Customization Checklist

- [ ] Update name and title
- [ ] Change email and phone
- [ ] Add social media links
- [ ] Replace profile image placeholder
- [ ] Update about section text
- [ ] Add/modify skills
- [ ] Update work experience
- [ ] Add projects
- [ ] Update education details
- [ ] Customize color scheme
- [ ] Test on mobile devices
- [ ] Test dark/light mode
- [ ] Verify all links work
- [ ] Optimize images
- [ ] Deploy to hosting

## 🎯 SEO Optimization

Add to `<head>` in index.html:
```html
<!-- SEO Meta Tags -->
<meta name="description" content="Your custom description">
<meta name="keywords" content="cloud engineer, GCP, AWS, DevOps">
<meta name="author" content="Your Name">

<!-- Open Graph -->
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your description">
<meta property="og:image" content="URL to your image">
<meta property="og:url" content="Your portfolio URL">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Your Name">
<meta name="twitter:description" content="Your description">
```

## 📄 License

This portfolio template is free to use for personal and commercial projects.

**Attribution appreciated but not required!**

---

## 🤝 Support

Need help customizing? Check these resources:
- HTML/CSS: [MDN Web Docs](https://developer.mozilla.org/)
- JavaScript: [JavaScript.info](https://javascript.info/)
- Font Awesome: [fontawesome.com](https://fontawesome.com/)

---

**Built with ❤️ for Cloud Engineers**

*Last updated: March 2025*
