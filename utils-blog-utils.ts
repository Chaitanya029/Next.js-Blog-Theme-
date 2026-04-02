// utils/blog-utils.ts

import type { BlogPost, BlogPostPreview, BlogTag } from '@/types/blog';

/**
 * Validates if an object is a valid blog post metadata
 */
export const isValidBlogPost = (
  data: unknown
): data is BlogPost => {
  if (typeof data !== 'object' || data === null) {
    return false;
  }

  const post = data as Record<string, unknown>;

  return (
    typeof post.title === 'string' &&
    typeof post.description === 'string' &&
    typeof post.date === 'string' &&
    typeof post.slug === 'string' &&
    typeof post.content === 'string'
  );
};

/**
 * Formats a date string to readable format
 */
export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    
    if (Number.isNaN(date.getTime())) {
      throw new Error('Invalid date');
    }

    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return dateString;
  }
};

/**
 * Extracts tags from blog posts and counts occurrences
 */
export const extractAndCountTags = (
  posts: BlogPostPreview[]
): BlogTag[] => {
  const tagMap = new Map<string, number>();

  posts.forEach(post => {
    post.tags?.forEach(tag => {
      const currentCount = tagMap.get(tag) ?? 0;
      tagMap.set(tag, currentCount + 1);
    });
  });

  return Array.from(tagMap.entries())
    .map(([name, count]) => ({
      name,
      count,
      slug: slugify(name)
    }))
    .sort((a, b) => b.count - a.count);
};

/**
 * Converts a string to URL-friendly slug
 */
export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
};

/**
 * Filters posts by tag
 */
export const filterPostsByTag = (
  posts: BlogPostPreview[],
  tag: string
): BlogPostPreview[] => {
  return posts.filter(post =>
    post.tags?.some(t => slugify(t) === slugify(tag))
  );
};

/**
 * Sorts posts by date in descending order (newest first)
 */
export const sortPostsByDate = (
  posts: BlogPostPreview[]
): BlogPostPreview[] => {
  return [...posts].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return dateB - dateA;
  });
};

/**
 * Searches posts by title and description
 */
export const searchPosts = (
  posts: BlogPostPreview[],
  query: string
): BlogPostPreview[] => {
  const searchTerm = query.toLowerCase().trim();

  if (searchTerm.length === 0) {
    return posts;
  }

  return posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm) ||
    post.description.toLowerCase().includes(searchTerm) ||
    post.tags?.some(tag =>
      tag.toLowerCase().includes(searchTerm)
    )
  );
};

/**
 * Paginates an array of posts
 */
export const paginatePosts = (
  posts: BlogPostPreview[],
  page: number = 1,
  pageSize: number = 10
): {
  posts: BlogPostPreview[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
} => {
  const total = posts.length;
  const totalPages = Math.ceil(total / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;

  if (page < 1 || page > totalPages) {
    throw new Error(
      `Invalid page number. Expected 1-${totalPages}, got ${page}`
    );
  }

  return {
    posts: posts.slice(startIndex, endIndex),
    total,
    page,
    pageSize,
    totalPages
  };
};

/**
 * Generates a table of contents from markdown content
 */
export const generateTableOfContents = (
  content: string
): Array<{ level: number; title: string; id: string }> => {
  const headingRegex = /^(#{1,6})\s+(.+)$/gm;
  const headings = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const title = match[2];
    const id = slugify(title);

    headings.push({ level, title, id });
  }

  return headings;
};

/**
 * Safely parses environment variables
 */
export const getEnvVariable = (
  key: string,
  defaultValue?: string
): string => {
  const value = process.env[key] ?? defaultValue;

  if (!value) {
    console.warn(
      `Environment variable ${key} is not set and no default provided`
    );
  }

  return value ?? '';
};

/**
 * Type-safe environment variable getter with validation
 */
export const getTypedEnvVariable = <T = string>(
  key: string,
  defaultValue?: T,
  parser?: (value: string) => T
): T => {
  const value = process.env[key];

  if (!value) {
    if (defaultValue !== undefined) {
      return defaultValue;
    }
    throw new Error(
      `Required environment variable ${key} is not set`
    );
  }

  if (parser) {
    return parser(value);
  }

  return value as T;
};
