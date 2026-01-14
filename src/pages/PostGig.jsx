import { useState } from "react";
import api from "../utils/api";
import { useNavigate } from "react-router-dom";

export default function PostGig() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    budget: "",
  });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/gigs", form);
    navigate("/");
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded shadow">
      <h1 className="text-2xl font-bold mb-4">Post a New Gig</h1>

      <form onSubmit={submit} className="space-y-4">
        <input
          className="w-full border p-2 rounded"
          placeholder="Title"
          required
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          className="w-full border p-2 rounded"
          placeholder="Description"
          required
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          className="w-full border p-2 rounded"
          placeholder="Budget"
          required
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Publish Gig
        </button>
      </form>
    </div>
  );
}
