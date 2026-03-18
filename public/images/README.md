# /public/images — Image Placement Guide

Place your real images here. Each file below corresponds to a specific section.
After adding images, update the `src` attribute in the relevant page/component
from the Unsplash placeholder URL to the local path listed here.

---

## Required Images

| Filename              | Used In                       | Description                                               | Status      |
|-----------------------|-------------------------------|-----------------------------------------------------------|-------------|
| `hero-banner.jpg`     | Home page hero section        | Wide landscape — trees, forest, or outdoor tree work      | ⬜ Replace   |
| `family-photo.jpg`    | Home about section + About page | Payton family portrait — USE THE REAL PHOTO from old site | ⬜ Replace   |
| `tree-work.jpg`       | Services page hero            | Tree work in progress — arborist or general outdoor scene | ⬜ Replace   |
| `tree-removal.jpg`    | Services: Tree Removal section | Removal in progress or downed tree                        | ⬜ Replace   |
| `tree-pruning.jpg`    | Services: Pruning section     | Arborist pruning / close-up of clean cut                  | ⬜ Optional  |
| `tree-care.jpg`       | Services: Tree Care section   | Root collar area, base of tree, or soil work              | ⬜ Optional  |
| `tree-cabling.jpg`    | Services: Cabling section     | Mature tree with co-dominant stems or large canopy        | ⬜ Optional  |
| `log-milling.jpg`     | Home specialty section + Services: Specialty | Grapple trailer, logs, or timber staging | ⬜ Optional  |

---

## How to Replace a Placeholder

1. Add your real image to this `/public/images/` folder.
2. Open the relevant page file (e.g., `app/page.tsx`).
3. Find the comment `── SWAP IMAGE HERE ──` near the `<Image>` component.
4. Change the `src` attribute from the Unsplash URL to `/images/your-filename.jpg`.

### Example — Home hero:
```tsx
// Before (placeholder):
<Image src="https://images.unsplash.com/photo-...&q=85" ... />

// After (real image):
<Image src="/images/hero-banner.jpg" ... />
```

---

## Image Tips

- **Format:** JPG or WebP preferred. Avoid PNG for photos (larger file size).
- **Quality:** Minimum 1200px wide for section images. Hero should be 1920px+ wide.
- **Compression:** Run images through [squoosh.app](https://squoosh.app) or similar before adding.
- **Aspect ratios:** Hero = 16:9 or wider. Section images = 4:3. About portrait = 3:4 or 4:5.

---

## Old Site Image Sources

The original paytontreeservice.com (Google Sites) images are embedded via Google's CDN.
To extract them:
1. Visit the old site in Chrome.
2. Right-click each image → "Open image in new tab".
3. Save the full-resolution version and place it here with the filename above.
