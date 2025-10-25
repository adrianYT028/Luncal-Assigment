# UI Assignment Project

A responsive profile and gallery widget application built with Next.js and Tailwind CSS.

## Features

- Responsive tabbed profile widget with About Me, Experiences, and Recommended sections
- Interactive gallery with carousel navigation
- Image upload functionality
- Optimized for laptop screens (768px and above)
- Clean, modern UI with smooth transitions

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (icons)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ProfileWidget.tsx
│   └── GalleryWidget.tsx
├── public/
├── package.json
└── tailwind.config.ts
```

## Deployment

This project can be deployed on Vercel, Netlify, or any platform supporting Next.js applications.

For Vercel deployment:
```bash
vercel
```

## License

MIT
