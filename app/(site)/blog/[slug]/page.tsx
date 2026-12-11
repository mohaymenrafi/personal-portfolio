import type { Metadata } from 'next';
import Link from 'next/link';
import PostContent from '@/components/blog/post-content';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/posts/${slug}`,
      { next: { revalidate: 60 } },
    );
    if (!res.ok) return { title: 'Blog' };
    const post = await res.json();
    const url = `https://mhabdullah.vercel.app/blog/${slug}`;
    const images = post.coverImage
      ? [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }]
      : [];
    return {
      title: post.title,
      description: post.excerpt ?? undefined,
      openGraph: {
        title: post.title,
        description: post.excerpt ?? undefined,
        url,
        type: 'article',
        images,
      },
      twitter: {
        card: 'summary_large_image',
        title: post.title,
        description: post.excerpt ?? undefined,
        images: post.coverImage ? [post.coverImage] : [],
      },
    };
  } catch {
    return { title: 'Blog' };
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  return (
    <article className="mx-auto max-w-3xl pb-24 pt-32">
      <Link
        href="/blog"
        className="mb-10 inline-flex items-center gap-1 text-sm text-tide transition-colors hover:text-foam"
      >
        ← Back to blog
      </Link>

      <PostContent slug={slug} />
    </article>
  );
}
