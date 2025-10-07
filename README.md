# Shiyun's Personal Website

A modern, responsive personal website built with Next.js, TailwindCSS, and shadcn/ui. Designed for personal branding and documentation of my journey as a solo developer in a startup.

## Features

- **Modern Design**: Clean, minimalist aesthetic inspired by Huly's official website
- **Dark Mode**: Default dark theme with subtle accents and contrast
- **Responsive**: Mobile-first design that works on all devices
- **Multi-page Layout**: Home, About, Blog, and Portfolio pages
- **Blog System**: Markdown-based blog with easy content management
- **SEO Optimized**: Meta tags, Open Graph, and Twitter Card support
- **Custom Typography**: Playfair Display for headings, Inter for body text
- **Smooth Animations**: Subtle micro-interactions and hover effects

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: TailwindCSS with custom design system
- **Components**: shadcn/ui for consistent, accessible components
- **Typography**: Google Fonts (Playfair Display, Inter)
- **Content**: Markdown files for blog posts
- **Deployment**: Ready for Vercel, Netlify, or GitHub Pages

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── about/             # About page
│   ├── blog/              # Blog pages
│   │   └── [slug]/        # Individual blog posts
│   ├── portfolio/         # Portfolio page
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── navigation.tsx    # Navigation component
│   └── footer.tsx        # Footer component
├── content/              # Content files
│   └── blog/             # Markdown blog posts
└── lib/                  # Utility functions
    ├── blog.ts           # Blog utilities
    └── utils.ts          # General utilities
```

## Customization

### Adding Blog Posts

1. Create a new markdown file in `src/content/blog/`
2. Add frontmatter with title, date, excerpt, and tags
3. Write your content in markdown
4. The post will automatically appear on the blog page

Example blog post:
```markdown
---
title: "My Blog Post"
date: "2024-01-15"
excerpt: "A brief description of the post"
tags: ["tag1", "tag2"]
---

Your blog post content here...
```

### Updating Personal Information

- **About page**: Edit `src/app/about/page.tsx`
- **Home page**: Edit `src/app/page.tsx`
- **Portfolio**: Edit `src/app/portfolio/page.tsx`
- **Contact links**: Update in `src/components/footer.tsx` and `src/app/about/page.tsx`

### Styling

- **Global styles**: Edit `src/app/globals.css`
- **Design system**: Modify `tailwind.config.ts`
- **Component styles**: Use Tailwind classes or create custom CSS

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify

### GitHub Pages

1. Update `next.config.ts` for static export
2. Run `npm run build && npm run export`
3. Deploy the `out` folder to GitHub Pages

## SEO Configuration

The website includes comprehensive SEO optimization:

- Meta tags for all pages
- Open Graph tags for social sharing
- Twitter Card support
- Structured data markup
- Sitemap generation (can be added)

## Performance

- Optimized images and fonts
- Lazy loading for components
- Minimal JavaScript bundle
- Fast loading times

## License

This project is open source and available under the [MIT License](LICENSE).

## Contact

- **GitHub**: [@shiyun](https://github.com/shiyun)
- **LinkedIn**: [shiyun](https://linkedin.com/in/shiyun)
- **Website**: [shiyun.dev](https://shiyun.dev)