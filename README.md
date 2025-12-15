# Blog App

A modern blog application built with Next.js, featuring article listings, detailed blog posts, and an interactive comment system.

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## ✨ Features

- 📝 Article listing and detail pages
- 💬 Interactive comment form with emoji ratings
- 🎨 Modern, responsive UI
- 📱 Mobile-friendly design
- ⚡ Fast page loads with Next.js

## 🛠️ Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **React Markdown** - Markdown content rendering
- **CSS** - Custom styling

## 📁 Project Structure

```
src/
├── components/     # Reusable components
│   └── articles/   # Article-related components
├── constants/      # Data and constants
│   └── articles.ts # Article data
├── pages/          # Next.js pages
│   └── blog/       # Blog routes
├── styles/         # Global styles
└── icon/           # Icon components
```

## 📝 Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm start` - Start production server
- `pnpm lint` - Run ESLint

## 🎯 Key Pages

- `/` - Homepage with article listings
- `/blog` - Blog listing page
- `/blog/[id]` - Individual article page with comments

---

Built with ❤️ using Next.js
