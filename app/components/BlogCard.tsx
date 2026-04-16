// import Link from 'next/link';

// type BlogCardProps = {
//   id: number;
//   title: string;
//   body: string;
// };

// export default function BlogCard({ id, title, body }: BlogCardProps) {
//   return (
//     <li className="border rounded p-4 hover:shadow transition">
//       <Link
//         href={`/blog/${id}`}
//         className="text-xl font-semibold text-blue-600 hover:underline"
//       >
//         {title}
//       </Link>
//       <p className="text-gray-600 mt-2">{body}</p>
//     </li>
//   );
// }

import Link from 'next/link';

type Post = {
  id: number;
  title: string;
  body: string;
};

type Props = {
  post: Post;
};

const authors = ['John Doe', 'Jane Smith', 'Admin', 'Editor'];

function getAuthor(id: number) {
  return authors[id % authors.length];
}

function getDate(id: number) {
  const date = new Date(Date.now() - id * 86400000);
  return date.toDateString();
}

export default function BlogCard({ post }: Props) {
  return (
    <div className="border rounded-lg overflow-hidden hover:shadow-lg transition">
      {/* Image */}
      <img
        src={`https://picsum.photos/seed/${post.id}/600/300`}
        alt="blog"
        className="w-full h-48 object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">
          <Link href={`/blog/${post.id}`} className="hover:underline">
            {post.title}
          </Link>
        </h2>

        <p className="text-gray-600 text-sm mb-3">
          {post.body.slice(0, 100)}...
        </p>

        <div className="text-xs text-gray-500 mb-4">
          {getAuthor(post.id)} · {getDate(post.id)}
        </div>

        <Link
          href={`/blog/${post.id}`}
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          Read more →
        </Link>
      </div>
    </div>
  );
}
