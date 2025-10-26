import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Home, Grid, Tickets, LogOut } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: "Home", path: "/", icon: Home },
    { label: "Dashboard", path: "/app", icon: Grid },
    { label: "Tickets", path: "/tickets", icon: Tickets },
  ];

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("ticketapp_session");
    localStorage.removeItem("userId");
    navigate("/auth/login");
  };

  return (
    <nav className="w-full bg-text/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="font-bold text-xl text-primary">
          Zentickets
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1 font-medium transition ${
                  isActive(item.path)
                    ? "text-primary"
                    : "text-text-light hover:text-primary"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}

          {/* Logout Button */}
          {location.pathname !== '/' && (
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 text-red-500 hover:text-red-600 transition font-medium"
            >
              <LogOut size={18} />
              Logout
            </button>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-text border-t border-primary/20"
          >
            <div className="flex flex-col p-4 gap-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-2 py-2 px-2 rounded-lg transition ${
                      isActive(item.path)
                        ? "bg-primary/10 text-primary"
                        : "text-text-light hover:bg-background/50"
                    }`}
                    onClick={() => setMenuOpen(false)}
                  >
                    <Icon size={18} />
                    {item.label}
                  </Link>
                );
              })}

              {/* Logout Mobile */}
              {location.pathname !== '/' && (
                <button
                  onClick={() => {
                    setMenuOpen(false);
                    handleLogout();
                  }}
                  className="flex items-center gap-2 py-2 px-2 text-red-500 font-medium"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
