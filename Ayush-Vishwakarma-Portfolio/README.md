<<<<<<< HEAD
# Ayush Vishwakarma - Portfolio Website

A professional, modern portfolio website showcasing projects, skills, certifications, education, and contact information.

## 📁 Files Included

- **index.html** - All-in-one version (HTML + CSS + JS embedded) - **USE THIS FOR EASIEST SETUP**
- **index_separated.html** - Main HTML structure
- **style.css** - All styling and animations
- **script.js** - JavaScript functionality
- **test.html** - Diagnostic tool to test if files load correctly

## ✨ NEW Features Added

- ✅ **Education Section** - Complete academic timeline with highlights
- ✅ **Download Buttons** - 5 professional download options (Resume, Portfolio, etc.)
- ✅ **Image Lightbox** - Click profile photo to view full-size in popup
- ✅ **Mobile Optimized** - Smaller photo on mobile, responsive download buttons
- ✅ **Live Resume Link** - Direct link to Enhancv hosted resume
- ✅ **Concise Content** - Smart, professional, shorter descriptions
- ✅ **Updated Colors** - Darker navy theme matching modern portfolios (#00e5ff cyan accent)

## 🎨 Design Updates

**New Color Scheme:**
- Background: `#0a0e27` (Dark navy)
- Primary Accent: `#00e5ff` (Bright cyan - matching reference)
- Card Background: `#1a1f3a` (Navy card)
- Text: `#e0e7ff` (Light blue-white)

**Fonts:**
- **Syne** - Headings (bold, modern)
- **DM Sans** - Body text (clean, readable)

## 📱 Mobile Features

- Photo automatically resizes (360x440 → 220x280 on mobile)
- Download buttons stack vertically on mobile
- All content readable and accessible
- Touch-friendly interface
- Lightbox works perfectly on mobile

## 🚀 Quick Start

### Easiest Way (Recommended)
1. Download **index.html**
2. Double-click to open in browser
3. Done! Everything works offline.

### Separated Files (For Editing)
1. Download all 3 files in same folder:
   - index_separated.html
   - style.css  
   - script.js
2. Open **index_separated.html** in browser

### Test Before Use
1. Open **test.html** first
2. It will show if CSS/JS loaded correctly
3. Then open your main portfolio

## 📥 Download Buttons Explained

1. **View Resume Online** - Opens your Enhancv resume in new tab
2. **Download Resume (PDF)** - Downloads resume (configure PDF path in JS)
3. **Download Portfolio** - Downloads entire website as HTML file
4. **View Projects** - Scrolls to projects section
5. **View Certificates** - Scrolls to certifications section

### To Add PDF Resume Download:
Edit `script.js`, find `downloadResume()` function, uncomment PDF code and add your PDF file path.

## 🖼️ Image Lightbox

- Click on profile photo → Opens full-size popup
- Click outside or press ESC to close
- Works on desktop and mobile
- Smooth animations

## 📧 Contact Form

Uses **FormSubmit.co** (free SMTP service):
- Form submits → Email sent to your Gmail
- No backend needed
- Fallback to mailto: if service fails

## 🔗 Important Links to Update

1. **Instagram** - Search for `instagram.com/` and replace with your handle (appears 5 times)
2. **Resume PDF** - Add your PDF file and update path in `script.js`
3. **Portfolio PDF** - Optional: Add portfolio PDF path in `script.js`

## 📂 Sections Included

1. **Hero** - Name, role, stats, profile photo
2. **Download** - 5 download buttons for documents
3. **About** - Brief intro with social links
4. **Education** - Academic timeline (BCA, 12th, 10th)
5. **Skills** - Tech stack organized by category
6. **Projects** - 3 featured projects with descriptions
7. **Certifications** - 8 certificates with images (clickable)
8. **Contact** - Working contact form + info

## 🛠️ Customization Guide

### Change Colors
Edit `style.css`:
```css
:root {
  --cyan: #00e5ff;    /* Main accent color */
  --bg: #0a0e27;      /* Background */
}
```

### Change Photo
Replace base64 image in HTML or add new image:
```html
<img src="your-photo.jpg" onclick="openImgLightbox(this.src)">
```

### Add/Edit Projects
Find `#projects` section in HTML, duplicate project card structure.

### Update Education
Edit `#education` section, add/remove timeline items.

## 📱 Mobile Responsive Breakpoints

- Desktop: 960px+
- Tablet: 600px - 960px  
- Mobile: < 600px

All layouts automatically adjust.

## 🌐 Browser Support

- ✅ Chrome/Edge (Chromium)
- ✅ Firefox
- ✅ Safari (iOS/macOS)
- ✅ Mobile browsers (all)
- ✅ Works offline (all-in-one version)

## 🎯 SEO Optimized

- Proper meta tags
- Semantic HTML5
- Alt text for images
- Fast loading (all resources embedded)

## 📄 File Sizes

- index.html (all-in-one): ~1.3 MB (all images embedded)
- index_separated.html: ~1.3 MB (images embedded)
- style.css: ~28 KB
- script.js: ~5 KB

Large size due to embedded certificate images (8 JPEGs + 1 PNG photo).

## 🚀 Hosting Options

- **GitHub Pages** - Free, easy
- **Netlify** - Free, auto-deploy
- **Vercel** - Free, fast
- **Any web host** - Just upload index.html

## 📞 Support

For issues:
1. Open test.html to diagnose
2. Check browser console (F12)
3. Ensure all files in same folder (separated version)

## 📝 License

Free to use for personal portfolio.

---

**Built by Ayush Vishwakarma** | BCA Student | Python Developer
=======
# Personal-Portfolio
>>>>>>> b20ec345720e5e34a012a438736c622140879d68
