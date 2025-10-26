import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

export default function AppLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar/>
      
      {/* Page Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
