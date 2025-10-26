import wave1 from "../assets/wave1.svg";

export default function Footer() {
  return (
      <footer className="w-full bg-footer text-text py-6 mt-0 ">
      <div className="max-w-[1440px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm">&copy; {new Date().getFullYear()} ZenTickets. All rights reserved.</p>

        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-gray-300 transition">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition">Terms</a>
          <a href="#" className="hover:text-gray-300 transition">Support</a>
        </div>
      </div>
    </footer>
  );
}
