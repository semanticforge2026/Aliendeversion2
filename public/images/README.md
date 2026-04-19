# Aliende — Image Asset Directory

## ⚠️ READ BEFORE ADDING ANY IMAGE

This directory defines the canonical image structure for the Aliende website.
All production images live here under `public/images/`. Next.js serves everything
under `public/` at the root URL (e.g. `/images/hero/hero-main.webp`).

---

## Required Format

| Format | Use case |
|--------|----------|
| **WebP** | All photographs and editorial visuals (best quality/size ratio) |
| **AVIF** | Optional, for highest compression where browser support is priority |
| **SVG** | Logos, icons, brand marks only |
| **PNG** | Only if transparency is required and WebP is not an option |

✅ Always export at **2× resolution** (retina). Next.js `<Image />` downscales for non-retina.
✅ Use **progressive loading** settings in your export tool.
✅ Target: hero images < 200KB after compression, bento images < 120KB each.

---

## Directory Structure & File Naming Convention

```
public/
└── images/
    │
    ├── hero/
    │   ├── hero-main.webp          ← Homepage hero visual (right-side panel)
    │   │   Recommended: 1600×1200px (4:3 ratio). Abstract, premium, editorial.
    │   │   Replaces: the dashed placeholder in the HomePage hero section.
    │   │
    │   └── hero-bg-texture.webp    ← Optional subtle background texture (full-bleed)
    │
    ├── about/
    │   ├── about-bento-01.webp     ← Row 1 right panel ("Infrastructure Schematic")
    │   │   Recommended: 960×960px (square). Abstract architecture visualization.
    │   │
    │   ├── about-bento-02.webp     ← AaaS dark card visual panel
    │   │   Recommended: 1200×900px (4:3). Digital human / avatar render.
    │   │
    │   ├── about-bento-03.webp     ← Row 4 right panel ("Performance Graph")
    │   │   Recommended: 800×800px (square). Data/metrics abstract.
    │   │
    │   └── about-bento-04.webp     ← Row 5 right panel ("System Architecture")
    │       Recommended: 960×960px (square). Network nodes / tech abstract.
    │
    ├── shared/
    │   ├── og-image.jpg            ← Open Graph fallback image (1200×630px, JPG)
    │   └── aliende-logo.svg        ← SVG logo mark (if needed in social embeds)
    │
    ├── marketplace/
    │   └── [product-slug].webp     ← One image per marketplace product
    │       Naming: matches the content slug, e.g. "financial-reconciliation-agent.webp"
    │       Recommended: 1200×800px (3:2 landscape).
    │
    └── case-studies/
        └── [case-study-slug].webp  ← One image per case study
            Naming: matches the content slug, e.g. "omni-logistics-dispatch-automation.webp"
            Recommended: 1600×900px (16:9 landscape).
```

---

## How to Add a New Image

1. Export your asset in WebP format at 2× intended display size.
2. Name it exactly as shown in the convention above (kebab-case, no spaces, no capitals).
3. Drag it into the correct folder.
4. The Next.js `<Image />` component using that path will automatically serve it.
   No code changes are required if the path matches.

## How to Swap an Existing Image

Simply overwrite the file with the same name. On next build or hot-reload,
Next.js will serve the new file. If you change the filename, update the
`src` prop in the corresponding component.

---

## Compression Tools (Recommended)

- **Squoosh** (free, browser): https://squoosh.app — best for one-off manual exports
- **Sharp** (Node library): used by Next.js under the hood for on-demand optimization
- **ImageOptim** (macOS): drag-and-drop batch compression
- **Photoshop → Export As WebP**: set quality to 80–85% for editorial photo content

---

## DO NOT

- ❌ Place raw PNGs or JPEGs for editorial visuals (use WebP)
- ❌ Commit large uncompressed originals to git (use git-lfs or keep offline)
- ❌ Add images directly to `/src/` — only `/public/images/` is served statically
- ❌ Use `<img>` tags — always use Next.js `<Image />` from `next/image`
