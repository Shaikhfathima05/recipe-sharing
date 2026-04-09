# 🎯 Hero Section Usage Guide

## Quick Start

```bash
cd recipe-sharing
npm run dev
```

Open `http://localhost:5173` to see the new hero section!

## Hero Section Layout

```
┌─────────────────────────────────────────────────────────┐
│                     NAVBAR (Fixed Top)                   │
├─────────────────────────────────────────────────────────┤
│                                                          │
│              [Food Photography Background]               │
│                   [Dark Overlay 70%]                     │
│                                                          │
│         🍴 Discover Amazing Recipes (Badge)              │
│                                                          │
│              Cook with Passion,                          │
│              Share with Heart                            │
│                                                          │
│    Discover thousands of recipes from talented home      │
│    cooks. Add your own creations, rate your favorites,   │
│    and build your culinary story.                        │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │ 🔍 Search recipes, ingredients, or cuisines...   │   │
│  │                                    [Search Btn]  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐              │
│  │ 🧑‍🍳 500+  │  │ 👥 1000+ │  │ ⭐ 4.8   │              │
│  │ Recipes  │  │ Cooks    │  │ Rating   │              │
│  └──────────┘  └──────────┘  └──────────┘              │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Interactive Elements

### 1. Search Bar
**Location**: Center of hero section

**How to Use**:
1. Click in the search input
2. Type your search query (e.g., "Dosa", "Paneer", "Chinese")
3. Press Enter OR click the orange "Search" button
4. You'll be redirected to the recipes page with filtered results

**Example Searches**:
- "Idli" - Find South Indian recipes
- "Paneer" - Find North Indian dishes
- "Pasta" - Find Continental recipes
- "Chocolate" - Find desserts

### 2. Statistics Cards
**Location**: Bottom of hero section

**Features**:
- Hover over any card to see lift animation
- Shows platform metrics at a glance
- Semi-transparent with blur effect

**Stats Displayed**:
- Total recipes available
- Number of home cooks
- Average rating across all recipes

### 3. Hero Badge
**Location**: Top of hero content

**Purpose**:
- Draws attention to key message
- Animated entrance on page load
- Sets the tone for the platform

## Visual Effects

### Text Gradients
- **"Passion"** - Orange gradient (#ff6b35 → #ff8c5a)
- **"Heart"** - Green gradient (#2ecc71 → #27ae60)

### Animations
All elements animate on page load in sequence:
1. Badge (0.8s)
2. Title (1.0s)
3. Description (1.2s)
4. Search bar (1.4s)
5. Stats (1.6s)

### Hover Effects
- **Search button**: Lifts up, darkens, glows
- **Stat cards**: Lift up 5px, brighten
- **All interactive elements**: Smooth transitions

## Responsive Behavior

### Desktop (1200px+)
```
- Hero height: 90vh
- Title size: 4rem
- Search: Horizontal layout
- Stats: 3 columns
```

### Tablet (768px - 1199px)
```
- Hero height: Auto
- Title size: 2.5rem
- Search: Horizontal layout
- Stats: Flexible wrap
```

### Mobile (< 768px)
```
- Hero height: Auto
- Title size: 2rem
- Search: Vertical layout
- Stats: Stacked
```

## Color Reference

### Primary Colors
```css
Orange:  #ff6b35  /* Buttons, accents */
Green:   #2ecc71  /* Success, "Heart" text */
Blue:    #004e89  /* Secondary accent */
```

### Hero-Specific Colors
```css
Background Overlay: rgba(0, 0, 0, 0.7)
Text White:         rgba(255, 255, 255, 0.9)
Badge Background:   rgba(255, 107, 53, 0.2)
Card Background:    rgba(255, 255, 255, 0.1)
```

## Testing Checklist

### Visual Tests
- [ ] Hero displays full-screen on desktop
- [ ] Food background image loads
- [ ] Text is readable with overlay
- [ ] Gradient effects on "Passion" and "Heart"
- [ ] Badge displays with icon
- [ ] Stats cards show all three items

### Functional Tests
- [ ] Search input accepts text
- [ ] Enter key submits search
- [ ] Search button submits search
- [ ] Navigation to recipes page works
- [ ] Search query appears in URL
- [ ] Recipes page shows filtered results

### Animation Tests
- [ ] Elements fade in on page load
- [ ] Animations play in correct order
- [ ] Hover effects work on all elements
- [ ] Transitions are smooth

### Responsive Tests
- [ ] Desktop layout (1920px)
- [ ] Laptop layout (1366px)
- [ ] Tablet layout (768px)
- [ ] Mobile layout (375px)
- [ ] Search bar adapts to screen size
- [ ] Stats stack properly on mobile

## Common Use Cases

### 1. Quick Recipe Search
```
User Action: Types "Biryani" in hero search
Result: Redirected to recipes page showing Biryani recipes
```

### 2. Browse All Recipes
```
User Action: Clicks search without typing
Result: Redirected to recipes page showing all recipes
```

### 3. Explore Platform
```
User Action: Scrolls down from hero
Result: Sees features section and CTA
```

## Customization Tips

### Change Background Image
Edit `src/App.css` line with background URL:
```css
background: linear-gradient(...),
            url('YOUR_IMAGE_URL') center/cover no-repeat;
```

### Adjust Colors
Edit CSS variables in `src/App.css`:
```css
:root {
  --primary: #ff6b35;  /* Change orange */
  --success: #2ecc71;  /* Change green */
}
```

### Modify Stats
Edit `src/pages/Home.jsx` stat items:
```jsx
<div className="stat-number">500+</div>
<div className="stat-label">Recipes</div>
```

## Troubleshooting

### Issue: Background image not loading
**Solution**: Check internet connection (image from Unsplash CDN)

### Issue: Animations not playing
**Solution**: Hard refresh browser (Ctrl+Shift+R)

### Issue: Search not working
**Solution**: Check React Router is properly configured

### Issue: Text not readable
**Solution**: Adjust overlay opacity in CSS

## Performance Tips

- Background image is optimized from Unsplash
- Animations use GPU acceleration
- CSS is minified in production build
- No JavaScript animations (pure CSS)

## Accessibility

- Semantic HTML structure
- Proper heading hierarchy (h1)
- Focus states on interactive elements
- Color contrast meets WCAG standards
- Alt text on images
- Keyboard navigation support

---

**Pro Tip**: The hero search is the fastest way to find recipes. Try it with different cuisines, ingredients, or dish names!

**Need Help?** Check the main README.md or QUICK_START.md for more information.
