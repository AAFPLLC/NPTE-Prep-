# NPTE Prep Portal

A multi-page study portal for NPTE exam prep, built as static HTML/CSS/JS and
designed to host cleanly on GitHub Pages from a single repository.

## Structure

```
npte-prep-portal/
├── index.html                  Homepage / navigation hub
├── modules/
│   └── musculoskeletal.html    First content module (placeholder content)
├── tools/
│   └── practice-quiz.html      First practice tool (placeholder content)
├── assets/
│   ├── css/style.css           Shared stylesheet (all pages)
│   ├── js/script.js            Shared script (EKG animation, nav highlight)
│   └── images/                 Drop logos/diagrams here
└── README.md
```

## Design concept
"Clinical chart" aesthetic: warm paper background, deep teal header, and a
recurring animated EKG/heartbeat line used as the signature visual motif
(header divider, hover accents).

## Adding a new page
1. Copy `modules/musculoskeletal.html` as a starting template.
2. Update the `<title>`, breadcrumb, and content inside `.module-hero` / `.content-grid`.
3. Add a card linking to it from `index.html`.
4. Keep the `<link rel="stylesheet" href="../assets/css/style.css">` and
   `<script src="../assets/js/script.js">` paths relative to the new file's folder.

## Deploying to GitHub Pages
1. Create a repository (e.g. `npte-prep-portal`) and push these files to it.
2. In the repo: **Settings → Pages → Source → main branch → / (root)**.
3. Your site will be live at `https://<username>.github.io/npte-prep-portal/`.
