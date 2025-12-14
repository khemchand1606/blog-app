import { ArticleCard } from "@components/articles/index";
import { articles } from "@constants/articles";

export default function Blog() {
  return (
    <section className="related-section">
      <div className="container">
        <h2 className="related-title">Related articles</h2>
        <div className="related-grid">
          {articles.map((article) => (
            <ArticleCard
              key={article.id}
              id={article.id}
              title={article.title}
              description={article.description}
              author={article.author}
              imageSrc={article.imageSrc}
              imageAlt={article.imageAlt}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
