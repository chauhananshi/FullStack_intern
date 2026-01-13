import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function StoreOwnerDashboard() {
  const { token, logout } = useContext(AuthContext);
  const [data, setData] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/store/owner", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setData(res.data));
  }, []);

  return (
    <div>
      <h2>Store Owner Dashboard</h2>
      <p>Average Rating: {data.avgRating}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
