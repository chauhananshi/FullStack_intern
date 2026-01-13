import { useEffect, useState, useContext } from "react";
import axios from "axios";
import StoreCard from "../components/StoreCard";
import { AuthContext } from "../context/AuthContext";

export default function UserDashboard() {
  const { token, logout } = useContext(AuthContext);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/store", {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setStores(res.data));
  }, []);

  return (
    <div>
      <h2>User Dashboard</h2>
      {stores.map(store => (
        <StoreCard key={store.id} store={store} />
      ))}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
