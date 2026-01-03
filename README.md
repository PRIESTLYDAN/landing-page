# Creative Community Platform - Landing Page

A modern, mobile-first landing page for a creative community platform focused on videographers, photographers, and editors.

## Features

- **Clean, minimal design** with neutral colors and creative accents
- **Fully responsive** - optimized for mobile, tablet, and desktop
- **Fast loading** - no heavy dependencies, minimal CSS
- **Accessible** - semantic HTML and ARIA labels
- **Modern typography** - using Inter font from Google Fonts

## Structure

The landing page includes:

1. **Hero Section** - Compelling headline and primary CTA
2. **The Problem** - Pain points section
3. **The Solution** - Value proposition
4. **How It Works** - 3-step process
5. **Who It's For** - Target audience
6. **Early Access** - Email signup form
7. **Footer** - Simple footer

## Setup

1. Open `index.html` in a web browser, or
2. Serve locally using a simple HTTP server:
   ```bash
   # Using Python
   python3 -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   ```

Then visit `http://localhost:8000` in your browser.

## Customization

- **Colors**: Edit CSS variables in `styles.css` (lines 10-18)
- **Content**: Edit text directly in `index.html`
- **Form submission**: Update `script.js` to connect to your backend API

## Form Integration

The email signup form currently logs submissions to the console. To integrate with your backend:

1. Update the form submission handler in `script.js`
2. Replace the setTimeout simulation with an actual API call
3. Add error handling and success messages

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

