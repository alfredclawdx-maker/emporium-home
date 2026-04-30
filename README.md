# Emporium Home Website

A modern, high-conversion website for premium granite countertops with elegant dark theme and stunning 3D animations.

## Project Structure

```
emporium-home/
├── index.html          # Main HTML file
├── style.css          # All styling
├── script.js          # JavaScript interactions
├── netlify.toml       # Netlify deployment config
├── public/
│   └── videos/
│       └── granite-video.mp4  # Hero video (add this)
└── README.md
```

## Setup Instructions

### 1. Add Your Video File

1. Create a folder: `public/videos/`
2. Place your `granite-video.mp4` file in that folder
3. The website will automatically load it in the hero section

```
emporium-home/
└── public/
    └── videos/
        └── granite-video.mp4
```

### 2. Deploy to Netlify

**Option A: Drag & Drop**
1. Go to [Netlify](https://netlify.com)
2. Drag the entire `emporium-home` folder into Netlify
3. Wait for deployment to complete
4. Get your live URL

**Option B: Git Integration**
1. Create a GitHub repo with this folder
2. Connect to Netlify
3. Auto-deploys on git push

**Option C: Netlify CLI**
```bash
npm install -g netlify-cli
netlify deploy
```

## Features

✨ **Dark Elegant Design**
- Premium dark theme (#0F0F0F)
- Electric blue CTAs (#00D9FF)
- Professional typography (Montserrat, Inter, Playfair Display)

🎬 **Hero Animation**
- Full-width video background
- Gradient overlay
- Responsive on all devices

📱 **Mobile Optimized**
- Fully responsive design
- Touch-friendly buttons
- Optimized for all screen sizes

🔄 **Smooth Interactions**
- Scroll animations
- Hover effects
- Form validations

## Customization

### Change Colors
Edit `style.css`:
```css
:root {
    --bg-dark: #0f0f0f;        /* Background */
    --text-light: #f5f5f5;     /* Text */
    --cta-blue: #00d9ff;       /* Buttons */
}
```

### Change Text
Edit `index.html` and update:
- Hero title/subtitle
- Section content
- CTA button text

### Adjust Styling
All CSS is in `style.css` - easy to modify:
- Font sizes
- Spacing (padding/margin)
- Colors
- Animations

## Performance Tips

1. **Optimize video file**
   - Keep under 5MB for fast loading
   - Use H.264 codec
   - 1080p is sufficient

2. **Image optimization**
   - Compress images before upload
   - Use WebP where possible

3. **Netlify CDN**
   - Automatic image optimization
   - Global caching
   - Fast delivery worldwide

## Contact Form Integration

Currently, forms show confirmation messages. To actually send emails:

**Option 1: Netlify Forms** (Free)
- Add `netlify` attribute to form
- Emails sent to your Netlify dashboard

**Option 2: Email Service** (SendGrid, Mailgun, etc.)
- Add API integration in `script.js`
- Requires backend setup

**Option 3: Third-party** (Formspree, Basin)
- Simple integration
- Minimal setup

## Support

For questions about:
- **Deployment**: Check Netlify docs
- **Design**: Edit `style.css`
- **Content**: Edit `index.html`

## License

© 2026 Emporium Home. All rights reserved.
