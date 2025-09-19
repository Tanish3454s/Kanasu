# 🎨 Complete Customization Guide

## 🚀 Quick Start

1. **Open `index.html`** in your browser to see the website
2. **Customize messages** using the MESSAGE_GUIDE.md
3. **Replace photos** with your own images
4. **Deploy to Vercel** for free hosting

## 🎯 Key Features Implemented

### ✨ Premium Animations
- **Floating Heart Background**: Canvas-based heart particles
- **Flower Animations**: Interactive floating flowers with burst effects
- **Fluid Heart Animation**: Heart filling glass jar with dramatic breaking
- **Text Scatter Effect**: Words scatter across screen after glass breaks
- **Image Masking**: Beautiful circular photo masks with hover effects
- **Smooth Transitions**: Cinematic page transitions and micro-interactions

### 🎨 Premium Design
- **Intimate Color Palette**: Deep burgundy, warm gold, romantic pink
- **Glass Morphism**: Frosted glass effects and backdrop blur
- **Gradient Animations**: Dynamic color-shifting backgrounds
- **Premium Typography**: Playfair Display + Inter font combination
- **Mobile-First**: Fully responsive design

### 💝 Interactive Elements
- **Memory Cards**: Flip animations with your photos
- **"Open When" Notes**: Click to reveal hidden messages
- **Easter Egg**: Hidden cheenti puzzle with secret message
- **Flower Burst**: Click flowers for particle effects
- **Confetti Reveal**: Birthday note with celebration animation

## 📝 Message Customization

### Hero Section
```html
<!-- Lines 29-30 in index.html -->
<span class="typewriter-line">Your personal message here</span>
<span class="typewriter-line">Your sub-message here</span>
```

### Main Birthday Note
```html
<!-- Lines 130-140 in index.html -->
<h3>For [Her Name] —</h3>
<p>Your heartfelt message here...</p>
<p>More personal content...</p>
<p class="signature">— [Your Name]</p>
```

### Memory Cards
Each card has front and back messages:
- **Front**: Teaser message with emoji
- **Back**: Personal memory with photo

## 📸 Photo Integration

### Current Photos Used
- `IMG_20250502_170551996.jpg` - Moon memory
- `IMG-20250809-WA0003.jpg` - Reels memory
- `Snapchat-636389836.jpg` - Event memory
- `f065b3c46ae81c504bc5c72459ed0d33.jpg` - Cheenti memory

### To Add Your Photos
1. **Replace existing photos** with same names, OR
2. **Update HTML** to reference your photo names:
```html
<img src="your-photo-name.jpg" alt="Description" class="masked-image">
```

### Photo Requirements
- **Format**: JPG, PNG, or WebP
- **Size**: 400x400px or larger (will be auto-resized)
- **Quality**: High resolution for best results
- **Content**: Personal photos that match the memory themes

## 🎨 Color Customization

### Current Premium Palette
```css
:root {
    --deep-burgundy: #2D1B2E;
    --warm-gold: #D4AF37;
    --dusty-rose: #C8A2C8;
    --soft-lavender: #E6E6FA;
    --romantic-pink: #F4A6B7;
    --mystic-purple: #6B46C1;
}
```

### To Change Colors
1. **Open `styles.css`**
2. **Find the `:root` section** (lines 8-23)
3. **Update color values** to your preference
4. **Save and refresh** to see changes

### Color Suggestions
- **Romantic**: Deep reds, soft pinks, warm golds
- **Elegant**: Navy blues, silver, cream
- **Playful**: Bright corals, mint green, sunny yellow
- **Mystical**: Deep purples, teal, rose gold

## 🎭 Animation Customization

### Heart Animation
- **Background hearts**: Automatically generated
- **Speed**: Adjust in `script.js` line 520
- **Color**: Change in `script.js` line 530

### Flower Animations
- **Floating speed**: Adjust in `styles.css` line 90
- **Burst effect**: Modify in `script.js` lines 583-615

### Fluid Animation
- **Fill speed**: Change in `styles.css` line 501
- **Break timing**: Adjust in `script.js` line 200

## 📱 Mobile Optimization

### Responsive Breakpoints
- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

### Mobile Features
- **Touch-friendly**: Large tap targets
- **Smooth scrolling**: Optimized for mobile
- **Performance**: Reduced animations on slower devices
- **Accessibility**: Screen reader friendly

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)
1. **Push to GitHub**
2. **Connect to Vercel**
3. **Deploy automatically**

### Option 2: Netlify
1. **Drag and drop** your folder
2. **Get instant URL**

### Option 3: GitHub Pages
1. **Push to GitHub**
2. **Enable Pages** in repository settings
3. **Select source branch**

## 🔧 Technical Details

### File Structure
```
kanasu-website/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # Interactive functionality
├── package.json        # Project configuration
├── vercel.json         # Deployment configuration
├── MESSAGE_GUIDE.md    # Message customization guide
├── CUSTOMIZATION_GUIDE.md # This file
└── photos/             # Your personal photos
```

### Dependencies
- **None!** Pure HTML, CSS, and JavaScript
- **No build process** required
- **No external libraries** needed

### Browser Support
- **Chrome**: 60+
- **Firefox**: 60+
- **Safari**: 12+
- **Edge**: 79+
- **Mobile**: iOS Safari 12+, Chrome Mobile 60+

## 🎯 Performance Tips

### Optimization
- **Images**: Compress photos before adding
- **Animations**: Use `transform` and `opacity` for smooth performance
- **Loading**: Lazy load images for faster initial load
- **Mobile**: Reduced motion for better battery life

### File Sizes
- **HTML**: ~15KB
- **CSS**: ~25KB
- **JavaScript**: ~20KB
- **Total**: ~60KB (very lightweight!)

## 🎨 Design Philosophy

### Intimate & Romantic
- **Warm colors** that evoke closeness
- **Soft animations** that feel gentle
- **Personal touches** throughout
- **Thoughtful details** in every interaction

### Premium Feel
- **High-quality animations** with smooth easing
- **Sophisticated color palette**
- **Attention to typography**
- **Polished micro-interactions**

### Mobile-First
- **Touch-optimized** interactions
- **Responsive design** for all devices
- **Performance-focused** for mobile
- **Accessibility** considerations

## 💡 Pro Tips

1. **Test on mobile** - Most people will view on phones
2. **Keep messages short** - Mobile users scan quickly
3. **Use high-quality photos** - They're the main visual element
4. **Test animations** - Make sure they're smooth on all devices
5. **Personalize everything** - The more personal, the more special

## 🆘 Troubleshooting

### Common Issues
- **Photos not showing**: Check file paths and names
- **Animations choppy**: Reduce animation complexity
- **Mobile issues**: Test on actual devices
- **Deployment problems**: Check file structure

### Getting Help
- **Check browser console** for errors
- **Validate HTML** at validator.w3.org
- **Test on different devices**
- **Check file permissions**

## 🎉 Final Notes

This website is designed to be:
- **Personal and intimate**
- **Visually stunning**
- **Smooth and responsive**
- **Easy to customize**
- **Ready to deploy**

Remember: The most important thing is that it comes from the heart. All the technical details are just tools to help you express your feelings in a beautiful way! 💕

---

**Made with ❤️ for someone special**
