import { FaHeart } from "react-icons/fa";

export default function FavoriteButton() {
  return (
    <button className="favorite-btn" aria-label="Add to favorites">
      <FaHeart color="#ff385c" />
    </button>
  );
}
