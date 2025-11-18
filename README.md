# FreeForm Designer# FreeForm Designer# FreeForm Designer 3D



The intelligent contact lens design system for clinicians.



## Project StructureThe intelligent contact lens design system for clinicians.Professional bilingual landing page with Spline 3D background and Three.js hero lens.



```

FreeForm 3D/

├── index-new.html              # Production HTML (Spline 3D scenes, bilingual)## Project StructureWhat's included

├── css/

│   └── styles-mvp.css          # Production CSS (dark theme, glass morphism, responsive)- `index.html` — page structure and sections

├── js/

│   └── script-mvp.js           # Production JavaScript (language toggle, modals, interactions)```- `css/styles.css` — liquid sky blue theme, futuristic typography, subtle animations

├── Demo_16_eye_update_2.blend   # Contact lens 3D model (Blender source file - 2.3MB)

└── README.md                   # Project documentationFreeForm 3D/- `js/script.js` — Three.js scene (CDN modules) with interactive 3D "lens" assets and scroll-parallax behavior

```

├── index-new.html              # Production HTML (Spline 3D scenes, bilingual)

## Quick Start

├── css/How to run locally

### Local Development

1. Open `index-new.html` directly in your browser│   └── styles-mvp.css          # Production CSS (dark theme, glass morphism, responsive)1. Open `index.html` directly in a modern browser (Chrome/Edge/Firefox). For full module support and better local results, serve the folder with a local static server, for example using Python:

2. No build step required—pure HTML5/CSS3/Vanilla JavaScript

3. All external dependencies load from CDN:├── js/

   - Google Fonts (Poppins, Outfit)

   - Spline Viewer (@splinetool/viewer@1.11.4)│   └── script-mvp.js           # Production JavaScript (language toggle, modals, interactions)```powershell



### Production Deployment├── models/                     # 3D GLTF assets folder (ready for lente.glb)# Windows PowerShell - run from the project folder

Deploy to any static hosting service:

├── lente.fbx                   # Contact lens 3D model (FBX format - convert to GLTF)python -m http.server 8000

```bash

# Files to deploy:├── video_1b3a5e4e-...mp4       # Demo video asset# Then open http://localhost:8000 in your browser

- index-new.html

- css/styles-mvp.css└── README.md                   # Project documentation```

- js/script-mvp.js

``````



**Recommended Hosts**: Netlify, Vercel, GitHub Pages, AWS S3, Azure Static Web AppsNotes & customization



## Features## Quick Start- Three.js modules are loaded from a CDN. To lock versions or run offline, install Three.js locally and update imports.



✅ **Bilingual Support** — English/Italian with localStorage toggle  - The lens models are procedural sphere-based approximations with MeshPhysicalMaterial for a refractive appearance.

✅ **Spline 3D Integration** — Background scene + interactive hero asset  

✅ **Glass Morphism Design** — Modern, premium aesthetic  ### Local Development- To add real geometry (glTF), drop models into an `assets/` folder and load them with `GLTFLoader`.

✅ **Fully Responsive** — Mobile-first, all breakpoints tested  

✅ **Contact Form** — Production-ready email integration point  1. Open `index-new.html` directly in your browser - The demo now attempts to load glTF models (sample public URLs) using `GLTFLoader` with a procedural fallback if loading fails.

✅ **Accessibility** — Semantic HTML5, ARIA labels, keyboard navigation  

2. No build step required—pure HTML5/CSS3/Vanilla JavaScript - Modal overlays open when clicking "Inspect" on model cards or clicking the 3D models. The modal includes specs and can be closed with Escape.

## Design System

3. All external dependencies load from CDN: - Accessibility: the canvas has ARIA attributes and the UI buttons are keyboard focusable; modal focus management and ARIA-hidden are implemented.

### Typography

- **Headings**: Poppins 800 (bold, high contrast)   - Google Fonts (Poppins, Outfit) - The page now includes a language toggle (English/Italian). Translations are handled in `js/script.js` and can be extended there.

- **Body**: Outfit 400-600 (modern, clean)

   - Spline Viewer (@splinetool/viewer@1.11.4) - A demo video modal is available; the demo buttons open a YouTube embed in a modal.

### Colors

| Purpose | Color |

|---------|-------|

| Background | Linear gradient #0a1428 → #050817 |### Production DeploymentNext steps (optional)

| Primary Text | #ffffff (white) |

| Secondary Text | #e0e0e0 (light gray) |Deploy to any static hosting service:- Replace placeholder content with production copy and assets.

| Accent 1 | #2ec4ff (cyan) |

| Accent 2 | #a78bfa (purple) |- Add detailed product overlays when clicking a lens (modal with specs).

| Accent 3 | #f97316 (orange) |

```bash- Add unit tests or CI linting as needed.

### Effects

- **Glass Morphism**: Backdrop blur + transparency# Files to deploy:

- **Text Shadow**: Multi-layer for background contrast

- **Border Radius**: 12-32px for modern card design- index-new.htmlEnjoy exploring the demo!

- css/styles-mvp.css

## Spline 3D Scenes- js/script-mvp.js

```

Two scenes integrate via `@splinetool/viewer@1.11.4` web component:

**Recommended Hosts**: Netlify, Vercel, GitHub Pages, AWS S3, Azure Static Web Apps

| Scene | ID | Purpose |

|-------|-----|---------|## Features

