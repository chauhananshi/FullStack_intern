import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });

  const validate = () => {
    if (form.name.length < 20 || form.name.length > 60) return false;
    if (form.address.length > 400) return false;
    if (!/^(?=.*[A-Z])(?=.*[@#$%^&!]).{8,16}$/.test(form.password)) return false;
    return true;
  };

  const submit = async () => {
    if (!validate()) return alert("Validation failed");

    await axios.post("http://localhost:5000/api/auth/register", form);
    alert("Registered Successfully");
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Name" onChange={e => setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" onChange={e => setForm({ ...form, email: e.target.value })} />
      <input placeholder="Address" onChange={e => setForm({ ...form, address: e.target.value })} />
      <input placeholder="Password" type="password" onChange={e => setForm({ ...form, password: e.target.value })} />
      <button onClick={submit}>Register</button>
    </div>
  );
}
