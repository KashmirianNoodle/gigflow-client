import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";

export default function GigBids() {
  const { gigId } = useParams();
  const [bids, setBids] = useState([]);

  useEffect(() => {
    api.get(`/bids/${gigId}`).then(res => setBids(res.data));
  }, [gigId]);

  const hire = async (bidId) => {
    await api.patch(`/bids/${bidId}/hire`);

    setBids(bids.map(b =>
      b._id === bidId
        ? { ...b, status: "hired" }
        : { ...b, status: "rejected" }
    ));
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Bids</h1>

      {bids.map(bid => (
        <div key={bid._id} className="bg-white p-4 rounded shadow mb-3">
          <p className="font-semibold">₹{bid.price}</p>
          <p>{bid.message}</p>
          <p className="text-sm text-gray-500">Status: {bid.status}</p>

          {bid.status === "pending" && (
            <button
              onClick={() => hire(bid._id)}
              className="mt-2 bg-green-600 text-white px-3 py-1 rounded"
            >
              Hire
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
