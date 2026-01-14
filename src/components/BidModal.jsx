import { useState } from "react";
import api from "../utils/api";

export default function BidModal({ gig, onClose }) {
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");

  const submit = async () => {
    await api.post("/bids", {
      gigId: gig._id,
      price,
      message,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white p-6 rounded w-96">
        <h2 className="text-lg font-bold mb-3">Bid on {gig.title}</h2>

        <input
          className="w-full border p-2 mb-2"
          type="number"
          placeholder="Bid Amount"
          onChange={(e) => setPrice(e.target.value)}
        />

        <textarea
          className="w-full border p-2 mb-4"
          placeholder="Message"
          onChange={(e) => setMessage(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <button onClick={onClose}>Cancel</button>
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-3 py-1 rounded"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
}
