'use client';

import { useEffect, useState } from 'react';
import PostCard from './post-card';
import Pagination from './pagination';
import type { PaginatedPosts } from '@/lib/types';

interface Props {
  page: number;
  search?: string;
}

// Each result remembers which query it belongs to, so a new page or search
// shows "loading" until its own response arrives.
type Result =
  | { query: string; status: 'failed' }
  | { query: string; status: 'ready'; data: PaginatedPosts };

export default function PostsList({ page, search }: Props) {
  const params = new URLSearchParams({ page: String(page), limit: '6' });
  if (search) params.set('search', search);
  const query = params.toString();

  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/posts?${query}`, {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<PaginatedPosts>;
      })
      .then((data) => setResult({ query, status: 'ready', data }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ query, status: 'failed' });
      });

    return () => controller.abort();
  }, [query]);

  const state = result?.query === query ? result : { status: 'loading' as const };

  if (state.status === 'failed') {
    return (
      <p className="text-muted-foreground text-center py-32">
        Couldn&apos;t load posts. Please try again later.
      </p>
    );
  }

  if (state.status === 'loading') {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4 text-center">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-primary animate-bounce"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </div>
        <p className="text-sm text-muted-foreground font-mono">Loading posts…</p>
      </div>
    );
  }

  const { data: posts, totalPages } = state.data;

  if (posts.length === 0) {
    return (
      <p className="text-muted-foreground text-center py-24">
        {search ? `No posts found for "${search}".` : 'No posts published yet. Check back soon.'}
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} basePath="/blog" search={search} />
    </>
  );
}
