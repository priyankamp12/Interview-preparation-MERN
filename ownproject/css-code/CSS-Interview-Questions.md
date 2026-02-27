# 🔥 CSS Interview Questions Practice

Hands-on coding challenges for technical interviews (3-5+ years level)

---

## 📋 Table of Contents

- [🧩 Basic CSS Fundamentals](#-basic-css-fundamentals)
- [🎨 Intermediate CSS Techniques](#-intermediate-css-techniques)
- [🚀 Advanced CSS Concepts](#-advanced-css-concepts)
- [🔥 Senior Level Challenges](#-senior-level-challenges)
- [🎯 Interview Tips](#-interview-tips)

---

## 🧩 Basic CSS Fundamentals

### 1️⃣ [Center a Div (Horizontally + Vertically)](questions/q1-center-div.html)

**📝 Question:** Create a div and center it perfectly in the page.

**🎯 What interviewer checks:**
- Flexbox knowledge
- Modern CSS usage
- Understanding of viewport units
- Multiple centering methods

**💡 Hint:** Use `display: flex`, `justify-content`, `align-items`, `100vh`

**🔧 Solution Overview:**
```css
/* Method 1: Flexbox (Recommended) */
.center-container {
    display: flex;
    justify-content: center;  /* Horizontal centering */
    align-items: center;      /* Vertical centering */
    height: 100vh;           /* Full viewport height */
}

/* Method 2: Grid (Modern Alternative) */
.center-container {
    display: grid;
    place-items: center;     /* Shorthand for align-items & justify-items */
    height: 100vh;
}

/* Method 3: Position Transform (Classic) */
.centered-div {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}
```

**📁 [→ View Complete Solution](questions/q1-center-div.html)**

---

### 2️⃣ [3 Equal Columns Responsive Layout](questions/q2-equal-columns.html)

**📝 Question:** Create 3 columns that:
- Show 3 columns on desktop
- Stack vertically on mobile
- Maintain equal widths

**🎯 What interviewer checks:**
- Grid or Flexbox knowledge
- Media queries implementation
- Responsive thinking
- Cross-browser compatibility

**💡 Hint:** Use `display: grid` with `grid-template-columns` and `@media` queries

**🔧 Solution Overview:**
```css
/* CSS Grid Solution */
.columns-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
    gap: 2rem;                             /* Space between columns */
}

/* Mobile responsive */
@media (max-width: 768px) {
    .columns-container {
        grid-template-columns: 1fr;         /* Single column on mobile */
    }
}

/* Flexbox Alternative */
.columns-container {
    display: flex;
    gap: 2rem;
}

.column {
    flex: 1;                               /* Equal width */
    min-width: 0;                          /* Prevent overflow */
}
```

**📁 [→ View Complete Solution](questions/q2-equal-columns.html)**

---

### 3️⃣ [Sticky Navbar](questions/q3-sticky-navbar.html)

**📝 Question:** Make a navbar that sticks to top when scrolling.

**🎯 What interviewer checks:**
- `position: sticky` understanding
- `top: 0` implementation
- Understanding of scroll behavior
- Z-index management

**💡 Hint:** Use `position: sticky`, `top: 0`, and proper `z-index`

**🔧 Solution Overview:**
```css
.navbar {
    position: sticky;
    top: 0;
    z-index: 1000;
    background: white;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* Advanced: Scroll-based styling */
.navbar.scrolled {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
}
```

**📁 [→ View Complete Solution](questions/q3-sticky-navbar.html)**

---

### 4️⃣ [Overlapping Cards Using z-index](questions/q4-overlapping-cards.html)

**📝 Question:** Create two boxes. One overlaps another properly using z-index.

**🎯 What interviewer checks:**
- Stacking context understanding
- Position + z-index usage
- CSS specificity knowledge

**💡 Hint:** Use `position: relative/absolute` with `z-index` values

**🔧 Solution Overview:**
```css
.card {
    position: absolute;
    width: 300px;
    padding: 2rem;
    border-radius: 12px;
}

.card-1 {
    background: linear-gradient(135deg, #667eea, #764ba2);
    top: 50px;
    left: 50px;
    z-index: 1;
}

.card-2 {
    background: linear-gradient(135deg, #f093fb, #f5576c);
    top: 100px;
    left: 150px;
    z-index: 2;  /* Higher z-index appears on top */
}
```

**📁 [→ View Complete Solution](questions/q4-overlapping-cards.html)**

---

### 5️⃣ [Image Hover Effect](questions/q5-image-hover.html)

**📝 Question:** When hovering on image:
- Slight zoom effect
- Smooth transition

**🎯 What interviewer checks:**
- `transform: scale()` usage
- `transition` implementation
- Performance awareness
- Accessibility considerations

**💡 Hint:** Use `transform: scale()` with `transition` for smooth effects

**🔧 Solution Overview:**
```css
.image-container {
    overflow: hidden;        /* Hide overflow */
    border-radius: 8px;
}

.image-container img {
    width: 100%;
    transition: transform 0.3s ease;
    will-change: transform; /* Performance optimization */
}

.image-container:hover img {
    transform: scale(1.1);  /* 10% zoom on hover */
}

/* Advanced: Zoom with overlay */
.zoom-overlay:hover img {
    transform: scale(1.1);
    filter: brightness(0.7);
}
```

**📁 [→ View Complete Solution](questions/q5-image-hover.html)**

---

## 🎨 Intermediate CSS Techniques

### 6️⃣ [Loading Spinner (CSS Only)](questions/q6-loading-spinner.html)

**📝 Question:** Create a circular loading spinner using only CSS.

**🎯 What interviewer checks:**
- `border` manipulation
- `animation` implementation
- `@keyframes` usage
- Creative CSS solutions

**💡 Hint:** Use `border`, `animation`, and `@keyframes`

**🔧 Solution Overview:**
```css
.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #3498db;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

/* Multi-color variation */
.multi-color {
    background: conic-gradient(
        from 0deg,
        #ff6b6b, #4ecdc4, #45b7d1, #96ceb4, #ffeaa7, #ff6b6b
    );
    animation: spin 2s linear infinite;
    border: none;
}
```

**📁 [→ View Complete Solution](questions/q6-loading-spinner.html)**

---

### 7️⃣ [Dropdown Without JS](questions/q7-dropdown-css.html)

**📝 Question:** Create dropdown menu using only CSS hover.

**🎯 What interviewer checks:**
- `:hover` pseudo-class
- `position: absolute` usage
- Parent positioning
- CSS-only interactions

**💡 Hint:** Use `:hover`, `position: absolute`, parent positioning

**🔧 Solution Overview:**
```css
.dropdown {
    position: relative;
    display: inline-block;
}

.dropdown-content {
    display: none;
    position: absolute;
    background: white;
    min-width: 200px;
    box-shadow: 0 8px 16px rgba(0,0,0,0.2);
    z-index: 1;
}

.dropdown:hover .dropdown-content {
    display: block;
}
```

**📁 [→ View Complete Solution](questions/q7-dropdown-css.html)**

---

### 8️⃣ [Full Height Screen Section](questions/q8-full-height.html)

**📝 Question:** Make section take full screen height.

**🎯 What interviewer checks:**
- `height: 100vh` understanding
- Viewport units knowledge
- Cross-browser compatibility

**💡 Hint:** Use `height: 100vh`

**🔧 Solution Overview:**
```css
.full-height-section {
    height: 100vh;           /* Full viewport height */
    display: flex;
    align-items: center;
    justify-content: center;
}

/* Alternative with min-height for content overflow */
.full-height-section {
    min-height: 100vh;
    box-sizing: border-box;
}
```

**📁 [→ View Complete Solution](questions/q8-full-height.html)**

---

### 9️⃣ [Card Layout with Equal Height](questions/q9-equal-height-cards.html)

**📝 Question:** Cards should have equal height even if content differs.

**🎯 What interviewer checks:**
- Flexbox understanding
- `align-stretch` usage
- Grid alternatives

**💡 Hint:** Use Flexbox with `align-items: stretch` or Grid

**🔧 Solution Overview:**
```css
/* Flexbox Solution */
.card-container {
    display: flex;
    gap: 2rem;
    align-items: stretch;     /* Make all cards same height */
}

.card {
    flex: 1;
    display: flex;
    flex-direction: column;
}

.card-content {
    flex: 1;                 /* Push footer to bottom */
}

/* Grid Solution */
.card-container {
    display: grid;
    grid-auto-rows: 1fr;     /* Equal height rows */
    gap: 2rem;
}
```

**📁 [→ View Complete Solution](questions/q9-equal-height-cards.html)**

---

### 🔟 [Fix Overflow Issue](questions/q10-overflow-fix.html)

**📝 Question:** Content overflowing outside container. Fix it.

**🎯 What interviewer checks:**
- `overflow` property understanding
- Box-sizing knowledge
- Responsive debugging skills

**💡 Hint:** Use `overflow`, `box-sizing`, responsive debugging

**🔧 Solution Overview:**
```css
.container {
    overflow: hidden;        /* Hide overflow */
    overflow-x: auto;        /* Horizontal scroll if needed */
    overflow-y: auto;        /* Vertical scroll if needed */
}

/* Prevent text overflow */
.text-container {
    overflow-wrap: break-word;
    word-wrap: break-word;
    word-break: break-word;
    hyphens: auto;
}

/* Responsive images */
.responsive-img {
    max-width: 100%;
    height: auto;
}
```

**📁 [→ View Complete Solution](questions/q10-overflow-fix.html)**

---

## 🚀 Advanced CSS Concepts

### 1️⃣1️⃣ [Toggle Switch UI](questions/q11-toggle-switch.html)

**📝 Question:** Design a toggle button (like on/off switch).

**🎯 What interviewer checks:**
- Pseudo elements usage
- Position absolute
- Transitions
- Form accessibility

**💡 Hint:** Use pseudo elements, position absolute, transitions

**🔧 Solution Overview:**
```css
.toggle-switch {
    position: relative;
    width: 60px;
    height: 30px;
    background: #ccc;
    border-radius: 15px;
    cursor: pointer;
    transition: background 0.3s;
}

.toggle-switch::after {
    content: '';
    position: absolute;
    width: 26px;
    height: 26px;
    background: white;
    border-radius: 50%;
    top: 2px;
    left: 2px;
    transition: transform 0.3s;
}

.toggle-switch.active {
    background: #4CAF50;
}

.toggle-switch.active::after {
    transform: translateX(30px);
}
```

**📁 [→ View Complete Solution](questions/q11-toggle-switch.html)**

---

### 1️⃣2️⃣ [Dark Mode (CSS Variables)](questions/q12-dark-mode.html)

**📝 Question:** Implement dark mode using CSS variables.

**🎯 What interviewer checks:**
- CSS variables understanding
- Class toggling concept
- Scalable theming
- System preference detection

**💡 Hint:** Use CSS variables, class toggling concept

**🔧 Solution Overview:**
```css
:root {
    --bg-color: #ffffff;
    --text-color: #333333;
    --primary-color: #3498db;
}

[data-theme="dark"] {
    --bg-color: #1a1a1a;
    --text-color: #ffffff;
    --primary-color: #4fc3f7;
}

body {
    background-color: var(--bg-color);
    color: var(--text-color);
    transition: background-color 0.3s, color 0.3s;
}

/* System preference */
@media (prefers-color-scheme: dark) {
    :root {
        --bg-color: #1a1a1a;
        --text-color: #ffffff;
    }
}
```

**📁 [→ View Complete Solution](questions/q12-dark-mode.html)**

---

### 1️⃣3️⃣ [Masonry Layout](questions/q13-masonry-layout.html)

**📝 Question:** Create Pinterest-style layout using CSS only.

**🎯 What interviewer checks:**
- Grid auto-fill understanding
- Column layout knowledge
- Modern CSS features

**💡 Hint:** Use Grid auto-fill, column layout understanding

**🔧 Solution Overview:**
```css
/* CSS Columns Method */
.masonry {
    column-count: 3;
    column-gap: 1rem;
}

.masonry-item {
    break-inside: avoid;
    margin-bottom: 1rem;
}

/* CSS Grid Method */
.masonry {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    grid-auto-rows: 20px;
    gap: 1rem;
}

.masonry-item {
    grid-row: span var(--row-span);
}
```

**📁 [→ View Complete Solution](questions/q13-masonry-layout.html)**

---

### 1️⃣4️⃣ [Tooltip on Hover](questions/q14-tooltip.html)

**📝 Question:** Show tooltip when hovering on button.

**🎯 What interviewer checks:**
- Position absolute
- Relative parent
- Pseudo elements
- Accessibility

**💡 Hint:** Use position absolute, relative parent, pseudo elements

**🔧 Solution Overview:**
```css
.tooltip-container {
    position: relative;
    display: inline-block;
}

.tooltip {
    visibility: hidden;
    position: absolute;
    bottom: 125%;
    left: 50%;
    transform: translateX(-50%);
    background: #333;
    color: white;
    padding: 8px 12px;
    border-radius: 4px;
    font-size: 14px;
    white-space: nowrap;
    opacity: 0;
    transition: opacity 0.3s;
}

.tooltip::after {
    content: "";
    position: absolute;
    top: 100%;
    left: 50%;
    margin-left: -5px;
    border-width: 5px;
    border-style: solid;
    border-color: #333 transparent transparent transparent;
}

.tooltip-container:hover .tooltip {
    visibility: visible;
    opacity: 1;
}
```

**📁 [→ View Complete Solution](questions/q14-tooltip.html)**

---

### 1️⃣5️⃣ [Button Click Animation](questions/q15-button-animation.html)

**📝 Question:** Add ripple or scale effect on button click.

**🎯 What interviewer checks:**
- Transform usage
- Animation understanding
- Transition timing
- User feedback

**💡 Hint:** Use transform, animation, transition timing

**🔧 Solution Overview:**
```css
.animated-button {
    position: relative;
    overflow: hidden;
    transition: transform 0.2s;
}

.animated-button:active {
    transform: scale(0.95);
}

/* Ripple effect */
.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple 0.6s ease-out;
}

@keyframes ripple {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
```

**📁 [→ View Complete Solution](questions/q15-button-animation.html)**

---

## 🔥 Senior Level Challenges

### 1️⃣6️⃣ [Responsive Dashboard Layout](questions/q16-dashboard-layout.html)

**📝 Question:** Build responsive dashboard layout (header + sidebar + content)

**🎯 What interviewer checks:**
- Complex layout systems
- CSS Grid mastery
- Responsive design patterns
- Component thinking

**🔧 Solution Overview:**
```css
.dashboard {
    display: grid;
    grid-template-areas: 
        "header header"
        "sidebar content";
    grid-template-columns: 250px 1fr;
    grid-template-rows: 60px 1fr;
    height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.content { grid-area: content; }

@media (max-width: 768px) {
    .dashboard {
        grid-template-areas: 
            "header"
            "content"
            "sidebar";
        grid-template-columns: 1fr;
        grid-template-rows: 60px 1fr auto;
    }
}
```

**📁 [→ View Complete Solution](questions/q16-dashboard-layout.html)**

---

### 1️⃣7️⃣ [Reusable Utility CSS System](questions/q17-utility-system.html)

**📝 Question:** Create reusable utility CSS system

**🎯 What interviewer checks:**
- CSS architecture understanding
- Utility-first approach
- Maintainability
- Scalability

**🔧 Solution Overview:**
```css
/* Spacing utilities */
.p-1 { padding: 0.25rem; }
.p-2 { padding: 0.5rem; }
.p-4 { padding: 1rem; }
.m-1 { margin: 0.25rem; }
.m-2 { margin: 0.5rem; }

/* Display utilities */
.flex { display: flex; }
.grid { display: grid; }
.block { display: block; }

/* Color utilities */
.bg-primary { background-color: var(--primary); }
.text-primary { color: var(--primary); }

/* Responsive utilities */
@media (min-width: 768px) {
    .md\:flex { display: flex; }
    .md\:hidden { display: none; }
}
```

**📁 [→ View Complete Solution](questions/q17-utility-system.html)**

---

### 1️⃣8️⃣ [Debug Broken Mobile Layout](questions/q18-mobile-debug.html)

**📝 Question:** Debug broken mobile layout

**🎯 What interviewer checks:**
- Debugging methodology
- Common mobile issues
- CSS debugging tools
- Problem-solving approach

**🔧 Solution Overview:**
```css
/* Common mobile fixes */
.container {
    max-width: 100%;
    box-sizing: border-box;
}

img {
    max-width: 100%;
    height: auto;
}

/* Viewport meta tag required */
/* <meta name="viewport" content="width=device-width, initial-scale=1.0"> */

/* Debugging styles */
* {
    outline: 2px solid red;
}

@media (max-width: 768px) {
    .debug::before {
        content: "Mobile View";
        position: fixed;
        top: 0;
        left: 0;
        background: red;
        color: white;
        padding: 4px;
    }
}
```

**📁 [→ View Complete Solution](questions/q18-mobile-debug.html)**

---

### 1️⃣9️⃣ [CSS Performance Optimization](questions/q19-performance-optimization.html)

**📝 Question:** Optimize CSS for performance

**🎯 What interviewer checks:**
- Performance understanding
- CSS optimization techniques
- Critical CSS
- Loading strategies

**🔧 Solution Overview:**
```css
/* GPU acceleration */
.gpu-accelerated {
    transform: translateZ(0);
    will-change: transform;
}

/* CSS containment */
.contained {
    contain: layout style paint;
}

/* Efficient selectors */
.button { } /* Good */
.nav ul li a { } /* Bad - too specific */

/* Critical CSS inlining */
/* Non-critical CSS loading */
<link rel="preload" href="styles.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
```

**📁 [→ View Complete Solution](questions/q19-performance-optimization.html)**

---

### 2️⃣0️⃣ [Debug z-index Issues](questions/q20-z-index-debug.html)

**📝 Question:** Explain why z-index not working in given code

**🎯 What interviewer checks:**
- Stacking context understanding
- CSS specificity
- Debugging skills
- Advanced CSS knowledge

**🔧 Solution Overview:**
```css
/* Common z-index issues */

/* 1. Element not positioned */
.z-index-not-working {
    z-index: 1000; /* Won't work without position */
    position: relative; /* Fix: add position */
}

/* 2. Parent stacking context */
.parent {
    position: relative;
    z-index: 1; /* Creates new stacking context */
}

.child {
    position: relative;
    z-index: 999; /* Limited by parent's context */
}

/* 3. Proper z-index scale */
.z-dropdown { z-index: 1000; }
.z-modal { z-index: 1050; }
.z-tooltip { z-index: 1070; }
```

**📁 [→ View Complete Solution](questions/q20-z-index-debug.html)**

---

## 🎯 What Interviewers Really Check

✔ **Clean Structure** - Well-organized, semantic HTML with logical CSS structure

✔ **Modern CSS** - Flexbox, Grid, CSS Variables, and current best practices

✔ **Avoid !important** - Understanding specificity and proper CSS architecture

✔ **Performance Thinking** - Optimization for loading, rendering, and user experience

✔ **Debugging Skill** - Ability to identify and fix CSS issues efficiently

✔ **Responsive Design** - Mobile-first approach and cross-device compatibility

---

## 📚 Additional Resources

### Browser Support
- [Can I Use](https://caniuse.com/) - Check CSS feature support
- [MDN Web Docs](https://developer.mozilla.org/) - Comprehensive CSS documentation

### Performance Tools
- [CSS Triggers](https://csstriggers.com/) - What triggers layout/reflow
- [PageSpeed Insights](https://pagespeed.web.dev/) - Performance analysis

### Learning Resources
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- [CSS Variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)

---

## 🚀 How to Use This Guide

1. **Start with Basics** - Master questions 1-5 first
2. **Practice Coding** - Don't just read - implement each solution
3. **Understand Concepts** - Focus on "why" not just "how"
4. **Test on Browsers** - Check cross-browser compatibility
5. **Think Performance** - Consider optimization in every solution
6. **Accessibility First** - Always include a11y considerations

---

## 📝 Quick Reference

### Common CSS Units
- `px` - Pixels (absolute)
- `rem` - Root em (relative to root font-size)
- `em` - Relative to parent font-size
- `%` - Percentage of parent
- `vw/vh` - Viewport width/height
- `fr` - Fractional unit (CSS Grid)

### Position Values
- `static` - Default positioning
- `relative` - Relative to normal position
- `absolute` - Relative to positioned parent
- `fixed` - Relative to viewport
- `sticky` - Hybrid of relative and fixed

### Display Values
- `block` - Full width, new line
- `inline` - Inline with content
- `inline-block` - Inline but block properties
- `flex` - Flexbox container
- `grid` - CSS Grid container
- `none` - Hide element

---

**🎉 Happy Coding! Practice these questions to ace your CSS interview!**

*Each question link above leads to a complete, interactive solution with live demos and detailed explanations.*
