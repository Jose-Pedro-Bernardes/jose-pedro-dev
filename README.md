# Personal Portfolio

Personal portfolio of José Pedro Bernardes, a Full Stack Developer, built with Next.js and Tailwind CSS.

## 🚀 Tech Stack

* Next.js 16 — App Router + Turbopack
* React 19
* TypeScript
* Tailwind CSS v4
* Jest v30.5.2

## 📁 Project Structure

```text
.
├── public/
│   └── assets/
│       ├── flags/
│       │   ├── br.png
│       │   └── us.png
│       ├── eula.jpg
│       ├── githu.png
│       ├── hamburger.png
│       └── numberbg.png
│
├── src/
│   ├── app/
│   │   ├── how-i-work/
│   │   │   └── page.tsx
│   │   ├── projects/
│   │   │   └── page.tsx
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   ├── home/
│   │   │   ├── AboutMe/
│   │   │   │   └── index.tsx
│   │   │   ├── HeroContent/
│   │   │   │   ├── ImersiveBG/
│   │   │   │   │   └── index.tsx
│   │   │   │   └── index.tsx
│   │   │   └── StackCarousel/
│   │   │       └── index.tsx
│   │   │
│   │   ├── how-i-work/
│   │   │   └── HeroContent/
│   │   │       └── index.tsx
│   │   │
│   │   ├── projects/
│   │   │   └── HeroContent/
│   │   │       └── index.tsx
│   │   │
│   │   └── shared/
│   │       ├── Footer/
│   │       │   └── index.tsx
│   │       └── Header/
│   │           └── index.tsx
│   │
│   └── lib/
│       ├── fonts.ts
│       ├── i18n/
│       │   └── languages.ts
│       └── nav-links.ts
│
├── .gitignore
├── AGENTS.md
├── CLAUDE.md
├── eslint.config.mjs
├── next.config.ts
├── next-env.d.ts
├── package.json
├── package-lock.json
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```


## 🛠️ Getting Started

Clone the repository and install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## 📦 Available Scripts

| Command         | Description                   |
| --------------- | ----------------------------- |
| `npm run dev`   | Starts the development server |
| `npm run build` | Creates the production build  |
| `npm run start` | Runs the production build     |
| `npm run lint`  | Runs ESLint                   |

## 🚧 Roadmap

* [x] Initial project structure
* [x] Header and navigation
* [x] Hero section
* [x] About Me section
* [x] Skills / Stack section
* [x] Projects page
* [x] How I Work page
* [x] Responsive layout
* [x] Language selection
* [x] Deploy to Vercel

## 📄 License

This project is for personal use.

## 📬 Contact

Email: [josepedro.bernardes1@gmail.com](mailto:josepedro.bernardes1@gmail.com)
