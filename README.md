# Next.js Blog Theme 📝

[![GitHub License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.x-38B2AC?logo=tailwindcss)](https://tailwindcss.com/)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933?logo=node.js)](https://nodejs.org/)

A modern, fast, and highly customizable blog theme built with **Next.js 15**, **TypeScript**, **Tailwind CSS**, and **MDX**. Perfect for developers, writers, and content creators who want a production-ready blogging solution.

![Blog Theme Preview](./nextjs-blog-theme-preview.png)

---

## ✨ Features

### 🚀 Core Features
- ⚡ **Next.js 15** - Latest React framework with App Router support
- 🎨 **Tailwind CSS 4.x** - Modern utility-first CSS framework
- 📝 **MDX Support** - Write posts with React components inside Markdown
- 🌓 **Dark Mode** - Built-in light and dark theme support
- 📱 **Fully Responsive** - Works perfectly on all devices
- ⌚ **Fast Load Times** - Optimized for performance
- 🔍 **SEO Friendly** - Structured data and meta tags

### 💻 Developer Experience
- 🔷 **TypeScript** - Strict mode for type safety
- ✅ **ESLint & Prettier** - Automated code quality & formatting
- 🧪 **Jest & Testing Library** - Unit and component testing
- 🔄 **CI/CD Pipeline** - GitHub Actions automation
- 📚 **Full Documentation** - Architecture and setup guides
- 🎯 **Component Library** - Reusable, accessible components

### 📊 Blog Features
- 🏷️ **Tag System** - Organize posts with tags
- 🔎 **Search** - Full-text search across posts
- 📄 **Pagination** - Efficient post pagination
- 📅 **Date Filtering** - Sort by publication date
- 🖼️ **Image Optimization** - Next.js Image component
- 📑 **Table of Contents** - Auto-generated TOC for posts
- 👤 **Author Info** - Post metadata (author, date, tags)

### 🎨 Customization
- 🎭 **Theme Variants** - Multiple color schemes
- 🔤 **Font Selection** - Sans-serif, serif, or monospace
- ⚙️ **Easy Configuration** - Environment variables or config files
- 🧩 **Modular Components** - Pick and choose what you need
- 🎨 **Tailwind Customization** - Extend default styles

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/Chaitanya029/nextjs-blog-theme.git
cd nextjs-blog-theme
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Create environment variables**
```bash
cp .env.example .env.local
```

4. **Start the development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open in browser**
Visit `http://localhost:3000` to see your blog!

---

## 📖 Configuration

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_BLOG_NAME=My Awesome Blog
NEXT_PUBLIC_BLOG_TITLE=Welcome to My Blog
NEXT_PUBLIC_BLOG_DESCRIPTION=Sharing my thoughts and ideas
NEXT_PUBLIC_BLOG_FOOTER_TEXT=© 2026 My Blog. All rights reserved.
NEXT_PUBLIC_BLOG_THEME=default
NEXT_PUBLIC_BLOG_FONT_HEADINGS=sans-serif
NEXT_PUBLIC_BLOG_FONT_PARAGRAPHS=sans-serif
```

### Configuration Options

| Variable | Type | Default | Description |
|----------|------|---------|-------------|
| `NEXT_PUBLIC_BLOG_NAME` | string | "Blog" | Blog name displayed in header |
| `NEXT_PUBLIC_BLOG_TITLE` | string | "Blog Title" | Main page title (H1) |
| `NEXT_PUBLIC_BLOG_DESCRIPTION` | string | "" | Blog tagline/description |
| `NEXT_PUBLIC_BLOG_FOOTER_TEXT` | string | "" | Footer copyright text |
| `NEXT_PUBLIC_BLOG_THEME` | string | "default" | Color theme (default/dark/light) |
| `NEXT_PUBLIC_BLOG_FONT_HEADINGS` | string | "sans-serif" | Font for headings |
| `NEXT_PUBLIC_BLOG_FONT_PARAGRAPHS` | string | "sans-serif" | Font for body text |

---

## ✍️ Writing Blog Posts

### Creating a Post

Posts are stored in the `/posts` directory as **MDX files**:

1. **Create a new file** in `/posts`:
```bash
touch posts/my-first-post.mdx
```

2. **Add frontmatter** and content:
```mdx
---
title: My First Post
description: This is my first blog post
date: 2024-01-01
author: John Doe
tags: [Next.js, React, Blogging]
thumbnail: /images/post-thumbnail.jpg
---

# Welcome to My Blog

This is your first post content. You can use **Markdown** and React components!

<button onClick={() => alert('Hello!')}>Click me!</button>
```

### Frontmatter Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `title` | string | ✅ | Post title |
| `description` | string | ✅ | Post excerpt |
| `date` | string | ✅ | Publication date (YYYY-MM-DD) |
| `author` | string | ❌ | Post author |
| `tags` | array | ❌ | Post tags |
| `thumbnail` | string | ❌ | Post thumbnail image URL |

### MDX Features

Write posts with Markdown and React:

```mdx
# Heading 1

## Heading 2

**Bold text** and *italic text*

- List item 1
- List item 2

> Quote

```javascript
// Code blocks with syntax highlighting
console.log('Hello, World!');
```

<CustomComponent prop="value" />
```

---

## 📁 Project Structure

```
nextjs-blog-theme/
├── components/              # Reusable React components
│   ├── common/             # Header, Footer, Layout
│   ├── blog/               # Blog-specific components
│   └── ui/                 # UI components (Button, Card)
├── pages/                  # Next.js pages
│   ├── index.tsx          # Home page
│   ├── posts/             # Blog posts
│   │   └── [slug].tsx     # Dynamic post page
│   └── _app.tsx           # App wrapper
├── posts/                  # MDX blog post files
│   ├── my-first-post.mdx
│   └── ...
├── public/                 # Static assets
├── styles/                 # Global styles
├── utils/                  # Utility functions
├── types/                  # TypeScript type definitions
├── hooks/                  # Custom React hooks
├── lib/                    # Library functions
├── __tests__/              # Test files
├── .github/
│   └── workflows/         # GitHub Actions CI/CD
├── tsconfig.json          # TypeScript config
├── .eslintrc.json         # ESLint config
├── .prettierrc.js         # Prettier config
└── jest.config.js         # Jest config
```

---

## 🛠️ Development

### Available Scripts

```bash
# Development
npm run dev              # Start dev server (http://localhost:3000)
npm run build            # Build for production
npm run start            # Start production server

# Code Quality
npm run type-check       # Check TypeScript types
npm run lint             # Run ESLint
npm run lint:fix         # Fix linting issues
npm run format           # Format code with Prettier
npm run format:check     # Check code formatting

# Testing
npm run test             # Run tests in watch mode
npm run test:ci          # Run tests once with coverage
npm run test:coverage    # Generate coverage report

# Validation
npm run validate         # Run all checks (type-check, lint, test, build)
```

### Development Workflow

1. **Start development server**
```bash
npm run dev
```

2. **Create a new post** in `/posts`:
```bash
touch posts/your-post.mdx
```

3. **Add content** and save
4. **View at** `http://localhost:3000`
5. **Add tests** for components
6. **Commit changes**:
```bash
git add .
git commit -m "feat: add new blog post"
```

---

## 🧪 Testing

This project uses **Jest** and **React Testing Library** for testing.

### Running Tests

```bash
# Watch mode (develop & test)
npm run test

# CI mode (one-time run)
npm run test:ci

# Coverage report
npm run test:coverage
```

### Writing Tests

Create test files in `__tests__` directory:

```typescript
// __tests__/components/BlogCard.test.tsx
import { render, screen } from '@testing-library/react';
import BlogCard from '@/components/blog/BlogCard';

describe('BlogCard', () => {
  it('renders blog post title', () => {
    const post = {
      title: 'Test Post',
      description: 'Test description',
      date: '2024-01-01',
      slug: 'test-post',
    };

    render(<BlogCard post={post} />);
    expect(screen.getByText('Test Post')).toBeInTheDocument();
  });
});
```

---

## 🚀 Deployment

### Deploy to Netlify

1. **Connect repository** to Netlify
2. **Build command**: `npm run build`
3. **Publish directory**: `.next`
4. **Deploy!**

### Deploy to Vercel

1. **Push to GitHub**
2. **Import project** to Vercel
3. **Deploy automatically**

### Environment Variables

Set these in your hosting platform's environment variables section:
- `NEXT_PUBLIC_BLOG_NAME`
- `NEXT_PUBLIC_BLOG_TITLE`
- `NEXT_PUBLIC_BLOG_DESCRIPTION`
- `NEXT_PUBLIC_BLOG_FOOTER_TEXT`
- `NEXT_PUBLIC_BLOG_THEME`
- `NEXT_PUBLIC_BLOG_FONT_HEADINGS`
- `NEXT_PUBLIC_BLOG_FONT_PARAGRAPHS`

---

## 📚 Documentation

- **[ARCHITECTURE.md](./ARCHITECTURE.md)** - Project architecture & design decisions
- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - How to contribute
- **[REFACTORING_PLAN.md](./REFACTORING_PLAN.md)** - Code refactoring improvements
- **[IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)** - Implementation guide

---

## 🎯 Performance

### Page Speed
- ⚡ First Contentful Paint (FCP): < 1s
- ⚡ Largest Contentful Paint (LCP): < 2.5s
- ⚡ Cumulative Layout Shift (CLS): < 0.1

### Bundle Size
- 📦 Initial Bundle: ~45KB (gzipped)
- 📦 Per-page Bundle: ~15KB (gzipped)

### Optimization Techniques
- ✅ Next.js Image optimization
- ✅ Code splitting
- ✅ Dynamic imports
- ✅ Tree shaking
- ✅ Minification

---

## 🔒 Security

- 🔐 Content Security Policy (CSP)
- 🔐 XSS protection
- 🔐 CSRF protection
- 🔐 Security headers
- 🔐 Dependencies audited regularly

Run security audit:
```bash
npm audit
```

---

## 🤝 Contributing

We welcome contributions! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for details on:
- Code of conduct
- How to submit issues
- How to submit pull requests
- Development setup

### Quick Contribute

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit changes** (`git commit -m 'feat: add amazing feature'`)
4. **Push to branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

---

## 📝 License

This project is licensed under the **MIT License** - see [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Content with [MDX](https://mdxjs.com/)
- Hosted on [Netlify](https://netlify.com/) / [Vercel](https://vercel.com/)

---

## 📞 Support

### Getting Help
- 📖 Read the [documentation](./docs)
- 🐛 Check [existing issues](https://github.com/Chaitanya029/nextjs-blog-theme/issues)
- 💬 Open a [new issue](https://github.com/Chaitanya029/nextjs-blog-theme/issues/new)
- 🌐 Visit [discussions](https://github.com/Chaitanya029/nextjs-blog-theme/discussions)

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [MDX Documentation](https://mdxjs.com/)

---

## 🎓 Learning Resources

### Tutorials & Guides
- [Next.js Tutorial](https://nextjs.org/learn)
- [TypeScript for Beginners](https://www.typescriptlang.org/docs/handbook/)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs)
- [React Best Practices](https://react.dev/)

### Video Tutorials
- [Next.js 15 Features](https://www.youtube.com/results?search_query=next.js+15)
- [TypeScript React Guide](https://www.youtube.com/results?search_query=typescript+react)
- [Tailwind CSS Tutorial](https://www.youtube.com/results?search_query=tailwind+css)

---

## 🗺️ Roadmap

### v2.1.0 (Upcoming)
- [ ] Search functionality enhancement
- [ ] Reading time estimation
- [ ] Comment system integration
- [ ] Newsletter signup

### v2.2.0
- [ ] Social sharing buttons
- [ ] Related posts
- [ ] Analytics integration
- [ ] Sitemap generation

### v3.0.0
- [ ] E-commerce integration
- [ ] User authentication
- [ ] Admin dashboard
- [ ] API endpoints

---

## 💬 Feedback

We'd love to hear your feedback! Please:
- ⭐ Star this repository if you find it useful
- 🐛 Report bugs via [issues](https://github.com/Chaitanya029/nextjs-blog-theme/issues)
- 💡 Suggest features via [discussions](https://github.com/Chaitanya029/nextjs-blog-theme/discussions)
- 📧 Email us at [support@example.com](mailto:support@example.com)

---

## 📊 Stats

![GitHub stars](https://img.shields.io/github/stars/Chaitanya029/nextjs-blog-theme?style=social)
![GitHub forks](https://img.shields.io/github/forks/Chaitanya029/nextjs-blog-theme?style=social)
![GitHub watchers](https://img.shields.io/github/watchers/Chaitanya029/nextjs-blog-theme?style=social)

---

**Made with ❤️ by [Chaitanya](https://github.com/Chaitanya029)**

**Last Updated**: April 2, 2026
**Version**: 2.0.0
**Status**: ✅ Production Ready
