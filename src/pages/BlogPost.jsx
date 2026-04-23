import { useParams } from "react-router-dom";

export default function BlogPost() {
  const { slug } = useParams();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{slug}</h1>
      <p>SEO content goes here (1000+ words)</p>
    </div>
  );
}