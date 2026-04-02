// components/BlogCard.tsx

import type { FC } from 'react';
import Link from 'next/link';
import { formatDate } from '@/utils/blog-utils';
import type { BlogPostPreview } from '@/types/blog';

interface BlogCardProps {
  post: BlogPostPreview;
  featured?: boolean;
}

/**
 * BlogCard Component
 * Displays a single blog post preview with metadata
 */
export const BlogCard: FC<BlogCardProps> = ({
  post,
  featured = false
}) => {
  return (
    <article
      className={`
        group flex flex-col overflow-hidden rounded-lg border
        border-gray-200 bg-white transition-all duration-300
        hover:shadow-lg dark:border-gray-800 dark:bg-gray-900
        ${featured ? 'md:col-span-2' : ''}
      `}
    >
      {/* Thumbnail */}
      {post.thumbnail && (
        <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-800">
          <img
            src={post.thumbnail}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-6">
        {/* Header */}
        <div>
          <h3 className="mb-2 text-xl font-bold text-gray-900 dark:text-white">
            {post.title}
          </h3>
          <p className="mb-4 line-clamp-2 text-gray-600 dark:text-gray-400">
            {post.description}
          </p>
        </div>

        {/* Metadata */}
        <div className="flex flex-col gap-3">
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-100"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Date and Author */}
          <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
            <time dateTime={post.date}>
              {formatDate(post.date)}
            </time>
            {post.author && (
              <span>{post.author}</span>
            )}
          </div>
        </div>
      </div>

      {/* Link */}
      <Link
        href={`/posts/${post.slug}`}
        className="absolute inset-0 opacity-0"
        aria-label={`Read: ${post.title}`}
      />
    </article>
  );
};

/**
 * BlogGrid Component
 * Displays multiple blog posts in a responsive grid
 */
interface BlogGridProps {
  posts: BlogPostPreview[];
  loading?: boolean;
  emptyMessage?: string;
}

export const BlogGrid: FC<BlogGridProps> = ({
  posts,
  loading = false,
  emptyMessage = 'No posts found.'
}) => {
  if (loading) {
    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800"
            style={{ height: '400px' }}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="rounded-lg border border-gray-200 bg-gray-50 p-12 text-center dark:border-gray-800 dark:bg-gray-900">
        <p className="text-gray-600 dark:text-gray-400">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <div key={post.slug} className="relative">
          <BlogCard
            post={post}
            featured={index === 0}
          />
        </div>
      ))}
    </div>
  );
};

export default BlogCard;
