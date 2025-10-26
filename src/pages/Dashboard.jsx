import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { use, useEffect, useState } from "react";

export default function Dashboard() {
    const navigate = useNavigate();
    
    const [tickets, setTickets] = useState(JSON.parse(localStorage.getItem("ticketapp_tickets")) || []);
    const [openTickets, setOpenTickets] = useState(tickets.filter(ticket => ticket.status === "open") || []);
    const [inProgressTickets, setInProgressTickets] = useState(tickets.filter(ticket => ticket.status === "in_progress") || []);
    const [closedTickets, setClosedTickets] = useState(tickets.filter(ticket => ticket.status === "closed") || []);

    useEffect(() => {
        setOpenTickets(tickets.filter(ticket => ticket.status === "open"));
        setInProgressTickets(tickets.filter(ticket => ticket.status === "in_progress"));
        setClosedTickets(tickets.filter(ticket => ticket.status === "closed"));
    }, [tickets]);
    

  const stats = [
    { title: "Total Tickets", value: tickets.length, status: "default" },
    { title: "Open Tickets", value: openTickets.length, status: "open" },
    { title: "In Progress", value: inProgressTickets.length, status: "in_progress" },
    { title: "Resolved", value: closedTickets.length, status: "closed" },
  ];

  const logout = () => {
    // Clear all session-related data
    localStorage.removeItem("ticketapp_session");
    localStorage.removeItem("current_user");
    navigate("/auth/login");
  };

  return (
    <div className="min-h-screen w-full bg-background text-text px-6 py-10 flex flex-col items-center">
      
      <div className="max-w-5xl w-full">
        <h1 className="text-2xl md:text-4xl font-bold">
          Welcome to <span className="text-primary">ZenTickets</span> 👋
        </h1>

        <p className="mt-2 text-text-light">
          Stay on top of your ticket workflow, champ 💪
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-10">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border p-6 rounded-xl shadow flex flex-col items-center"
            >
              <p className="text-sm text-text-light">{stat.title}</p>
              <p className="text-3xl font-bold mt-2">{stat.value}</p>

              {/* status styling */}
              {stat.status !== "default" && (
                <span className={`
                  px-3 py-1 text-xs rounded-full mt-3 font-semibold
                  ${stat.status === "open" && "bg-green-500/20 text-green-600"}
                  ${stat.status === "in_progress" && "bg-amber-500/20 text-amber-600"}
                  ${stat.status === "closed" && "bg-gray-400/30 text-gray-700"}
                `}>
                  {stat.status}
                </span>
              )}
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex justify-between mt-10">
          <Link to="/tickets" className="text-primary font-medium hover:underline">
            Manage Tickets →
          </Link>

          <button onClick={logout}
            className="text-sm bg-red-500 text-white px-4 py-2 rounded-lg hover:opacity-90 transition">
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}
