import { useState } from "react";

export default function CommentForm() {
  const [selectedRating, setSelectedRating] = useState<number | null>(null);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);

  const ratings = [
    { value: 1, emoji: "😡", color: "#FF0000", label: "Bad" }, // Red angry
    { value: 2, emoji: "😢", color: "#FF8C00", label: "Average" }, // Orange sad
    { value: 3, emoji: "😐", color: "#FFD700", label: "Normal" }, // Yellow neutral
    { value: 4, emoji: "😊", color: "#87CEEB", label: "Nice" }, // Light blue happy
    { value: 5, emoji: "😄", color: "#00D26A", label: "Good" }, // Green very happy
  ];

  return (
    <section className="leave-comment">
      <h3>Add A Comment</h3>
      <form className="comment-form">
        <div className="form-inputs-row">
          <div className="form-inputs-left">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="Name" />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="Email" />
            </div>
          </div>
          <div className="form-inputs-right">
            <div className="form-group">
              <label htmlFor="comment">Comment</label>
              <textarea id="comment" placeholder="Search Anything..." />
            </div>
          </div>
        </div>
        <div className="form-rating-section">
          <label className="rating-label">Rate The Usefulness Of The Article</label>
          <div className="rating-controls">
            <div className="rating-emojis">
              {ratings.map((rating) => {
                const isSelected = selectedRating === rating.value;
                const isHovered = hoveredRating === rating.value;
                
                return (
                  <button
                    key={rating.value}
                    type="button"
                    className={`rating-button ${isSelected ? "selected" : ""} ${isHovered ? "hovered" : ""}`}
                    onClick={() => setSelectedRating(rating.value)}
                    onMouseEnter={() => setHoveredRating(rating.value)}
                    onMouseLeave={() => setHoveredRating(null)}
                    style={{ 
                      backgroundColor: isSelected ? rating.color : "transparent",
                      color: isSelected ? "#ffffff" : rating.color
                    }}
                  >
                    <span className="rating-emoji-icon">{rating.emoji}</span>
                    {isSelected && <span className="rating-label-text">{rating.label}</span>}
                  </button>
                );
              })}
            </div>
            <button type="submit" className="btn-send">
              <span className="btn-icon">💬</span>
              Send
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}


