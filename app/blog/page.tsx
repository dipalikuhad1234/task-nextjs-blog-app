// import BlogList from '../components/BlogList';

// type Blog = {
//   id: number;
//   title: string;
//   body: string;
// };

// async function getBlogs(): Promise<Blog[]> {
//   const res = await fetch('https://jsonplaceholder.typicode.com/posts', {
//     next: { revalidate: 10 },
//   });
//   console.log('Blog', res);
//   if (!res.ok) throw new Error('Failed to fetch blogs');
//   return res.json();
// }

// export default async function BlogPage() {
//   const blogs = await getBlogs();
//   return (
//     <main className="max-w-4xl mx-auto p-6">
//       <h1 className="text-3xl font-bold mb-6">Blog Post</h1>
//       <BlogList blogs={blogs}></BlogList>
//     </main>
//   );
// }

// import BlogCard from "@/app/components/BlogCard";

// type Post = {
//   id: number;
//   title: string;
//   body: string;
// };

// export default async function HomePage() {
//   const res = await fetch(
//     "https://jsonplaceholder.typicode.com/posts",
//     { next: { revalidate: 60 } }
//   );
//   const posts: Post[] = await res.json();

//   const visiblePosts = posts.slice(0, 10);

//   return (
//     <div className="max-w-6xl mx-auto px-4 py-10">
//       <h1 className="text-3xl font-bold mb-8">Latest Blogs</h1>

//       <div className="grid md:grid-cols-2 gap-6">
//         {visiblePosts.map((post) => (
//           <BlogCard key={post.id} post={post} />
//         ))}
//       </div>
//     </div>
//   );
// }

// package.json

// {
//   "name": "blog-app",
//   "version": "0.1.0",
//   "private": true,
//   "scripts": {
//     "dev": "next dev",
//     "build": "next build",
//     "start": "next start",
//     "lint": "eslint"
//   },
//   "dependencies": {
//     "next": "16.1.1",
//     "react": "19.2.3",
//     "react-dom": "19.2.3",
//     "react-icons": "^5.5.0"
//   },
//   "devDependencies": {
//     "@tailwindcss/postcss": "^4",
//     "@types/node": "^20",
//     "@types/react": "^19",
//     "@types/react-dom": "^19",
//     "eslint": "^9",
//     "eslint-config-next": "16.1.1",
//     "tailwindcss": "^4",
//     "typescript": "^5"
//   }
// }
