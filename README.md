# Naihui Chuang personal homepage - local build

This folder contains the first local implementation of the single-page academic homepage defined in:

`../交付文件/庄乃汇个人主页完整方案与开发交接.md`

## Current status

- Local development only; not connected to GitHub and not published.
- Complete Simplified Chinese, Traditional Chinese, and English content.
- In-place language switching with remembered preference.
- Light and dark themes with remembered preference.
- Responsive one-page layout with no tabs, router, gallery, form, or analytics.
- The mini program appears only as evidence within the fitness-association leadership entry.
- Only the mini-program code has been copied into the site. Private application materials and third-party images are excluded.

## Local preview

Serve the `dist` folder with any local static-file server, then open its local URL. No dependency installation or build step is required.

## Files

```text
site/
├─ dist/
│  ├─ index.html
│  ├─ styles.css
│  ├─ app.js
│  └─ assets/mini-program-code.jpg
├─ qa-output/             # local visual-check screenshots
├─ qa-screenshots.cjs     # optional local visual-check script
└─ README.md
```

## Before public release

1. Add an approved real hero portrait.
2. Add an approved fitness-leadership photograph.
3. Confirm and process one fieldwork photograph.
4. Decide whether a child-safe volunteer photograph or an activity-preparation photograph will be used.
5. Test the mini-program code with an external account and confirm the relationship between “单车英雄” and “车轮上的节拍.”
6. Remove metadata from all public photographs and confirm third-party permissions.
7. Review the compiled/public folder to ensure no application evidence has been copied into it.

Do not publish this folder until the user explicitly authorizes deployment.


## Homepage image workflow

Resize and compress every image before adding or replacing it on the homepage. Keep originals outside the deployed assets. Use only the optimized files in markup, set intrinsic dimensions, and lazy-load below-the-fold images. Preserve QR code readability when compressing.
