import RatingIcon from "@icon/RatingIcon";

type TourGuideItemProps = {
  imageSrc: string;
  imageAlt: string;
  name: string;
  location: string;
  rating: number;
};

export default function TourGuideItem({
  imageSrc,
  imageAlt,
  name,
  location,
  rating,
}: TourGuideItemProps) {
  return (
    <div
      className="tour-guide-wrapper"
      style={{ paddingBottom: "1.5rem", marginBottom: "1.5rem" }}
    >
      <div className="tour-guide-item">
        <img src={imageSrc} className="guide-avatar" alt={imageAlt} />
        <div>
          <h4>{name}</h4>
          <div style={{ display: "flex" }}>
            <img
              src="/assets/location-icon.svg"
              style={{ height: 20, width: 20 }}
              alt="location-icon"
            />
            <span
              style={{
                fontSize: "0.88rem",
                color: "#000000",
                lineHeight: "1.25rem",
              }}
            >
              {location}
            </span>
          </div>
        </div>
      </div>
      <div className="rating" style={{ display: "flex", gap: "0.25rem" }}>
        {Array.from({ length: 5 }, (_, index) => (
          <RatingIcon
            key={index}
            style={{
              fill: index < rating ? "#FFBB00" : "#E5E5E5",
            }}
          />
        ))}
        <span>({rating}.0)</span>
      </div>
    </div>
  );
}
