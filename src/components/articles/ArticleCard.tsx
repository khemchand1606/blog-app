import React from "react";
import Link from "next/link";

export interface ArticleCardProps {
  id: string;
  title: string;
  description: React.ReactNode;
  author: string;
  imageSrc: string;
  imageAlt: string;
}

export function ArticleCard({
  id,
  title,
  description,
  author,
  imageSrc,
  imageAlt,
}: ArticleCardProps) {
  const renderDescription =
    typeof description === "string" ? <p>{description}</p> : description;

  return (
    <Link href={`/blog/${id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <article className="card" style={{ cursor: "pointer" }}>
        <img src={imageSrc} className="card-img" alt={imageAlt} />
        <div className="card-body">
          <h4>{title}</h4>
          {renderDescription}
          <div className="card-author">By {author}</div>
        </div>
      </article>
    </Link>
  );
}

export default ArticleCard;
