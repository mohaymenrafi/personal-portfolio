import { Suspense } from 'react';
import type { Metadata } from 'next';
import SearchInput from '@/components/blog/search-input';
import PostsList from '@/components/blog/posts-list';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Thoughts on frontend engineering, React, TypeScript, and building products.',
  openGraph: {
    title: 'Blog — Abdullah Al Mohaymen Rafi',
    description: 'Thoughts on frontend engineering, React, TypeScript, and building products.',
    url: 'https://mhabdullah.vercel.app/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blog — Abdullah Al Mohaymen Rafi',
    description: 'Thoughts on frontend engineering, React, TypeScript, and building products.',
  },
};

interface Props {
  searchParams: Promise<{ page?: string; search?: string }>;
}

export default async function BlogPage({ searchParams }: Props) {
  const { page: pageParam, search } = await searchParams;
  const page = Math.max(1, parseInt(pageParam ?? '1', 10));

  return (
    <section className="mx-auto max-w-5xl pb-24 pt-32">
      <div className="mb-12">
        <h1 className="font-display text-5xl font-semibold tracking-[-0.035em] text-foam md:text-6xl">Writing</h1>
        <p className="mt-4 max-w-lg text-lg text-tide">
          Thoughts on frontend engineering, React, TypeScript, and building products.
        </p>
      </div>

      <div className="mb-8">
        <Suspense>
          <SearchInput />
        </Suspense>
      </div>

      <PostsList page={page} search={search} />
    </section>
  );
}
