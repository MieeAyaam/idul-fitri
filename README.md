# Eid al-Fitr Greeting Website 🌙

A beautiful, interactive Eid al-Fitr greeting website with smooth animations and traditional Islamic design elements. Built to share Eid blessings with family and friends.

## ✨ Features

- **Animated Elements** - Floating lanterns, twinkling stars, floating moons, and sparkle effects
- **Interactive Prayer Modal** - Click "Klik Doa" to view prayers with Takbiran audio support
- **Responsive Design** - Looks great on desktop, tablet, and mobile devices
- **Customizable** - Easy to update text, colors, and add your own takbiran audio file
- **Modern Stack** - Built with HTML5, CSS3, and Anime.js for smooth animations

## 📁 Project Structure

```
.
├── index.html          Main HTML file
├── style.css           All styling and animations
├── main.js             JavaScript for interactions and animations
├── package.json        Project dependencies
├── vite.config.js      Build configuration
└── assets/             Directory for images and audio
    └── takbiran.mp3    Add your takbiran audio file here
```

## 🚀 Quick Start

### Requirements
- Node.js v14+
- npm or yarn

### Installation

```bash
# Clone or download this project
cd eid-greeting-site

# Install dependencies
npm install

# Start development server
npm run dev
```

The website will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

Output files will be in the `dist/` folder.

## 🎵 Adding Takbiran Audio

1. Save your takbiran MP3 file as `assets/takbiran.mp3`
2. The audio will play automatically when users click the "Klik Doa" button
3. Audio stops when the prayer modal is closed

## 🎨 Customization

### Update Greeting Text

Edit the text in `index.html`:

```html
<h1 class="subtitle">Your Text Here</h1>
<h2 class="main-title">Your Main Title</h2>
<div class="decorative-text">Your Subtitle</div>
<p class="message">Your Message</p>
```

### Change Footer Text

Edit the footer in `index.html`:

```html
<p>Dari: Your Name dan sekeluarga</p>
```

### Adjust Colors

Open `style.css` and modify the color values:

- **Background gradient** - `.background`
- **Lantern colors** - `.lantern-top`, `.lantern-body`, `.lantern-bottom`
- **Text colors** - `.subtitle`, `.main-title`, `.decorative-text`, `.message`
- **Button color** - `.doa-button`

Example:
```css
.background {
    background: linear-gradient(180deg, #yourcolor1 0%, #yourcolor2 100%);
}
```

## 📱 Features Explained

### Prayer Modal
Click the "Klik Doa" button to open the prayer modal with:
- Arabic doa text
- Indonesian translation
- Takbiran audio playback

### Animations
- **Lanterns** - Float up and down with gentle rotation
- **Stars** - Twinkle with scale effects
- **Moons** - Float smoothly across the page
- **Sparkles** - Appear and fade throughout the background

## 📄 License

Feel free to use and modify for personal or commercial use.

## 👤 Author

Created with care for Eid celebrations.

- Change `duration` values (in milliseconds)
- Adjust `delay` for staggered animations
- Modify `easing` functions for different motion curves

### Animation Parameters

```javascript
anime({
    targets: element,
    property: [
        { value: startValue, duration: 2000, easing: 'easeInOutSine' },
        { value: endValue, duration: 2000, easing: 'easeInOutSine' }
    ],
    loop: true
});
```

## Animation Library - Anime.js

This project uses [Anime.js](https://animejs.com/) - a lightweight JavaScript animation library.

### Key Animation Features Used:
- **Float animations** - Vertical movement with easing
- **Scale animations** - Size transitions
- **Opacity animations** - Fade in/out effects
- **Staggered animations** - Sequential element animations
- **Loop animations** - Continuous repeating effects

## Browser Compatibility

- Chrome/Chromium (v60+)
- Firefox (v55+)
- Safari (v12+)
- Edge (v79+)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- **Large screens** (1024px+): Full animation and largest text sizes
- **Tablets** (768px - 1023px): Scaled lanterns and adjusted text
- **Mobile** (<768px): Optimized for smaller screens with proper spacing
- **Small height** (<600px): Compact layout adjustments

## File Sizes

- **HTML**: ~8 KB
- **CSS**: ~12 KB
- **JavaScript (with Anime.js)**: ~65 KB (Anime.js: ~17 KB)
- **Total (gzipped)**: ~25 KB

## Performance Tips

1. The animations are CPU-efficient and run at 60 FPS
2. All elements use CSS transforms for smooth performance
3. Anime.js is optimized for modern browsers
4. No external API calls or heavy dependencies

## License

Free to use and modify for personal and commercial projects.

## Troubleshooting

### Animations not playing?
- Ensure JavaScript is enabled
- Clear browser cache (Ctrl+Shift+Del)
- Check browser console for errors (F12)

### Vite dev server not starting?
```bash
npm install
npm run dev
```

### Port 3000 already in use?
Edit `vite.config.js`:
```javascript
server: {
    port: 3001,  // Change to different port
    open: true
}
```

### Dependencies issue?
```bash
rm -r node_modules package-lock.json
npm install
```

## Credits

- Design inspired by traditional Eid celebrations
- Animations powered by [Anime.js](https://animejs.com/)
- Built with [Vite](https://vitejs.dev/)
- SVG mosque design created as geometric shapes

---

**Selamat Hari Raya Idul Fitri!** 🌙✨
