# Excelia University

Excelia University is a modern university website built with React, TypeScript, Vite, and Tailwind CSS. It presents admissions information, academic departments, faculty profiles, campus events, student life, and contact details in a polished single-page application.

## Features

- Responsive university website with dedicated pages for Home, About, Departments, Admissions, Faculty, Events, Gallery, and Contact
- Shared hero, navigation, footer, and layout components
- Light and dark theme toggle with persisted preference
- Search and department filtering on the faculty page
- Downloadable admissions fee structure PDF
- Animated page sections and transitions
- Gallery filtering with lightbox preview
- Custom 404 page

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Motion
- Lucide React
- jsPDF

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL shown in the terminal, typically `http://localhost:3000`.

## Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Project Structure

```text
src/
  components/
  context/
  data/
  pages/
  App.tsx
  index.css
  main.tsx
```

## Highlights

- [src/pages/Home.tsx](src/pages/Home.tsx) contains the main landing page experience
- [src/pages/Admissions.tsx](src/pages/Admissions.tsx) includes the admissions journey and fee PDF generator
- [src/pages/Faculty.tsx](src/pages/Faculty.tsx) provides faculty filtering and directory browsing
- [src/data/collegeData.ts](src/data/collegeData.ts) stores shared content for departments, faculty, events, and gallery images

## Build For Production

```bash
npm run build
```

The production output is generated in the `dist/` folder.

## Notes

- This project is a frontend application and does not currently include a backend or database
- Contact and newsletter actions currently use mailto flows
- Image assets are loaded from remote sources
