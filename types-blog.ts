// types/blog.ts

/**
 * Blog Post Metadata
 * Represents the frontmatter/metadata of a blog post
 */
export interface BlogPostMetadata {
  title: string;
  description: string;
  date: string;
  author?: string;
  thumbnail?: string;
  tags?: string[];
  slug: string;
}

/**
 * Complete Blog Post with content
 */
export interface BlogPost extends BlogPostMetadata {
  content: string;
}

/**
 * Blog Post for listing/preview
 */
export interface BlogPostPreview {
  title: string;
  description: string;
  date: string;
  author?: string;
  thumbnail?: string;
  tags?: string[];
  slug: string;
}

/**
 * Global blog configuration
 */
export interface GlobalBlogConfig {
  name: string;
  title: string;
  description: string;
  footerText: string;
  theme: 'default' | 'dark' | 'light';
  fontHeadings: 'sans-serif' | 'serif' | 'monospace';
  fontParagraphs: 'sans-serif' | 'serif' | 'monospace';
  author?: string;
  avatar?: string;
}

/**
 * Tag information for blog filtering
 */
export interface BlogTag {
  name: string;
  count: number;
  slug: string;
}

/**
 * Blog statistics for analytics
 */
export interface BlogStats {
  totalPosts: number;
  totalTags: number;
  publishedDate: string;
  lastUpdated: string;
}

/**
 * Pagination configuration
 */
export interface PaginationConfig {
  page: number;
  pageSize: number;
  total: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

/**
 * Paginated blog posts result
 */
export interface PaginatedBlogPosts {
  posts: BlogPostPreview[];
  pagination: PaginationConfig;
}
