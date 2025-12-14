type ExploreItemProps = {
  imageSrc: string;
  imageAlt: string;
  meta: string;
  title: string;
};

export default function ExploreItem({
  imageSrc,
  imageAlt,
  meta,
  title,
}: ExploreItemProps) {
  return (
    <div className="explore-item">
      <img src={imageSrc} className="explore-img" alt={imageAlt} />
      <div className="explore-details">
        <div className="explore-meta">{meta}</div>
        <h4>{title}</h4>
      </div>
    </div>
  );
}




