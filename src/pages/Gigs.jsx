import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";
import BidModal from "../components/BidModal";
import { useAuth } from "../context/AuthContext";
import { socket } from "../api/socket";

export default function Gigs() {
  const [gigs, setGigs] = useState([]);
  const [selectedGig, setSelectedGig] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const { user } = useAuth();
  const navigate = useNavigate();

  // 🔄 Fetch gigs with filters
  const fetchGigs = async (query = search, s = status) => {
    const res = await api.get("/gigs", {
      params: {
        search: query || undefined,
        status: s || undefined,
      },
    });
    setGigs(res.data);
  };

  // Initial load + socket refresh
  useEffect(() => {
    fetchGigs();

    socket.on("gigUpdated", fetchGigs);
    return () => socket.off("gigUpdated");
  }, []);

  // 🔍 Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchGigs(search, status);
    }, 400);

    return () => clearTimeout(timer);
  }, [search, status]);

  return (
    <>
      <h1 className="text-2xl font-bold mb-4">Available Gigs</h1>

      {/* 🔍 Search & Filter */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search jobs by title..."
          className="border p-2 rounded w-72"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">All</option>
          <option value="open">Open</option>
          <option value="assigned">Assigned</option>
        </select>
      </div>

      {/* 📦 Gigs */}
      <div className="grid md:grid-cols-3 gap-6">
        {gigs.map((gig) => {
          const isOwner = gig.postedBy?._id === user?._id || gig.postedBy === user._id;

          return (
            <div key={gig._id} className="bg-white p-5 rounded shadow">
              <h3 className="font-semibold">{gig.title}</h3>
              <p className="text-sm text-gray-600">{gig.description}</p>
              <p className="mt-2 font-medium">₹{gig.budget}</p>

              {/* Client */}
              {isOwner && (
                <button
                  onClick={() => navigate(`/gigs/${gig._id}/bids`)}
                  className="mt-3 text-sm text-purple-600"
                >
                  View Bids
                </button>
              )}

              {/* Freelancer */}
              {!isOwner && gig.status === "open" && (
                <button
                  onClick={() => setSelectedGig(gig)}
                  className="mt-3 text-blue-600"
                >
                  Place Bid
                </button>
              )}

              <div className="mt-2 text-xs text-gray-500">
                Status: {gig.status}
              </div>
            </div>
          );
        })}
      </div>

      {/* 💰 Bid Modal */}
      {selectedGig && (
        <BidModal
          gig={selectedGig}
          onClose={() => setSelectedGig(null)}
        />
      )}
    </>
  );
}
