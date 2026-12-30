# Hamza Rashid Portfolio

A responsive personal portfolio website for Hamza Rashid, a web developer based in Karachi, Pakistan. The project presents his profile, services, skills, featured project, and contact information in a single-page layout.

## Project overview

This is a static front-end website built with:

- HTML5 for page structure and semantic content
- CSS3 for layout, styling, animations, and responsive behavior
- Vanilla JavaScript for navigation, scrolling effects, typing animation, and dynamic year display
- Google Fonts for the Inter and Manrope typefaces
- Font Awesome 6.5.2 for icons

No package manager, build step, framework, or backend is required.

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
- Responsive layouts for desktop, tablet, and mobile screens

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

### File descriptions

- `index.html` - Main document, page content, links, sections, and metadata.
- `style.css` - Core theme, typography, layout, component styling, animations, and desktop styles.
- `responsive.css` - Media queries for tablet and mobile layouts.
- `script.js` - Mobile menu, active navigation, scroll reveal, typing animation, and current year.
- `Assets/` - Portfolio photos and the featured project image.
- `.vscode/settings.json` - Live Server settings for port 5501.
- `.vscode/launch.json` - Chrome debug configuration for `http://localhost:5501`.

## Running locally

### Option 1: VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the Live Server extension if it is not already installed.
3. Open `index.html`.
4. Select **Go Live** or use the Live Server command.
5. Visit `http://localhost:5501` if Live Server uses the configured port.

The project includes Live Server settings for port 5501 and a Chrome launch configuration for the same address.

### Option 2: Open the HTML file directly

Open `index.html` in any modern browser. This works for the local static page, although Live Server is recommended for a consistent local URL and easier testing.

### Option 3: Simple local server

From the project directory, run a static server with Python:

```bash
python -m http.server 5501
```

Then visit:

```text
http://localhost:5501
```

## Customization

### Personal information

Edit the text and links in `index.html`:

- Name and role in the hero section
- Biography and personal details in the About section
- Services and descriptions
- Skill names and percentages
- Email, LinkedIn, GitHub, and Facebook URLs
- Featured project URL and project description
- Footer copyright text

### Images

Place images in the `Assets/` folder and update their `src` values in `index.html`.

The current main images are:

- `Assets/Profile 04.jpg` - Hero portrait
- `Assets/Profile Pic.jpg` - About portrait
- `Assets/bergerhut.png` - Featured project preview

Use descriptive `alt` text whenever replacing an image.

### Theme colors

The main color variables are defined at the top of `style.css`:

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

Change these values to update the main dark theme and gold accent colors.

### Skills

Skill tags are `<span>` elements inside `.skill-tags`. Skill bars use:

```html
<div class="skill">
    <div><span>HTML5</span><span>90%</span></div>
    <div class="bar"><i class="level-90"></i></div>
</div>
```

The corresponding percentage classes are defined in `style.css`. Add a new class if a skill uses a percentage that does not already exist.

### Typing animation

The words shown in the hero typing animation are stored in `script.js`:

```javascript
const words = ["web developer", "frontend developer", "creative problem solver"];
```

Edit this array to change the animated roles.

### Resume links

The current View CV, Download resume, and View resume links use empty `href` values in `index.html`. Add a PDF path or external URL before publishing, for example:

```html
<a href="Assets/Hamza-CV.pdf" target="_blank" rel="noopener">
```

If the PDF is stored in `Assets/`, place it there and update all three resume links.

## JavaScript behavior

`script.js` handles:

- Opening and closing the mobile navigation menu
- Closing the menu when a navigation link is clicked or Escape is pressed
- Updating the fixed header after scrolling
- Highlighting the navigation link for the current section
- Revealing elements when they enter the viewport
- Typing and deleting hero role words
- Respecting `prefers-reduced-motion`
- Replacing the footer year with the current year

The typing animation is disabled for users who prefer reduced motion, and the first role is shown statically instead.

## Accessibility

The project includes:

- Semantic sections and navigation
- A skip-to-content link
- Accessible navigation toggle labels
- `aria-expanded` state updates
- Descriptive image alt text
- `aria-hidden` on decorative icons
- Reduced-motion support
- Keyboard closing of the mobile menu with Escape

When adding new content, preserve semantic heading order, meaningful alt text, visible focus styles, and sufficient color contrast.

## Deployment

Because this project has no build step, it can be deployed to any static hosting service:

- GitHub Pages
- Vercel
- Netlify
- Cloudflare Pages
- Any standard web server

Upload or deploy the project files while keeping the folder structure intact. In particular, keep `Assets/` and the CSS/JavaScript file paths relative to `index.html`.

For GitHub Pages, publish the repository's root folder or the branch containing `index.html`.

## External dependencies

The website loads these resources from CDNs:

- Google Fonts: Inter and Manrope
- Font Awesome 6.5.2

An internet connection is required for those external fonts and icons to load. The page structure and core CSS/JavaScript remain local.

## Browser support

The project uses modern browser features including:

- CSS custom properties
- CSS Grid and Flexbox
- `IntersectionObserver`
- `matchMedia`
- `scroll-behavior`
- Modern JavaScript array and string methods

Use a current version of Chrome, Edge, Firefox, or Safari for the intended experience.

## Maintenance checklist

Before publishing updates:

1. Replace all empty resume links.
2. Confirm email, LinkedIn, GitHub, Facebook, and project URLs.
3. Replace placeholder or outdated personal images.
4. Check the page at desktop, tablet, and mobile widths.
5. Test the mobile menu with mouse and keyboard.
6. Verify reduced-motion behavior.
7. Run an accessibility scan or manual keyboard check.
8. Confirm external CDN resources load.
9. Update the featured project image and URL when the project changes.
