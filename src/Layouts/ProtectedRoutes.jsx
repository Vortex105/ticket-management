import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import AppLayout from "./AppLayout";

export default function ProtectedRoute({ children }) {
    const navigate = useNavigate();

    const notify = (message) => {
    toast.error(message, {
        duration: 2000,
        style: {
            background: "#333",
            color: "#fff",
        },
    });
  }

  const session = localStorage.getItem("ticketapp_session");
  const currentUser = localStorage.getItem("current_user");

  if (!session || session !== "true" || !currentUser) {
    // Clear any invalid session data
    localStorage.removeItem("ticketapp_session");
      localStorage.removeItem("current_user");
      
    notify("Your session has expired, Please log in to access this page.");
      setTimeout(() => {
          navigate("/auth/login", { replace: true });
        }, 1500);
  }

    return (
        <AppLayout>
            {children}
        </AppLayout>
    )
    
}
