# Naga Sheshu Reddy — Personal Developer Portfolio

A responsive, dark editorial portfolio for **LakkiReddy Naga sheshu Reddy**, a Software Engineer and Developer pursuing B.Tech in Computer Science (Big Data Analytics) at Parul University.

The site presents profile information, skills, selected projects, education and career milestones, a downloadable certification, and contact options.

## Highlights

- Responsive layout for desktop, tablet, and mobile
- Dark editorial design with lime accents
- Smooth navigation and scroll progress
- Animated hero canvas and parallax effects
- Custom cursor and magnetic interactions on desktop
- Accessible mobile navigation and skip-navigation link
- SEO metadata and social sharing metadata
- Centralized portfolio content in `js/data.js`

## Featured Projects

| Project | Description | Technology |
| --- | --- | --- |
| [SecondServe](https://secondserve-6z3jlvrbj-sheshu959s-projects.vercel.app/) | AI-powered food recovery platform connecting donors, NGOs, and volunteers | Java, Spring Boot, React, TypeScript, Tailwind CSS, MySQL |
| InsightIQ | AI-powered business intelligence SaaS for dashboards, forecasting, and reporting | React, Node.js, MongoDB, Claude AI, JWT |
| [NEXORA Headphones](https://sheshu959.github.io/nexora/) | Responsive premium headphone product landing page | HTML, CSS |

## Technology

- HTML5
- CSS3
- JavaScript
- Google Fonts
- Static asset hosting
- Vercel configuration

No build step or front-end framework is required.

## Project Structure

```text
naga-sheshu-portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js
│   └── main.js
├── assets/
│   ├── hero-portrait.jpg
│   ├── about-portrait.jpg
│   ├── beyond-prism.jpg
│   ├── secondserve.png
│   ├── insightiq.png
│   ├── nexora.png
│   ├── linkedin-qr.jpg
│   └── Certifications/
├── package.json
├── vercel.json
└── README.md
```

## Run Locally

### Requirements

- A modern browser
- Optional: Python 3 or Node.js

### Python server

```powershell
python -m http.server 5500
```

### Node.js server

```powershell
npm start
```

The `npm start` command uses `npx serve` to serve the project on port `5500`.

Open:

```text
http://localhost:5500
```

You can also open `index.html` directly, although a local server is recommended for consistent asset loading.

## Update Portfolio Content

Most portfolio content is stored in [`js/data.js`](js/data.js).

Update this file to change:

- Profile details
- Skills
- Projects
- Education and milestones
- Social links
- Email and phone information
- Certification and QR assets

For layout or interaction changes, edit:

- `index.html` for page structure
- `css/styles.css` for visual styling
- `js/main.js` for interactions and behavior

Keep image paths relative to the project root when replacing assets.

## Deploy

The project is configured as a static site and can be deployed on Vercel, Netlify, or GitHub Pages.

### Vercel

```powershell
npx vercel
```

Or import the repository in the Vercel dashboard and keep the default static-site settings.

The included `vercel.json` enables clean URLs and long-lived caching for files in `assets/`.

## Contact

- Email: [luckyreddy3214@gmail.com](mailto:luckyreddy3214@gmail.com)
- GitHub: [github.com/sheshu959](https://github.com/sheshu959)
- LinkedIn: [LakkiReddy Sheshu Reddy](https://www.linkedin.com/in/lakkireddy-sheshu-reddy-b409893a7/)

## License

This project is licensed under the MIT License.
