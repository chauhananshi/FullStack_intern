import { useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Rating({ storeId, userRating }) {
  const { token } = useContext(AuthContext);
  const [rating, setRating] = useState(userRating || 0);

  const submit = async () => {
    if (rating < 1 || rating > 5) return alert("Rating must be 1-5");

    await axios.post("http://localhost:5000/api/rating", 
      { storeId, value: rating },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    alert("Rating Submitted");
  };

  return (
    <div>
      <input type="number" min="1" max="5" value={rating} onChange={e => setRating(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </div>
  );
}
