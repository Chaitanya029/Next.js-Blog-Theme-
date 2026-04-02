# Contributing to Next.js Blog Theme 🚀

First off, thank you for considering contributing to the Next.js Blog Theme! It's people like you that make this project such a great tool.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [What should I know before I get started?](#what-should-i-know-before-i-get-started)
- [How Can I Contribute?](#how-can-i-contribute)
- [Styleguides](#styleguides)
- [Pull Request Process](#pull-request-process)
- [Development Setup](#development-setup)

---

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](./CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

---

## What should I know before I get started?

### Project Structure

```
nextjs-blog-theme/
├── components/     # React components
├── pages/          # Next.js pages
├── posts/          # MDX blog posts
├── utils/          # Utility functions
├── types/          # TypeScript types
├── hooks/          # Custom React hooks
├── __tests__/      # Test files
└── styles/         # CSS styles
```

### Technology Stack

- **Framework**: Next.js 15 (React 18)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS 4.x
- **Content**: MDX (Markdown + React)
- **Testing**: Jest + React Testing Library
- **Linting**: ESLint + Prettier
- **CI/CD**: GitHub Actions

### Key Dependencies

- `next` - React framework
- `react` - UI library
- `typescript` - Type safety
- `tailwindcss` - Styling
- `next-mdx-remote` - MDX support
- `jest` - Testing framework

---

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, check the [issue list](https://github.com/Chaitanya029/nextjs-blog-theme/issues) as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

**Example Bug Report:**
```markdown
**Describe the bug**
A clear and concise description of what the bug is.

**To Reproduce**
Steps to reproduce the behavior:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
A clear and concise description of what you expected to happen.

**Screenshots**
If applicable, add screenshots to help explain your problem.

**Environment**
- OS: [e.g., macOS, Ubuntu, Windows]
- Node version: [e.g., 18.17.0]
- npm version: [e.g., 9.0.0]
- Browser: [e.g., Chrome, Firefox, Safari]
```

### Suggesting Enhancements

Enhancement suggestions are tracked as [GitHub issues](https://github.com/Chaitanya029/nextjs-blog-theme/issues). When creating an enhancement suggestion, please include:

- **Use case**: Why would this be useful?
- **Description**: A clear description of the enhancement
- **Examples**: Examples of how it would work
- **Related issues**: Links to related issues or PRs

**Example Enhancement Request:**
```markdown
**Is your feature request related to a problem?**
Description of the problem...

**Describe the solution you'd like**
Clear description of what you want to happen.

**Describe alternatives you've considered**
Alternative solutions or features.

**Additional context**
Any other context or screenshots.
```

### Pull Requests

Pull requests are the best way to propose changes to the codebase. We actively welcome your pull requests:

1. **Fork the repository** and create your branch from `main`
2. **Make your changes** and test thoroughly
3. **Ensure tests pass** and code quality checks pass
4. **Write a clear PR description**
5. **Submit your PR** and respond to any feedback

**Before you start coding:**
- Check if an issue exists for what you want to work on
- Comment on the issue to let others know you're working on it
- Wait for feedback before starting substantial work

---

## Styleguides

### Git Commit Messages

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

**Types:**
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation only changes
- `style`: Changes that don't affect code meaning (formatting, missing semicolons, etc)
- `refactor`: A code change that neither fixes a bug nor adds a feature
- `perf`: A code change that improves performance
- `test`: Adding missing tests or correcting existing tests
- `chore`: Changes to build process, dependencies, or tooling

**Examples:**
```
feat: add search functionality to blog posts
fix: resolve issue with dark mode toggle
docs: update installation instructions
refactor: improve blog post filtering logic
test: add unit tests for BlogCard component
```

### TypeScript Code Style

```typescript
// ✅ Good: Explicit types with proper naming
interface BlogPostProps {
  title: string;
  description: string;
  date: string;
}

const BlogPost: FC<BlogPostProps> = ({ title, description, date }) => {
  return (
    <article>
      <h1>{title}</h1>
      <p>{description}</p>
      <time dateTime={date}>{formatDate(date)}</time>
    </article>
  );
};

// ❌ Bad: Missing types and implicit any
const BlogPost = ({ title, description, date }) => {
  return (
    <article>
      <h1>{title}</h1>
      <p>{description}</p>
      <time>{date}</time>
    </article>
  );
};
```

### React Component Style

```typescript
// ✅ Good: Proper typing and structure
interface Props {
  items: Array<{ id: string; name: string }>;
  onSelect?: (id: string) => void;
}

export const ItemList: FC<Props> = ({ items, onSelect }) => {
  const handleClick = (id: string): void => {
    onSelect?.(id);
  };

  return (
    <ul>
      {items.map(item => (
        <li key={item.id} onClick={() => handleClick(item.id)}>
          {item.name}
        </li>
      ))}
    </ul>
  );
};

// ❌ Bad: Missing types and no key
const ItemList = ({ items, onSelect }) => (
  <ul>
    {items.map(item => (
      <li onClick={() => onSelect(item.id)}>
        {item.name}
      </li>
    ))}
  </ul>
);
```

### Tailwind CSS Classes

```typescript
// ✅ Good: Organized classes
<div className="flex flex-col gap-4 rounded-lg border border-gray-200 bg-white p-6 shadow-md dark:border-gray-800 dark:bg-gray-900">
  <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
    Title
  </h2>
</div>

// ❌ Bad: Unorganized classes
<div className="p-6 bg-white shadow-md rounded-lg border border-gray-200 dark:bg-gray-900 dark:border-gray-800 flex flex-col gap-4">
  <h2 className="text-gray-900 dark:text-white font-semibold text-lg">
    Title
  </h2>
</div>
```

### Documentation Style

Use clear, concise language with proper formatting:

```typescript
/**
 * Validates if a blog post has all required fields
 * @param post - The post object to validate
 * @returns True if post is valid, false otherwise
 * @throws Error if post is null or undefined
 */
export const isValidBlogPost = (post: unknown): boolean => {
  // Implementation
};
```

---

## Pull Request Process

1. **Update** the README.md with any new features or changes to the API
2. **Add tests** for any new functionality
3. **Update** documentation as needed
4. **Ensure all tests pass**:
   ```bash
   npm run validate
   ```
5. **Request review** from maintainers

### PR Checklist

Before submitting your PR, ensure:

- [ ] Code follows the style guidelines
- [ ] You have added tests for new features
- [ ] All tests pass (`npm run test:ci`)
- [ ] TypeScript compiles without errors (`npm run type-check`)
- [ ] ESLint passes (`npm run lint`)
- [ ] Code is formatted with Prettier (`npm run format`)
- [ ] Documentation is updated
- [ ] Commit messages follow Conventional Commits
- [ ] PR description clearly describes the changes

### PR Template

```markdown
## Description
Brief description of what this PR does.

## Related Issues
Closes #(issue number)

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Changes Made
- Change 1
- Change 2
- Change 3

## Testing
How to test these changes:
1. Step 1
2. Step 2
3. Step 3

## Screenshots
If applicable, add screenshots.

## Checklist
- [ ] Tests pass
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] No breaking changes
```

---

## Development Setup

### Prerequisites

- Node.js 18+
- npm 9+ or yarn

### Local Development

```bash
# 1. Fork and clone the repository
git clone https://github.com/your-username/nextjs-blog-theme.git
cd nextjs-blog-theme

# 2. Install dependencies
npm install

# 3. Create environment variables
cp .env.example .env.local

# 4. Start development server
npm run dev

# 5. Open browser
# Visit http://localhost:3000
```

### Running Commands

```bash
# Development server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint
npm run lint:fix

# Formatting
npm run format
npm run format:check

# Testing
npm run test
npm run test:ci

# Building
npm run build
npm run start

# All checks
npm run validate
```

### Creating a Feature Branch

```bash
# Create and checkout a new branch
git checkout -b feature/my-awesome-feature

# Make your changes
git add .
git commit -m "feat: add my awesome feature"

# Push to your fork
git push origin feature/my-awesome-feature

# Create pull request on GitHub
```

### Working with Blog Posts

```bash
# Create a new post
touch posts/my-new-post.mdx

# Add frontmatter and content
# Edit posts/my-new-post.mdx

# Test locally
npm run dev

# View at http://localhost:3000/posts/my-new-post
```

---

## Testing Guidelines

### Writing Tests

All new features should include tests. We use Jest and React Testing Library:

```typescript
// __tests__/components/MyComponent.test.tsx
import { render, screen } from '@testing-library/react';
import MyComponent from '@/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

### Running Tests

```bash
# Watch mode
npm run test

# Single run with coverage
npm run test:ci

# Generate coverage report
npm run test:coverage
```

---

## Documentation

When contributing, please ensure documentation is up-to-date:

- Update README.md for user-facing changes
- Update ARCHITECTURE.md for structural changes
- Add JSDoc comments to functions
- Update type definitions
- Add examples where helpful

---

## Getting Help

- 📖 Check the [documentation](./README.md)
- 💬 Open a [discussion](https://github.com/Chaitanya029/nextjs-blog-theme/discussions)
- 🐛 Check [existing issues](https://github.com/Chaitanya029/nextjs-blog-theme/issues)
- 📧 Email us

---

## Recognition

Contributors will be recognized in:
- README.md contributors section
- GitHub's contributors page
- Release notes

---

## Additional Notes

- Be respectful and inclusive
- Ask questions if something is unclear
- Provide feedback constructively
- Give credit where credit is due

---

**Thank you for contributing to Next.js Blog Theme! 🎉**

Last Updated: April 2, 2026
