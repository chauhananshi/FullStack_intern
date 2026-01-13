import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function AdminDashboard() {
  const { token, logout } = useContext(AuthContext);
  const [stats, setStats] = useState({});

  useEffect(() => {
    axios.get("http://localhost:5000/api/admin/dashboard", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setStats(res.data));
  }, []);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Total Users: {stats.users}</p>
      <p>Total Stores: {stats.stores}</p>
      <p>Total Ratings: {stats.ratings}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
