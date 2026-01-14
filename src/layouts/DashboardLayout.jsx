import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { socket } from "../api/socket";
import {useEffect } from "react";

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

    useEffect(() => {
    socket.on("hired", ({ title }) => {
        alert(`🎉 You have been hired for "${title}"!`);
    });

    return () => socket.off("hired");
    }, []);
  
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-2xl font-bold mb-8">GigFlow</h2>

        <nav className="space-y-3">
          <button onClick={() => navigate("/")} className="block w-full text-left hover:text-blue-400">
            🧳 Gigs
          </button>
          <button onClick={() => navigate("/post-gig")} className="block w-full text-left hover:text-blue-400">
            ➕ Post Gig
          </button>
        </nav>

        <button
          onClick={logout}
          className="mt-10 text-sm text-red-400 hover:text-red-500"
        >
          Logout
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
