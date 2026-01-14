import { useEffect } from "react";
import { socket } from "../api/socket";

export default function Dashboard() {
  useEffect(() => {
    socket.on("hired", (data) => {
      alert(data.message); // replace with toast later
    });

    return () => {
      socket.off("hired");
    };
  }, []);

  return (
    <div>
      <h1>Freelancer Dashboard</h1>
      <p>Waiting for job updates...</p>
    </div>
  );
}
