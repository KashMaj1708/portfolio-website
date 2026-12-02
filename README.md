# Kashyap Majumdar portfolio

A responsive portfolio for ML and RL systems engineering work, with project, experience, skills, resume, and contact sections. Built as a static Vite, React, and TypeScript site for deployment to Render as a Static Site.

## Run locally

```sh
npm install
npm run dev
npm run build
npm run preview
```

## Deploy to Render

1. In Render, choose **New > Blueprint** and connect the `portfolio-website` repository. Render will use `render.yaml`.
2. Alternatively, choose **New > Static Site**, set the build command to `npm ci && npm run build`, and set the publish directory to `dist`.

## Edit content

Update profile information, links, statistics, experience, projects, and skill groups in `src/data/content.ts`. Page layout and styles are in `src/App.tsx` and `styles/global.css`.
