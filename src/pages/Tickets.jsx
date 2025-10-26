import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getTickets, saveTicket, updateTicket, deleteTicket } from "../utils/ticketStorage";
import toast from 'react-hot-toast';
import { Plus, Edit, Trash2 } from "lucide-react";

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "open",
  });
  const [editingId, setEditingId] = useState(null);
  const userId = localStorage.getItem("userId") || "default-user";

  useEffect(() => {
    refreshTickets();
  }, []);

  const refreshTickets = () => {
    setTickets(getTickets());
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      updateTicket(editingId, { ...formData, userId });
      toast.success("Ticket updated ✅");
    } else {
      saveTicket({ ...formData, userId });
      toast.success("Ticket created 🎉");
    }
    setFormData({ title: "", description: "", status: "open" });
    setEditingId(null);
    refreshTickets();
    };
    
    const handleEdit = (ticket) => {
    setFormData({
        title: ticket.title,
        description: ticket.description,
        status: ticket.status,
    });
    setEditingId(ticket.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      deleteTicket(id);
      toast.success("Ticket deleted 🗑️");
      refreshTickets();
    }
  };

  return (
    <div className="min-h-screen bg-background text-text px-6 py-12 flex justify-center">
      <div className="max-w-5xl w-full space-y-10">
        <h1 className="text-3xl font-bold tracking-tight">🎫 Tickets</h1>

        {/* Form */}
        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .3 }}
          onSubmit={handleSubmit}
          className="bg-card/70 border border-primary p-6 rounded-xl shadow hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">
              {editingId ? "Edit Ticket" : "Create New Ticket"}
            </h2>
            <Plus className="w-5 h-5 text-primary" />
          </div>

          <div className="grid gap-4">
            <input
              type="text"
              placeholder="Ticket title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary/80 rounded-lg bg-background focus:border-open outline-none transition duration-300"
              required
            />

            <textarea
              placeholder="Describe the issue..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="resize-none w-full px-3 py-2 border-2 border-primary/80 rounded-lg bg-background focus:border-open outline-none transition duration-300"
              rows={3}
              required
            />

            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 py-2 border-2 border-primary/80 rounded-lg bg-background focus:border-open outline-none transition duration-300"
            >
              <option value="open">Open</option>
              <option value="in_progress">In Progress</option>
              <option value="closed">Closed</option>
            </select>

            <button
              type="submit"
              className="w-full py-2 bg-primary text-white rounded-lg font-medium hover:opacity-90 transition"
            >
              {editingId ? "Update Ticket" : "Create Ticket"}
            </button>
          </div>
        </motion.form>

        {/* Ticket List */}
        {tickets.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-10 opacity-80"
          >
            <p className="font-medium text-lg mb-2">No tickets yet… 👀</p>
            <p className="text-sm text-text-light">
              Create one using the form above!
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {tickets.map((ticket, i) => (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-card/80 border border-primary p-5 rounded-xl shadow-sm hover:shadow-xl transition-shadow"
              >
                <h3 className="font-semibold text-lg">{ticket.title}</h3>
                <p className="text-sm mt-1 opacity-80 line-clamp-3">
                  {ticket.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  <span className={`text-xs px-3 py-1 rounded-full font-medium
                    ${ticket.status === "open" && "bg-green-500/20 text-green-600"}
                    ${ticket.status === "in_progress" && "bg-amber-500/20 text-amber-600"}
                    ${ticket.status === "closed" && "bg-gray-400/20 text-gray-700"}
                  `}>
                    {ticket.status.replace("_", " ")}
                  </span>
                  <span className="text-xs px-3 py-1 rounded-full bg-blue-500/20 text-blue-600 font-medium">
                    {new Date(ticket.dateCreated).toLocaleDateString()}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex gap-4 mt-4">
                  <button
                    onClick={() => handleEdit(ticket)}
                    className="text-primary text-sm font-medium inline-flex items-center gap-1 hover:underline"
                  >
                    <Edit size={14} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ticket.id)}
                    className="text-red-500 text-sm font-medium inline-flex items-center gap-1 hover:underline"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
