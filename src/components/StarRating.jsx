import { useState } from "react";

const containerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
};
const starContainerStyle = {
  display: "flex",
  alignItems: "center",
  gap: "4px",
};
const starStyle = {
  liinheHeight: "1",
  margin: "0",
  fontSize: "24px",
  cursor: "pointer",
  color: "gold",
};

export default function StarRating({ maxRating = 5, onSetUserRating }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  function handleSetRating(rating) {
    setRating(rating);
    onSetUserRating(rating);
  }
  return (
    <>
      <div style={containerStyle}>
        <div style={starContainerStyle}>
          {Array.from({ length: maxRating }, (_, i) => (
            <span
              style={starStyle}
              key={i}
              onClick={() => handleSetRating(i + 1)}
              onMouseEnter={() => setHoverRating(i + 1)}
              onMouseLeave={() => setHoverRating(0)}
            >
              {i < rating || i < hoverRating ? "★" : "☆"}
            </span>
          ))}
        </div>
        <p>{hoverRating ? hoverRating : rating}</p>
      </div>
    </>
  );
}
