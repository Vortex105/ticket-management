import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { HiEye, HiEyeOff } from "react-icons/hi";

export default function AuthPage({ mode }) {
  const isLogin = mode === "login";
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Email validation regex
  const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  // Comprehensive validation rules
  const validate = () => {
    let tempErrors = {};

    // Name validation
    if (!isLogin && form.name.trim().length < 2) {
      tempErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!form.email) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(form.email.toLowerCase())) {
      tempErrors.email = "Please enter a valid email address";
    } else {
      // Additional email checks
      const [localPart, domain] = form.email.split('@');
      if (localPart.length > 64) {
        tempErrors.email = "Email username part is too long";
      } else if (domain.length > 255) {
        tempErrors.email = "Email domain part is too long";
      } else if (form.email.length > 320) {
        tempErrors.email = "Email address is too long";
      }
    }

    // Password validation
    if (form.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    };
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  }
      

    // Generate a simple unique ID using timestamp and random number
    const generateUserId = () => {
      return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    };

    // Check for existing session on component mount
    useEffect(() => {
      const session = localStorage.getItem('ticketapp_session');
      if (session === 'true') {
        navigate('/app');
      }
    }, [navigate]);

    const handleSubmit = (e) => {
      e.preventDefault();
      if (!validate()) return;

      setLoading(true);

      if (isLogin) {
        // Handle Login
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === form.email && u.password === form.password);

        if (user) {
          localStorage.setItem('ticketapp_session', 'true');
          localStorage.setItem('current_user', JSON.stringify(user));
          navigate('/app');
        } else if (!users.some(u => u.email === form.email)) {
          setErrors({ ...errors, email: 'Email not registered' });
          setLoading(false);
          return;
        } else if (users.some(u => u.email === form.email && u.password !== form.password)) {
          setErrors({ ...errors, password: 'Incorrect password' });
          setLoading(false);
          return;
        }
      }
       else {
        // Handle Registration
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if email already exists
        if (users.some(user => user.email === form.email)) {
          setErrors({ ...errors, email: 'Email already registered' });
          setLoading(false);
          return;
        }

        // Create new user object
        const newUser = {
          id: generateUserId(),
          name: form.name,
          email: form.email,
          password: form.password
        };

        // Save user data
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('ticketapp_session', 'true');
        localStorage.setItem('current_user', JSON.stringify(newUser));
        
        navigate('/app');
      }

      setLoading(false);
  };

    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-background text-text px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md p-8 rounded-2xl bg-card shadow-lg border border-primary backdrop-blur-sm hover:shadow-xl transition-shadow duration-300"
        >
          <h2 className="text-3xl font-bold text-center">
            {isLogin ? "Welcome Back" : "Create Account 🚀"}
          </h2>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
            {!isLogin && (
              <div className="flex flex-col gap-1">
                <label htmlFor="fullName" className="text-sm font-medium">
                  Full Name
                </label>
                {errors.name && <span className="text-red-500 text-xs">{errors.name}</span>}
                <input
                  id="fullName"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your full name"
                  className={`p-3 rounded-lg text-text border border-primary focus:border-primary outline-none transition-all duration-200 ${errors.name ? 'border-red-500' : ''
                    }`}
                  disabled={loading}
                />
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              {errors.email && <span className="text-red-500 text-xs">{errors.email}</span>}
              <input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Enter your email"
                className={`p-3 rounded-lg text-text border border-primary outline-none transition-all duration-200 ${errors.email ? 'border-red-500' : ''
                  }`}
                disabled={loading}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              {errors.password && <span className="text-red-500 text-xs">{errors.password}</span>}
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  placeholder="Enter your password"
                  className={`p-3 w-full rounded-lg text-text border border-primary outline-none transition-all duration-200 ${errors.password ? 'border-red-500' : ''
                    }`}
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary/85 cursor-pointer"
                  disabled={loading}
                >
                  {showPassword ? (
                    <HiEyeOff className="w-5 h-5" />
                  ) : (
                    <HiEye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              onClick={handleSubmit}
              disabled={loading}
              className="mt-2 bg-primary text-white w-full py-3 rounded-lg font-semibold transform hover:scale-[0.99] hover:shadow-lg active:scale-[0.97] transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="inline-flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                isLogin ? "Sign In" : "Create Account"
              )}
            </button>
          </form>

          {/* SWITCH MODE */}
          <div className="text-center mt-6 text-sm">
            {isLogin ? (
              <>
                Don’t have an account?{" "}
                <Link to="/auth/register" className="text-primary font-medium hover:underline">
                  Sign Up
                </Link>
                          
              </>
            ) : (
              <>
                Already have an account?{" "}
                <Link to="/auth/login" className="text-primary font-medium hover:underline">
                  Login
                </Link>
                              
                <p>
                  By signing up, you agree to our{" "}
                  <a href="#" className="text-primary hover:underline">
                    Terms of Service
                  </a>{" "}
                </p>
              </>
            )}
          </div>
        </motion.div>
      </div>
    );
  }
