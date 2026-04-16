import Link from 'next/link';
import { Metadata } from 'next';

type Post = {
  id: number;
  title: string;
  body: string;
};

const authors = ['John Doe', 'Jane Smith', 'Admin', 'Editor'];

function getAuthor(id: number) {
  return authors[id % authors.length];
}

function getDate(id: number | string) {
  const numericId = typeof id === 'string' ? parseInt(id) : id;
  const date = new Date(Date.now() - numericId * 86400000);
  return date.toDateString();
}
export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  const post = await res.json();
  return {
    title: post.title + '| BlogApp',
    description: post.body.slice(0, 120),
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
    next: { revalidate: 60 },
  });

  const post: Post = await res.json();

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <Link
        href="/"
        className="text-sm text-blue-600 hover:underline mb-4 inline-block"
      >
        ← Back to blogs
      </Link>
      <img
        src={`https://picsum.photos/seed/${post.id}/900/400`}
        alt="blog"
        className="w-full h-64 object-cover rounded-lg mb-6"
      />
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <div className="text-sm text-gray-500 mb-6">
        {getAuthor(post.id)} · {getDate(post.id)}
      </div>
      <p className="text-lg leading-7 text-gray-800">{post.body}</p>
    </div>
  );
}
