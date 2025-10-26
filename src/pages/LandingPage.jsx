import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AppLayout from "../Layouts/AppLayout";
import wave2 from "../assets/wave2.svg";

export default function LandingPage() {
    return (
      <AppLayout>
      <div className="landing-page min-h-screen w-full bg-background text-text overflow-x-hidden ">
          

        <div className="hero relative w-full flex flex-col items-center">
              {/* Wavy background */}
            <img
                src={wave2}
                alt="wave decoration"
                className=" w-full h-auto pointer-events-none select-none "
            />

      

      {/* Hero text */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-6xl font-extrabold text-center leading-tight max-w-4xl"
      >
        Welcome to <span className="text-primary">ZenTickets</span> 🚀
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="text-center mt-4 text-lg md:text-xl max-w-2xl text-text-secondary"
      >
        Streamline your ticket workflow — create, track, and resolve tickets with zero stress.
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 flex flex-col sm:flex-row gap-4"
      >
        <Link to="/auth/register">
          <button className="cursor-pointer px-6 py-3 rounded-lg bg-primary text-white text-lg font-semibold hover:bg-transparent border border-transparent hover:border-primary hover:text-primary transition duration-300">
            Get Started →
          </button>
        </Link>
        <Link to="/auth/login">
          <button className="cursor-pointer px-6 py-3 rounded-lg border border-primary text-primary text-lg font-semibold hover:bg-primary hover:text-white transition duration-300">
            Login
          </button>
        </Link>
              </motion.div>
              
        </div>
          
        {/* Features Section */}
    <section className="w-full max-w-[1440px] mx-auto px-8 py-10  my-20 bg-background/35">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Features
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
                  <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5 }}
                      
                      
                      className="bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-md flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl">
                    📝
                </div>
                <h3 className="text-xl font-semibold mb-2">Create Tickets</h3>
                <p className="text-text-secondary">
                    Quickly add new tickets with titles, descriptions, and priority.
                </p>
            </motion.div>

            {/* Feature Card 2 */}
                  <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 }}
                      className="bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-md flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl">
                    📊
                </div>
                <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
                <p className="text-text-secondary">
                    Monitor all your tickets in real-time with status updates.
                </p>
            </motion.div>

            {/* Feature Card 3 */}
                  <motion.div
                      initial={{ x: 50, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.4 }}
                      className="bg-card-light dark:bg-card-dark p-6 rounded-xl shadow-md flex flex-col items-center text-center">
                <div className="w-16 h-16 mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl">
                    ✅
                </div>
                <h3 className="text-xl font-semibold mb-2">Resolve Efficiently</h3>
                <p className="text-text-secondary">
                    Close tickets quickly and generate reports with ease.
                </p>
            </motion.div>
        </div>
    </section>
          

    {/* Call To Action Section */}
    <section className="w-full mx-auto px-4 py-15 flex flex-col items-center text-center">
    <h2 className="text-3xl md:text-4xl font-bold mb-6">
        Ready to Manage Tickets Like a Pro?
    </h2>

    <p className="text-text-secondary max-w-xl mb-10 text-lg">
        Join ZenTickets today and take full control of your workflow.
    </p>

    <Link to="/auth/register">
        <button className="cursor-pointer px-8 py-4 rounded-lg bg-primary text-white text-lg font-semibold hover:bg-transparent border hover:border-primary hover:text-primary transition duration-300">
        Create Account →
        </button>
    </Link>
    </section>


            </div>
    </AppLayout>
  );
}
