import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/lib/types';
import TagBadge from './tag-badge';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="glass group flex flex-col overflow-hidden transition-transform duration-500 hover:-translate-y-1"
    >
      {post.coverImage && (
        <div className="relative aspect-video w-full overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}

      <div className="flex flex-col flex-1 gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <TagBadge key={tag.id} tag={tag} />
          ))}
        </div>

        <h2 className="font-display text-lg font-semibold leading-snug tracking-[-0.01em] text-foam transition-colors group-hover:text-biolume line-clamp-2">
          {post.title}
        </h2>

        {post.excerpt && (
          <p className="text-sm text-muted-foreground line-clamp-3 flex-1">
            {post.excerpt}
          </p>
        )}

        <p className="text-xs text-muted-foreground font-mono mt-auto">
          {formatDate(post.createdAt)}
        </p>
      </div>
    </Link>
  );
}
