import BlogCard from './components/BlogCard';
import HomeTitle from './components/HomeTittle';
import Pagination from './components/Pagination';

type Post = {
  id: number;
  title: string;
  body: string;
};

const PER_PAGE = 6;

export default async function HomePage({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const { page } = await searchParams;
  const currentPage = Number(page) || 1;

  const res = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=30',
    { next: { revalidate: 60 } }
  );
  const posts: Post[] = await res.json();

  const start = (currentPage - 1) * PER_PAGE;
  const visiblePosts = posts.slice(start, start + PER_PAGE);
  const totalPages = Math.ceil(posts.length / PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <HomeTitle />

      <div className="grid md:grid-cols-2 gap-6">
        {visiblePosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>

      <Pagination page={currentPage} total={totalPages} />
    </div>
  );
}