| Background | `xbMcPduMZD-Xonc2` | Full-screen animated gradient |

| Hero Asset | `TeS71Ifk0QMG3wT9` | Interactive 3D eye lens |✅ **Bilingual Support** — English/Italian with localStorage toggle  

✅ **Spline 3D Integration** — Background scene + interactive hero asset  

## 3D Assets✅ **Glass Morphism Design** — Modern, premium aesthetic  

✅ **Fully Responsive** — Mobile-first, all breakpoints tested  

### Blender File (Demo_16_eye_update_2.blend)✅ **Contact Form** — Production-ready email integration point  

The contact lens 3D model is provided in Blender format. To use it:✅ **Video Modal** — YouTube embed with keyboard control (Escape to close)  

✅ **Accessibility** — Semantic HTML5, ARIA labels, keyboard navigation  

1. **Open in Blender**

   - Download and install Blender (free): https://www.blender.org/download/## Design System

   - Open `Demo_16_eye_update_2.blend`

   - Edit and customize the lens model as needed### Typography

- **Headings**: Poppins 800 (bold, high contrast)

2. **Export to GLTF (recommended for web)**- **Body**: Outfit 400-600 (modern, clean)

   - File → Export → glTF 2.0 (.glb)

   - Save to your project assets folder### Colors

   - Load in Three.js/Babylon.js with GLTFLoader| Purpose | Color |

|---------|-------|

3. **Or use Spline directly**| Background | Linear gradient #0a1428 → #050817 |

   - Import the Blender file into Spline (https://spline.design)| Primary Text | #ffffff (white) |

   - Customize the scene| Secondary Text | #e0e0e0 (light gray) |

   - Get the scene ID from Spline| Accent 1 | #2ec4ff (cyan) |

   - Update the scene ID in `index-new.html`| Accent 2 | #a78bfa (purple) |

| Accent 3 | #f97316 (orange) |

## Browser Support

### Effects

- Chrome/Edge (v90+)- **Glass Morphism**: Backdrop blur + transparency

- Firefox (v88+)- **Text Shadow**: Multi-layer for background contrast

- Safari (v14+)- **Border Radius**: 12-32px for modern card design

- Mobile browsers (iOS Safari, Chrome Android)

## Spline 3D Scenes

## Performance

Two scenes integrate via `@splinetool/viewer@1.11.4` web component:

- **Page Load**: ~2-3s (depends on Spline scene complexity)

- **Animations**: 60 FPS| Scene | ID | Purpose |

- **Mobile**: Optimized for 375px+ screens|-------|-----|---------|

| Background | `xbMcPduMZD-Xonc2` | Full-screen animated gradient |

## Development| Hero Asset | `TeS71Ifk0QMG3wT9` | Interactive 3D eye lens |



### File Organization## Optional: 3D Asset Setup

- **HTML**: Single source (`index-new.html`) — structure + bilingual content

- **CSS**: Single source (`styles-mvp.css`) — design system + responsive rules### Convert lente.fbx to GLTF

- **JS**: Single source (`script-mvp.js`) — language toggle, modals, interactions

If you want to use the contact lens 3D model:

### Adding Content

1. Edit `index-new.html` for structure/text1. **Option A: Blender**

2. Update `styles-mvp.css` for styling   - Open Blender

3. Add JS logic to `script-mvp.js`   - Import `lente.fbx`

   - File → Export → glTF 2.0 (.glb)

### Language Support   - Save to `models/lente.glb`

- Manage translations in `js/script-mvp.js`

- Use `data-lang="en"` and `data-lang="it"` attributes2. **Option B: Online Converter**

- User preference saved to localStorage   - Visit: https://products.aspose.app/3d/conversion/fbx-to-gltf

   - Upload `lente.fbx`

## Status   - Download `lente.glb`

   - Save to `models/lente.glb`

✅ **Production Ready**

- Clean codebase (only essential files)3. **In HTML**: Load with GLTFLoader

- Blender file included for 3D asset customization   ```javascript

- All legacy files removed   import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@r128/examples/jsm/loaders/GLTFLoader.js';

- Ready for deployment   const loader = new GLTFLoader();

   loader.load('models/lente.glb', (gltf) => {

---     scene.add(gltf.scene);

   });

**Last Updated**: November 18, 2025     ```

**Version**: 1.0.0  

**License**: Proprietary## Browser Support


- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)
- Mobile browsers (iOS Safari, Chrome Android)

## Performance

- **Page Load**: ~2-3s (depends on Spline scene complexity)
- **Animations**: 60 FPS
- **Mobile**: Optimized for 375px+ screens

## Development

### File Organization
- **HTML**: Single source (`index-new.html`) — structure + bilingual content
- **CSS**: Single source (`styles-mvp.css`) — design system + responsive rules
- **JS**: Single source (`script-mvp.js`) — language toggle, modals, interactions

### Adding Content
1. Edit `index-new.html` for structure/text
2. Update `styles-mvp.css` for styling
3. Add JS logic to `script-mvp.js`

### Language Support
- Manage translations in `js/script-mvp.js`
- Use `data-lang="en"` and `data-lang="it"` attributes
- User preference saved to localStorage

## Status

✅ **Production Ready**
- All legacy files removed
- Codebase optimized and clean
- No dead code or broken references
- Ready for deployment

---

**Last Updated**: November 18, 2025  
**Version**: 1.0.0  
**License**: Proprietary
