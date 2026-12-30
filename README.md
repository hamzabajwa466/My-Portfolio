# Hamza Rashid Portfolio

A responsive personal portfolio website for Hamza Rashid, a web developer based in Karachi, Pakistan. The project presents his profile, services, skills, featured project, and contact information in a single-page layout.

## Project overview

This static front-end website is built with HTML5, CSS3, and vanilla JavaScript. It uses Google Fonts, Font Awesome, and no package manager, build step, framework, or backend.

## Features

- Fixed navigation with active-section highlighting
- Responsive mobile navigation menu
- Hero section with animated role text
- About section with personal details
- Web development services cards
- Skills and proficiency bars
- Featured Bergerhut project preview
- Email, LinkedIn, GitHub, and Facebook links
- Scroll reveal animations
- Reduced-motion accessibility support
- Keyboard-friendly mobile menu with Escape-key closing
- Skip-to-content accessibility link
- Automatic footer year update
- Responsive desktop, tablet, and mobile layouts

## Page sections

| Section | ID | Purpose |
| --- | --- | --- |
| Home | `#home` | Introduction, role, social links, and primary actions |
| About | `#about` | Personal biography and basic details |
| Services | `#services` | Front-end, responsive website, and web application services |
| Skills | `#skills` | Skill tags and proficiency bars |
| Projects | `#project` | Featured Bergerhut project |
| Contact | `#contact` | Email and professional contact links |

## Project structure

```text
My Portfolio/
|-- index.html
|-- style.css
|-- responsive.css
|-- script.js
|-- README.md
|-- Assets/
|   |-- Profile 02.png
|   |-- Profile 04.jpg
|   |-- Profile Pic 01.jpg
|   |-- Profile Pic.jpg
|   `-- bergerhut.png
`-- .vscode/
    |-- settings.json
    `-- launch.json
```

- `index.html` - Main document, page content, links, sections, and metadata.
- `style.css` - Core theme, typography, layout, component styling, animations, and desktop styles.
- `responsive.css` - Media queries for tablet and mobile layouts.
- `script.js` - Mobile menu, active navigation, scroll reveal, typing animation, and current year.
- `Assets/` - Portfolio photos and featured project image.
- `.vscode/settings.json` - Live Server settings for port 5501.
- `.vscode/launch.json` - Chrome debug configuration for `http://localhost:5501`.

## Running locally

### VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if needed.
3. Open `index.html`.
4. Select **Go Live**.
5. Visit `http://localhost:5501` if Live Server uses the configured port.

### Simple local server

From the project directory:

```bash
python -m http.server 5501
```

Then visit `http://localhost:5501`.

You can also open `index.html` directly in a modern browser.

## Customization

### Personal information

Edit text and URLs in `index.html`:

- Name and role
- Biography and personal details
- Services and descriptions
- Skill names and percentages
- Email, LinkedIn, GitHub, and Facebook URLs
- Featured project URL and description
- Footer text

### Images

Place images in `Assets/` and update their `src` values in `index.html`. Use descriptive `alt` text when replacing images.

Current main images:

- `Assets/Profile 04.jpg` - Hero portrait
- `Assets/Profile Pic.jpg` - About portrait
- `Assets/bergerhut.png` - Featured project preview

### Theme colors

Main colors are defined at the top of `style.css`:

```css
:root {
    --bg: #0b0d10;
    --surface: #12161b;
    --text: #f4f6f8;
    --muted: #9ba4af;
    --accent: #d89b12;
    --accent-2: #f2b84b;
}
```

### Typing animation

The hero words are stored in `script.js`:

```javascript
const words = ["web developer", "frontend developer", "creative problem solver"];
```

### Resume links

The View CV, Download resume, and View resume links currently use empty `href` values. Add a PDF path or external URL before publishing.

## JavaScript behavior

`script.js` handles:

- Opening and closing the mobile menu
- Closing the menu after navigation clicks or Escape
- Updating the fixed header during scrolling
- Highlighting the current navigation section
- Revealing elements when they enter the viewport
- Typing and deleting hero role words
- Respecting `prefers-reduced-motion`
- Updating the footer year

## Accessibility

The project includes semantic sections, a skip-to-content link, navigation toggle labels, `aria-expanded` updates, descriptive image alt text, decorative icon hiding, reduced-motion support, and Escape-key menu closing.

When adding content, preserve heading order, meaningful alt text, visible focus styles, and sufficient color contrast.

## Deployment

The project has no build step and can be deployed to GitHub Pages, Vercel, Netlify, Cloudflare Pages, or any static web server.

Keep `Assets/` and the CSS/JavaScript paths relative to `index.html`. For GitHub Pages, publish the repository root or the branch containing `index.html`.

## External dependencies

- Google Fonts: Inter and Manrope
- Font Awesome 6.5.2

An internet connection is required for these external fonts and icons.

## Browser support

Use a current version of Chrome, Edge, Firefox, or Safari. The project uses modern CSS Grid, Flexbox, custom properties, `IntersectionObserver`, `matchMedia`, and `scroll-behavior`.

## Maintenance checklist

1. Replace all empty resume links.
2. Confirm email, LinkedIn, GitHub, Facebook, and project URLs.
3. Check desktop, tablet, and mobile layouts.
4. Test the mobile menu with mouse and keyboard.
5. Verify reduced-motion behavior.
6. Run an accessibility scan or manual keyboard check.
7. Confirm external CDN resources load.
8. Update the featured project image and URL when the project changes.
