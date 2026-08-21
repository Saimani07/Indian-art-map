# Interactive Art Map of India

An interactive digital atlas exploring the geographic spread, evolution, and cultural significance of Indian art history — built as a **B.Tech CSE (Cyber Security) academic project (CO1, 10 marks)**.

---

## Description

*Interactive Art Map of India* is a single-page, front-end-only web application that plots 20 major Indian art-history locations on an interactive map. Each location can be explored through a detailed profile covering its art tradition, historical period, historical context, artistic features, important works, and cultural significance. The project combines a Leaflet.js interactive map, filterable search, a historical timeline, an art-tradition explorer, and a location comparison tool into one cohesive digital-humanities experience.

## Assignment Objective

The assignment required an interactive digital map highlighting locations significant to Indian art history, with each location offering images, name, region, art form, period, historical context, artists/artisans where relevant, major works, cultural significance, and an educational explanation — in order to **explore the geographic spread and influence of different art styles across India**. This project implements every one of these requirements directly (see *Learning Outcomes* below for a point-by-point mapping).

## Features

- **Interactive Leaflet map** of India with 20 clickable, color-coded markers (colour indicates primary art type)
- **Detailed side-panel/bottom-sheet** for each location: location, art tradition, period, historical context, artistic features, important works, cultural significance, and an image gallery with captions and source attribution
- **Search** across location, state, art form, artist/period keywords, and important works
- **Filter system** by Region, Art Type, and Historical Period, with dynamically updating map markers and a live results counter
- **Reset Map** and **Show All** controls
- **Historical timeline** (Ancient → Early Medieval → Medieval → Mughal/Indo-Islamic → Early Modern → Colonial → Modern) that highlights and focuses the map on matching locations
- **Art Tradition Explorer** cards (Ajanta Painting, Chola Bronze, Mughal Miniature, Madhubani, Pattachitra, Kalamkari, Rajasthani Miniature, Kerala Mural) with "View on Map" jump-to buttons
- **Geographical storytelling** section visualising Geography → Culture → Patronage → Materials → Style
- **Featured Heritage grid** of 8 curated locations
- **Discover a Location** — random-selection button that opens a random matching location
- **Compare Locations** — select up to two locations and view a side-by-side comparison table
- **Journey Through India** — a guided, sequential walkthrough of featured locations
- **Fully responsive** layout (desktop, tablet, mobile) with a bottom-sheet detail panel on small screens
- **Accessible**: semantic HTML, ARIA labelling, visible focus states, keyboard-operable controls, alt text on all images, and `prefers-reduced-motion` support

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Museum-inspired visual design system, responsive layout, animation |
| Vanilla JavaScript (ES6) | Application logic, no framework or build step |
| [Leaflet.js](https://leafletjs.com/) (via CDN) | Interactive map rendering |
| [OpenStreetMap](https://www.openstreetmap.org/) | Basemap tile data |
| Google Fonts — Fraunces & Inter | Display and body typography |

No backend, build tool, or package manager is required.

## Project Structure

```text
interactive-art-map/
│
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js      # structured dataset of all 20 locations, traditions, timeline
│   ├── map.js        # Leaflet map init, markers, filtering, search logic
│   ├── ui.js          # DOM rendering: detail panel, cards, timeline, compare tool
│   └── app.js        # bootstraps the application on page load
├── assets/
│   └── images/       # (reserved for local image assets, if used)
├── README.md
└── LICENSE
```

## How to Run

No installation or build step is required.

**Option 1 — Open directly**
Double-click `index.html` to open it in a modern browser (Chrome, Firefox, Edge, Safari).

**Option 2 — Local server (recommended, avoids browser file:// restrictions)**
```bash
cd interactive-art-map
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```
or with Node.js:
```bash
npx serve .
```

## How to Deploy

Because the project is fully static, it can be deployed to any static hosting provider:

- **GitHub Pages**: push the repository, then enable Pages on the `main` branch (root folder)
- **Netlify / Vercel**: drag-and-drop the project folder, or connect the GitHub repository — no build command is required
- **Any static web host**: upload the folder contents as-is

## Data Sources

Historical information was compiled from general, widely corroborated art-history scholarship on each site (UNESCO World Heritage documentation, standard Indian art-history references, and site-specific archaeological literature). Where dates or attributions are debated among historians, the dataset uses qualifying language such as "generally dated to" or "traditionally associated with" rather than presenting them as settled fact. This project does not fabricate historical claims; all entries reflect mainstream scholarly consensus at a survey level appropriate for an undergraduate assignment.

## Image Attribution

All images are served via Wikimedia Commons' `Special:FilePath` redirector, which resolves to the current hosted version of a named file regardless of its underlying storage path. Each image in the application includes:
- Descriptive alt text
- A caption
- A source line ("Wikimedia Commons")

If an image fails to load (e.g. a filename changes on Commons), the gallery entry hides gracefully rather than showing a broken image icon. For a production/public deployment, individual image URLs in `js/data.js` should be reviewed and, where desired, replaced with locally hosted, licence-cleared copies.

Map tiles are © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, used under the Open Database License.

## Learning Outcomes

This project demonstrates:
1. **Indian art-historical knowledge** — accurate, appropriately qualified coverage of major traditions (rock-cut architecture, temple sculpture, miniature painting, textile and folk crafts, colonial-era movements) across 20 sites and 6 regions.
2. **Geographic and cultural reasoning** — an explicit "Geography → Culture → Patronage → Materials → Style" framework connecting location to artistic outcome.
3. **Front-end web development competency** — a modular, dependency-light JavaScript application (data/map/UI/app separation), working with a third-party mapping library and its event model.
4. **UX and accessibility practice** — responsive layout, keyboard and screen-reader-friendly interaction patterns, and motion-preference handling.
5. **Digital humanities visualization** — translating a text-based body of historical knowledge into an explorable, filterable spatial interface.

## Future Enhancements

- Expand the dataset to Northeast Indian and additional tribal/folk art locations
- Add a multilingual (Hindi/regional language) content toggle
- Integrate a lightweight backend to allow community-submitted locations or corrections
- Add printable/exportable location "field cards" for offline study
- Layer historical trade-route or empire-boundary overlays onto the map

## Screenshots

*(Add screenshots here after running the project locally.)*

- `screenshots/hero.png` — Hero section
- `screenshots/map-view.png` — Interactive map with an open detail panel
- `screenshots/timeline.png` — Historical timeline in use
- `screenshots/mobile.png` — Mobile responsive view

---

**Course Outcome:** CO1 · **Assignment:** Interactive Art Map · **Author:** B.Tech CSE (Cyber Security) student project
