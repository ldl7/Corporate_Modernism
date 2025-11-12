# Corporate Modernism Website

A professional website built following Corporate Modernism design principles - emphasizing clarity, functionality, and trustworthiness through clean, sophisticated design.

## Features

### Design System
- **Color Palette**: Neutral base colors with strategic accent colors
- **Typography**: Inter font family with clear hierarchy
- **Layout**: 12-column responsive grid system
- **Components**: Reusable UI components (buttons, cards, forms)
- **Spacing**: Consistent spacing scale based on 8px grid

### Accessibility
- WCAG AA compliant color contrast
- Semantic HTML structure
- Keyboard navigation support
- Screen reader compatibility
- Focus management
- Skip links for navigation

### Performance
- Optimized CSS with custom properties
- Minimal JavaScript footprint
- Lazy loading for images
- Efficient animations with `prefers-reduced-motion`
- Mobile-first responsive design

### Interactive Features
- Smooth scrolling navigation
- Mobile hamburger menu
- Form validation with real-time feedback
- Hover states and transitions
- Focus indicators for accessibility

## File Structure

```
website/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Complete CSS with design system
├── js/
│   └── main.js         # Interactive functionality
├── images/             # Image assets directory
└── README.md           # This file
```

## Design Principles Applied

### 1. Minimalism
- Clean, uncluttered layouts
- Essential elements only
- Generous whitespace usage

### 2. Typography Hierarchy
- Clear font size scale (12px - 60px)
- Consistent line heights
- Strategic font weights

### 3. Color Strategy
- Neutral base palette
- Strategic accent color usage
- High contrast for accessibility

### 4. Layout & Structure
- Grid-based responsive design
- Consistent spacing patterns
- Balanced asymmetrical layouts

### 5. Professional Aesthetics
- Subtle shadows and borders
- Minimal animations
- Corporate-appropriate imagery

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- Mobile: 320px - 640px
- Tablet: 641px - 1024px
- Desktop: 1025px+
- Large Desktop: 1440px+

## Getting Started

1. Open `index.html` in a web browser
2. Or serve with a local web server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (with http-server)
   npx http-server
   ```

## Customization

### Colors
Modify CSS custom properties in `:root` selector:
```css
:root {
  --color-primary: #111827;
  --color-accent: #2563eb;
  /* ... other colors */
}
```

### Typography
Update font family and sizes:
```css
:root {
  --font-family-primary: 'Your Font', sans-serif;
  --font-size-base: 1rem;
  /* ... other typography */
}
```

### Spacing
Adjust spacing scale:
```css
:root {
  --space-4: 1rem;
  --space-8: 2rem;
  /* ... other spacing */
}
```

## Performance Optimization

- All CSS uses efficient selectors
- JavaScript is vanilla (no framework dependencies)
- Images should be optimized (WebP format recommended)
- Critical CSS is inlined in production
- Fonts are preloaded for performance

## Accessibility Features

- Semantic HTML5 elements
- ARIA labels and roles where needed
- Keyboard navigation support
- Screen reader announcements
- High contrast color scheme
- Focus management for interactive elements

## Testing Checklist

- [ ] Responsive design on all breakpoints
- [ ] Keyboard navigation works
- [ ] Form validation functions correctly
- [ ] Mobile menu operates smoothly
- [ ] All links and buttons are accessible
- [ ] Color contrast meets WCAG AA standards
- [ ] Page loads quickly on slow connections

## License

This project is open source and available under the [MIT License](LICENSE).

## Credits

Built following the Corporate Modernism design guide principles:
- Clean, professional aesthetics
- Functional, user-centered design
- Modern web standards and best practices