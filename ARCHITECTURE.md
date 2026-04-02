# Project Architecture 🏗️

## Overview

This document outlines the architecture of the Next.js Blog Theme, explaining key design decisions, component structure, data flow, and best practices.

---

## Table of Contents

1. [Philosophy](#philosophy)
2. [Directory Structure](#directory-structure)
3. [Core Components](#core-components)
4. [Data Flow](#data-flow)
5. [Styling Architecture](#styling-architecture)
6. [State Management](#state-management)
7. [Performance Optimization](#performance-optimization)
8. [Type System](#type-system)
9. [Testing Strategy](#testing-strategy)
10. [Deployment](#deployment)

---

## Philosophy

### Design Principles

1. **Type Safety First** - Strict TypeScript for catching errors early
2. **Component Composition** - Small, focused, reusable components
3. **Performance** - Optimize for Core Web Vitals
4. **Developer Experience** - Clear structure and documentation
5. **Accessibility** - WCAG 2.1 AA standards
6. **Maintainability** - Clean code and good separation of concerns

### Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| **Next.js 15** | Best React framework for static blogs with SSG |
| **TypeScript Strict** | Catch errors at compile time |
| **Tailwind CSS** | Utility-first CSS for rapid development |
| **MDX** | Markdown with React components for rich content |
| **Component Composition** | Flexibility and reusability |

---

## Directory Structure

### Root Level Files

```
nextjs-blog-theme/
├── .github/                  # GitHub configuration
│   └── workflows/           # CI/CD pipelines
├── public/                  # Static assets (images, fonts, etc)
├── types/                   # TypeScript type definitions
├── components/              # Reusable React components
├── pages/                   # Next.js pages and routes
├── posts/                   # MDX blog post files
├── styles/                  # Global styles
├── utils/                   # Utility functions
├── hooks/                   # Custom React hooks
├── lib/                     # Library functions
├── __tests__/               # Test files
├── .eslintrc.json          # ESLint configuration
├── .prettierrc.js          # Prettier configuration
├── tsconfig.json           # TypeScript configuration
├── jest.config.js          # Jest configuration
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── package.json            # Project metadata & dependencies
└── README.md               # Project documentation
```

### Component Structure

```
components/
├── common/                 # Shared layout components
│   ├── Header/
│   │   ├── Header.tsx
│   │   └── Navigation.tsx
│   ├── Footer/
│   │   └── Footer.tsx
│   └── Layout.tsx
├── blog/                   # Blog-specific components
│   ├── BlogCard.tsx
│   ├── BlogGrid.tsx
│   ├── PostContent.tsx
│   └── Comments.tsx
└── ui/                     # Reusable UI components
    ├── Button/
    │   └── Button.tsx
    ├── Card/
    │   └── Card.tsx
    └── Badge.tsx
```

### Pages Structure

```
pages/
├── index.tsx               # Home page (/)
├── _app.tsx                # App wrapper
├── _document.tsx           # HTML document
├── _error.tsx              # Error page
├── posts/
│   ├── index.tsx           # All posts (/posts)
│   ├── [slug].tsx          # Individual post (/posts/[slug])
│   └── tag/
│       └── [tag].tsx       # Posts by tag (/posts/tag/[tag])
├── search.tsx              # Search results (/search)
└── 404.tsx                 # Custom 404 page
```

---

## Core Components

### 1. Layout Component

**Purpose**: Wraps all pages with header, footer, and common UI

```typescript
// components/common/Layout.tsx
interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export const Layout: FC<LayoutProps> = ({ children, title }) => {
  return (
    <>
      <Header title={title} />
      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
      <Footer />
    </>
  );
};
```

### 2. BlogCard Component

**Purpose**: Display individual blog post preview

```typescript
interface BlogCardProps {
  post: BlogPostPreview;
  featured?: boolean;
}

export const BlogCard: FC<BlogCardProps> = ({ post, featured }) => {
  // Renders post title, description, date, tags
  // Links to individual post
};
```

### 3. BlogGrid Component

**Purpose**: Display collection of blog posts in grid layout

```typescript
interface BlogGridProps {
  posts: BlogPostPreview[];
  loading?: boolean;
  emptyMessage?: string;
}

export const BlogGrid: FC<BlogGridProps> = ({ 
  posts, 
  loading, 
  emptyMessage 
}) => {
  // Renders BlogCard components in responsive grid
};
```

---

## Data Flow

### Blog Post Data Flow

```
┌─────────────────────────────────────────┐
│   MDX Files in /posts Directory          │
│   (my-post.mdx with frontmatter)        │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│   Parse MDX with gray-matter            │
│   Extract frontmatter & content          │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│   Type-check with BlogPost interface    │
│   Validate required fields               │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│   Utility Functions Process Data        │
│   (sort, filter, search, paginate)      │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│   Pass to Components via Props          │
│   BlogCard, BlogGrid, PostContent       │
└──────────────┬──────────────────────────┘
               │
               ▼
┌─────────────────────────────────────────┐
│   Render HTML & Send to Client          │
│   Next.js serves optimized HTML         │
└─────────────────────────────────────────┘
```

### Component Props Flow

```
Page (_app.tsx)
    ├── Layout
    │   ├── Header
    │   │   └── Navigation (links)
    │   ├── Main Content
    │   │   ├── BlogGrid
    │   │   │   ├── BlogCard (post 1)
    │   │   │   ├── BlogCard (post 2)
    │   │   │   └── BlogCard (post 3)
    │   │   └── Pagination
    │   └── Footer
    │       ├── Links
    │       ├── Social Links
    │       └── Copyright
```

---

## Styling Architecture

### Tailwind CSS Organization

```
Styling Layers:
├── Base Layer
│   ├── HTML resets
│   ├── Default font sizes
│   └── Default spacing
├── Component Layer
│   ├── Button styles
│   ├── Card styles
│   └── Form styles
└── Utility Layer
    ├── Margin/padding
    ├── Colors
    ├── Responsive breakpoints
    └── Dark mode
```

### Dark Mode Implementation

```typescript
// tailwind.config.js
darkMode: 'class',  // Uses class-based dark mode

// HTML
<html className="dark">
  {/* Dark mode enabled */}
</html>

// CSS
<div className="bg-white dark:bg-gray-900">
  {/* White in light, gray in dark */}
</div>
```

### Responsive Design

```typescript
// Mobile-first approach
<div className="
  grid 
  grid-cols-1           // 1 column on mobile
  md:grid-cols-2        // 2 columns on medium screens
  lg:grid-cols-3        // 3 columns on large screens
">
  {/* Content */}
</div>
```

---

## State Management

### Local State

Uses React's built-in `useState` for component state:

```typescript
const [isDarkMode, setIsDarkMode] = useState(false);
const [selectedTag, setSelectedTag] = useState<string | null>(null);
const [searchQuery, setSearchQuery] = useState('');
```

### Theme Context

Global theme state using React Context:

```typescript
// context/ThemeContext.tsx
export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export const ThemeProvider: FC<{ children: ReactNode }> = ({ 
  children 
}) => {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

### Custom Hooks

Encapsulate state and logic:

```typescript
// hooks/usePosts.ts
export const usePosts = () => {
  const [posts, setPosts] = useState<BlogPostPreview[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Fetch or read posts
  }, []);
  
  return { posts, loading };
};
```

---

## Performance Optimization

### Image Optimization

```typescript
import Image from 'next/image';

<Image
  src={thumbnail}
  alt={title}
  width={800}
  height={400}
  priority={featured}  // Load featured images first
  placeholder="blur"   // Show blur while loading
/>
```

### Code Splitting

```typescript
// Dynamic imports for heavy components
const Comments = dynamic(() => import('@/components/Comments'), {
  loading: () => <div>Loading comments...</div>,
  ssr: false  // Load only on client
});
```

### Static Generation

```typescript
// pages/posts/[slug].tsx
export const getStaticProps: GetStaticProps = async ({ params }) => {
  // Generate at build time, not request time
  return {
    props: { post },
    revalidate: 3600  // ISR - revalidate every hour
  };
};

export const getStaticPaths: GetStaticPaths = () => {
  // Pre-generate all post routes at build time
  return {
    paths,
    fallback: 'blocking'
  };
};
```

### Memoization

```typescript
// Prevent unnecessary re-renders
export const BlogCard = memo<BlogCardProps>(({ post, featured }) => {
  return (
    // Component content
  );
});
```

---

## Type System

### Type Organization

```typescript
// types/blog.ts
export interface BlogPost {
  title: string;
  description: string;
  date: string;
  slug: string;
  content: string;
  tags?: string[];
}

// types/component.ts
export interface ButtonProps {
  variant: 'primary' | 'secondary';
  size: 'small' | 'medium' | 'large';
  onClick?: () => void;
}
```

### Type Guards

```typescript
// utils/blog-utils.ts
export const isValidBlogPost = (data: unknown): data is BlogPost => {
  if (typeof data !== 'object' || data === null) return false;
  
  const post = data as Record<string, unknown>;
  return (
    typeof post.title === 'string' &&
    typeof post.description === 'string' &&
    typeof post.date === 'string'
  );
};
```

---

## Testing Strategy

### Unit Testing

Test individual functions:

```typescript
// __tests__/utils/blog-utils.test.ts
describe('slugify', () => {
  it('converts text to URL-friendly slug', () => {
    expect(slugify('My Blog Post')).toBe('my-blog-post');
  });
});
```

### Component Testing

Test component rendering and interaction:

```typescript
// __tests__/components/BlogCard.test.tsx
describe('BlogCard', () => {
  it('renders blog post title', () => {
    const post = { title: 'Test', /* ... */ };
    render(<BlogCard post={post} />);
    expect(screen.getByText('Test')).toBeInTheDocument();
  });
});
```

### Integration Testing

Test components together:

```typescript
describe('BlogGrid with BlogCards', () => {
  it('renders all posts', () => {
    const posts = [{ /* ... */ }, { /* ... */ }];
    render(<BlogGrid posts={posts} />);
    // Verify all posts are rendered
  });
});
```

---

## Deployment

### Build Process

```bash
npm run build
```

Generates:
- Static HTML for all posts
- Optimized JavaScript bundles
- Compressed CSS
- Optimized images

### Hosting Options

#### Netlify
- Automatic deployments from GitHub
- Built-in optimization
- Serverless functions support

#### Vercel
- Creator of Next.js
- Optimal Next.js performance
- Preview deployments

#### Self-hosted
- Full control
- Run on any server
- Requires Node.js

---

## Security Considerations

### Content Security

- Sanitize MDX to prevent XSS
- Validate frontmatter
- Type-check all data

### Environment Variables

- Keep sensitive data in `.env.local`
- Use `NEXT_PUBLIC_` prefix only for safe values
- Never commit `.env.local`

### Dependencies

- Run `npm audit` regularly
- Keep dependencies updated
- Review before updating major versions

---

## Scalability

### Current Capacity

- Supports 100+ blog posts
- ~50KB JavaScript bundle
- <1s First Contentful Paint

### Optimization for Growth

- Implement pagination for 200+ posts
- Add caching for search results
- Consider database if >500 posts
- Add CDN for images

---

## Monitoring & Analytics

### Performance Monitoring

- Track Core Web Vitals
- Monitor page load times
- Analyze user behavior

### Error Tracking

- Log errors to external service
- Monitor GitHub Actions CI/CD
- Track deployment issues

---

## Future Enhancements

### Planned Features

- [ ] Comment system
- [ ] Newsletter signup
- [ ] Social sharing
- [ ] Related posts
- [ ] Reading time estimate
- [ ] Full-text search
- [ ] Analytics dashboard

### Potential Improvements

- [ ] E-commerce integration
- [ ] User authentication
- [ ] Admin dashboard
- [ ] API endpoints
- [ ] Webhooks

---

## Development Workflow

### Local Development

```bash
npm run dev          # Start dev server
npm run type-check   # Type check
npm run lint         # Linting
npm run test         # Testing
```

### CI/CD Pipeline

```
Push to GitHub
    ↓
Run ESLint & TypeScript
    ↓
Run Tests
    ↓
Build Project
    ↓
Deploy (if main branch)
```

---

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev/)
- [MDX Documentation](https://mdxjs.com/)

---

**Last Updated**: April 2, 2026
**Version**: 2.0.0
