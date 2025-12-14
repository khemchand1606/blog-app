type ExploreItemProps = {
  imageSrc: string;
  imageAlt: string;
  category: string;
  date: string;
  title: string;
};

export default function ExploreItem({
  imageSrc,
  imageAlt,
  category,
  date,
  title,
}: ExploreItemProps) {
  return (
    <div className="explore-item">
      <img src={imageSrc} className="explore-img" alt={imageAlt} />
      <div className="explore-details">
        <div className="explore-meta">
          <span className="explore-category">{category}</span>
          <span className="explore-separator">|</span>
          <span className="explore-date">{date}</span>
        </div>
        <h4 className="explore-title">{title}</h4>
      </div>
    </div>
  );
}

