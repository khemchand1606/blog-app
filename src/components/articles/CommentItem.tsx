import RatingIcon from "@icon/RatingIcon";

type CommentItemProps = {
  imageSrc: string;
  imageAlt: string;
  name: string;
  rating: number;
  date: string;
  text: string;
};

export default function CommentItem({
  imageSrc,
  imageAlt,
  name,
  rating,
  date,
  text,
}: CommentItemProps) {
  return (
    <div className="comment-item">
      <img src={imageSrc} className="comment-avatar" alt={imageAlt} />
      <div className="comment-content">
        <div>
          <div>
            <h4>{name}</h4>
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
          <p className="comment-date">{date}</p>
        </div>
        <p>{text}</p>
      </div>
    </div>
  );
}
