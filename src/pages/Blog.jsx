import { Link } from "react-router-dom";

export default function Blog() {
  const posts = [
    { title: "Best time to visit Jibhi", slug: "best-time-jibhi" },
    { title: "Tirthan Valley guide", slug: "tirthan-guide" },
  ];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Blog</h1>

      {posts.map((p, i) => (
        <Link key={i} to={`/blog/${p.slug}`} className="block mt-4 text-blue-500">
          {p.title}
        </Link>
      ))}
    </div>
  );
}