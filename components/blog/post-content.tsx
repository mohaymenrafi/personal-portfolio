'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import TagBadge from './tag-badge';
import type { Post } from '@/lib/types';

interface Adjacent {
  prev: { title: string; slug: string } | null;
  next: { title: string; slug: string } | null;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });
}

// Each result remembers which slug it belongs to, so moving to another post
// shows "loading" until that post's response arrives.
type Result =
  | { slug: string; status: 'failed' }
  | { slug: string; status: 'ready'; post: Post; adjacent: Adjacent };

const NO_ADJACENT: Adjacent = { prev: null, next: null };

export default function PostContent({ slug }: { slug: string }) {
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const base = process.env.NEXT_PUBLIC_API_URL;
    const opts = { cache: 'no-store', signal: controller.signal } as const;

    Promise.all([
      fetch(`${base}/api/posts/${slug}`, opts).then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<Post>;
      }),
      // Prev/next links are optional: a failure here should not hide the post.
      fetch(`${base}/api/posts/${slug}/adjacent`, opts)
        .then((res) => (res.ok ? (res.json() as Promise<Adjacent>) : NO_ADJACENT))
        .catch(() => NO_ADJACENT),
    ])
      .then(([post, adjacent]) => setResult({ slug, status: 'ready', post, adjacent }))
      .catch(() => {
        if (!controller.signal.aborted) setResult({ slug, status: 'failed' });
      });

    return () => controller.abort();
  }, [slug]);

  const state = result?.slug === slug ? result : { status: 'loading' as const };

  if (state.status === 'failed') {
    return (
      <p className="text-muted-foreground text-center py-32">
        Couldn&apos;t load this post. Please try again later.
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
        <p className="text-sm text-muted-foreground font-mono">Loading post…</p>
      </div>
    );
  }

  const { post, adjacent } = state;

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-4">
        {post.tags.map((tag) => <TagBadge key={tag.id} tag={tag} />)}
      </div>

      <h1 className="text-3xl md:text-4xl font-semibold text-foreground leading-tight mb-3">
        {post.title}
      </h1>

      <p className="text-sm text-muted-foreground font-mono mb-8">
        {formatDate(post.createdAt)}
      </p>

      {post.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden rounded-lg mb-10">
          <Image src={post.coverImage} alt={post.title} fill className="object-cover" priority />
        </div>
      )}

      <div
        className="prose prose-slate dark:prose-invert max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {(adjacent.prev || adjacent.next) && (
        <nav className="flex items-start justify-between gap-4 mt-16 pt-8 border-t border-border">
          {adjacent.prev ? (
            <Link href={`/blog/${adjacent.prev.slug}`} className="group flex flex-col gap-1 max-w-[45%]">
              <span className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">← Previous</span>
              <span className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">{adjacent.prev.title}</span>
            </Link>
          ) : <span />}

          {adjacent.next ? (
            <Link href={`/blog/${adjacent.next.slug}`} className="group flex flex-col gap-1 items-end text-right max-w-[45%]">
              <span className="font-mono text-xs text-muted-foreground group-hover:text-primary transition-colors">Next →</span>
              <span className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">{adjacent.next.title}</span>
            </Link>
          ) : <span />}
        </nav>
      )}
    </>
  );
}
