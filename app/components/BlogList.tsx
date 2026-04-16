import BlogCard from './BlogCard';

type Blog = {
  id: number;
  title: string;
  body: string;
};
type BlogListProps = {
  blogs: Blog[];
};

export default function BlogList({ blogs }: BlogListProps) {
  return (
    <ul className="space-y-4">
      {blogs.map((blog) => (
        <BlogCard key={blog.id} {...blog}></BlogCard>
      ))}
    </ul>
  );
}
