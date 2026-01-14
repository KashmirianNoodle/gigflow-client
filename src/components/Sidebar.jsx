import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    // <aside className="w-64 bg-gray-900 text-white flex flex-col">
    //   <div className="p-6 text-2xl font-bold border-b border-gray-800">
    //     GigFlow
    //   </div>

    //   <nav className="flex-1 p-4 space-y-2">
    //     <Link className="block px-4 py-2 rounded hover:bg-gray-800" to="/">
    //       🧳 Gigs
    //     </Link>
    //     <Link className="block px-4 py-2 rounded hover:bg-gray-800" to="#">
    //       💬 Messages
    //     </Link>
    //     <Link className="block px-4 py-2 rounded hover:bg-gray-800" to="#">
    //       ⚙️ Settings
    //     </Link>
    //   </nav>
    // </aside>
    <Link to="/post-gig" className="block px-4 py-2 hover:bg-gray-800 rounded">
  ➕ Post Gig
</Link>

  );
}
