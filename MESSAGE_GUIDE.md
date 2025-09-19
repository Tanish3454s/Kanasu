# 💌 Message Customization Guide

## Where to Add Your Personal Messages

### 1. Hero Section Messages
**Location**: `index.html` lines 29-30
```html
<span class="typewriter-line">For someone who turns small ordinary things into whole reasons to smile.</span>
<span class="typewriter-line">A little thing I made — press open.</span>
```

**Customize**: Replace with your personal messages
- Example: "For the girl who makes my world brighter"
- Example: "A small surprise I made just for you"

### 2. Intro Section Message
**Location**: `index.html` line 44
```html
<p class="intro-text">Not a poem, not a letter — just a few frames we've made accidental together.</p>
```

**Customize**: Your personal intro message
- Example: "Just some memories I wanted to keep safe"
- Example: "A few moments that made everything better"

### 3. Memory Cards Messages
**Location**: `index.html` lines 52-100

**Card 1 - Moon Memory**:
- Front: "That night we kept looking for the moon."
- Back: "You said the moon looked jealous — and I agreed."

**Card 2 - Reels Memory**:
- Front: "Two reels, one uncontrolled laugh."
- Back: "You spammed 😂 and I still haven't forgiven that smile."

**Card 3 - Event Memory**:
- Front: "Poster chaos & your 'vice-chair' face."
- Back: "You doing everything with a little extra grace — I noticed."

**Card 4 - Cheenti Memory**:
- Front: "Cheenti & Paglu — a short legend."
- Back: "You called me cheenti once — I'm proud to be small and useful."

### 4. Main Birthday Note
**Location**: `index.html` lines 130-140
```html
<h3>For Ms. Pie —</h3>
<p>You make small things hum. The terrace, a late reel, a reckless "pagal" — all of them feel like tiny homecomings with you.</p>
<p>I wanted to bring these pieces together so, on your day, you have one quiet place that remembers — how you laugh, how you fuss, and how you turn ordinary into a little ritual.</p>
<p>Happy birthday. Stay the same spark — and if you ever want someone to steal your blanket, you know who to call.</p>
<p class="signature">— T.</p>
```

**Customize**: Replace with your personal birthday message
- Change "Ms. Pie" to her nickname
- Update the memories and references
- Make it personal and heartfelt

### 5. "Open When" Messages
**Location**: `index.html` lines 150-170

**Message 1**:
- Title: "Open when you miss the small stupid things"
- Content: "Remember the moon? Go look up. I promised to be clumsy and still hold the ladder."

**Message 2**:
- Title: "Open when you need a laugh"
- Content: "You once said 'I will kill u' for a reel — that is still my proudest achievement."

**Message 3**:
- Title: "Open when you want to see me"
- Content: "I'll bring the blanket, you bring the drama."

### 6. Easter Egg Message
**Location**: `script.js` lines 400-410
```javascript
"You found the cheenti! Here's a little secret..."
"Happy birthday, Ms. Pie... You make even the smallest things feel magical. ✨"
```

### 7. Footer Message
**Location**: `index.html` lines 180-185
```html
<p>Made with coffee, bad jokes, and some good intent. — T.</p>
<a href="#" class="footer-cta">Send me a smile :)</a>
```

## Photo Integration

### Memory Card Photos
**Location**: `index.html` lines 58, 71, 84, 97
- `IMG_20250502_170551996.jpg` - Moon memory
- `IMG-20250809-WA0003.jpg` - Reels memory  
- `Snapchat-636389836.jpg` - Event memory
- `f065b3c46ae81c504bc5c72459ed0d33.jpg` - Cheenti memory

**To Change Photos**:
1. Replace the image files with your own
2. Update the `src` attributes in the HTML
3. Keep the same file names or update the paths

## Animation Customization

### Heart Animation
- **Background hearts**: Automatically generated floating hearts
- **Fluid animation**: Heart filling glass jar with red liquid
- **Text scatter**: Words scatter after glass breaks

### Flower Animations
- **Floating flowers**: Click to create flower burst effect
- **Background flowers**: Subtle floating animation

### Image Masking
- **Memory card photos**: Circular mask with hover effects
- **Filter effects**: Sepia and saturation adjustments

## Color Customization

### Premium Palette (Current)
- Deep Burgundy: `#2D1B2E`
- Warm Gold: `#D4AF37`
- Dusty Rose: `#C8A2C8`
- Soft Lavender: `#E6E6FA`
- Romantic Pink: `#F4A6B7`
- Mystic Purple: `#6B46C1`

### To Change Colors
**Location**: `styles.css` lines 8-23
Update the CSS variables in the `:root` selector

## Tips for Personalization

1. **Keep it authentic**: Use your real memories and inside jokes
2. **Be specific**: Mention actual places, events, or moments
3. **Use her nicknames**: But don't overuse them
4. **Keep it light**: Romantic but not overwhelming
5. **Add personal touches**: References to your shared experiences

## Message Tone Guidelines

- **Warm and affectionate** but not desperate
- **Playful and teasing** with inside jokes
- **Nostalgic** about shared memories
- **Confident** in your feelings
- **Respectful** of her space and feelings

Remember: The goal is to make her smile and feel special, not to pressure her. Keep it genuine and from the heart! 💕
