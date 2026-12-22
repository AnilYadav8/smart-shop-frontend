
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import {
  Store,
  Eye,
  EyeOff,
  Mail,
  LockKeyhole,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

import api from "../services/api";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [email, setEmail] = useState(
    localStorage.getItem("smartshopEmail") || ""
  );

  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // LOGIN API INTEGRATION
  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter email and password");
      return;
    }

    try {

      setLoading(true);

      // Call Spring Boot Login API
      const response = await api.post("/auth/login", {
        email: email.trim(),
        password: password
      });

      const {
        token,
        email: userEmail,
        name,
        role
      } = response.data;

      if (!token || !role) {
        throw new Error("Invalid authentication response");
      }

      // Store authentication information
      sessionStorage.setItem("token", token);
      sessionStorage.setItem("userRole", role);
      sessionStorage.setItem("userName", name || "");
      sessionStorage.setItem("userEmail", userEmail);

      // Remember email only, never password
      if (rememberMe) {
        localStorage.setItem("smartshopEmail", userEmail);
      } else {
        localStorage.removeItem("smartshopEmail");
      }

      console.log("Login successful:", { email: userEmail, role });

      // Redirect based on user role
      switch (role) {

        case "SUPER_ADMIN":
          navigate("/dashboard", { replace: true });
          break;

        case "SHOP_OWNER":
          navigate("/shop-dashboard", { replace: true });
          break;

        case "STAFF":
          navigate("/staff-dashboard", { replace: true });
          break;

        default:
          sessionStorage.removeItem("token");
          sessionStorage.removeItem("userRole");
          sessionStorage.removeItem("userName");
          sessionStorage.removeItem("userEmail");

          setError("Your account role is not authorized.");
      }

    } catch (err) {

      console.error("Login Error:", err);

      if (err.response?.status === 401) {
        setError("Invalid email or password.");

      } else if (err.response?.status === 403) {
    setError("Access denied (403). Please check your credentials or server permissions.");

      } else if (err.response) {
        setError(
          err.response.data?.message ||
          "Login failed. Please try again."
        );

      } else {
        setError(
          "Unable to connect to server. Please check your backend."
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (

    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">

      {/* LEFT SIDE */}

      <div className="relative hidden overflow-hidden bg-[#101d3a] p-12 text-white lg:flex lg:flex-col lg:justify-between">

        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative flex items-center gap-3">

          <div className="rounded-xl bg-blue-600 p-3">
            <Store size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">SmartShop</h1>

            <p className="text-xs text-slate-400">
              Smart Business. Smarter Tools.
            </p>
          </div>

        </div>

        <div className="relative max-w-lg">

          <span className="rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold text-blue-300">
            BUSINESS MANAGEMENT PLATFORM
          </span>

          <h2 className="mt-8 text-4xl font-bold leading-tight xl:text-5xl">

            Manage your business.

            <span className="mt-2 block text-blue-400">
              Grow with confidence.
            </span>

          </h2>

          <p className="mt-6 max-w-md leading-7 text-slate-300">
            One smart platform to manage billing, inventory and your
            everyday business operations.
          </p>

          <div className="mt-10 space-y-5">

            {[
              "Easy business management",
              "Smart billing and inventory",
              "Business insights in one place",
            ].map((item) => (

              <div key={item} className="flex items-center gap-3">

                <ShieldCheck className="text-blue-400" size={21} />

                <span className="text-sm text-slate-200">
                  {item}
                </span>

              </div>

            ))}

          </div>

        </div>

        <p className="relative text-xs text-slate-400">
          © 2026 SmartShop. All rights reserved.
        </p>

      </div>


      {/* RIGHT SIDE */}

      <div className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10">

        <div className="w-full max-w-md">

          {/* MOBILE LOGO */}

          <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">

            <div className="rounded-xl bg-blue-600 p-3 text-white">
              <Store size={26} />
            </div>

            <div>

              <h1 className="text-2xl font-bold text-slate-900">
                SmartShop
              </h1>

              <p className="text-xs text-slate-500">
                Smart Business. Smarter Tools.
              </p>

            </div>

          </div>


          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-9">

            <div className="mb-8">

              <p className="text-sm font-semibold text-blue-600">
                WELCOME BACK
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                Sign in to SmartShop
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                Enter your account details to access your dashboard.
              </p>

            </div>


            <form onSubmit={handleLogin} className="space-y-5">

              {/* EMAIL */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email Address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

                  <Mail size={19} className="text-slate-400" />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-transparent py-3.5 text-sm outline-none"
                    required
                  />

                </div>

              </div>


              {/* PASSWORD */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">

                  <LockKeyhole size={19} className="text-slate-400" />

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full bg-transparent py-3.5 text-sm outline-none"
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-700"
                    aria-label="Toggle password visibility"
                  >

                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />
                    }

                  </button>

                </div>

              </div>


              {/* REMEMBER ME */}

              <div className="flex flex-wrap items-center justify-between gap-3">

                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">

                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-4 w-4 accent-blue-600"
                  />

                  Remember me

                </label>

                <button
                  type="button"
                  onClick={() =>
                    alert("Forgot Password functionality will be added soon.")
                  }
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  Forgot Password?
                </button>

              </div>


              {/* ERROR MESSAGE */}

              {error && (

                <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">

                  {error}

                </div>

              )}


              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {loading ? "Signing in..." : "Sign In"}

                {!loading && <ArrowRight size={19} />}

              </button>

            </form>


            {/* SIGNUP */}

            <p className="mt-6 text-center text-sm text-slate-600">

              Don't have an account?{" "}

              <Link
                to="/signup"
                className="font-semibold text-blue-600 hover:text-blue-700"
              >
                Create Account
              </Link>

            </p>


            <div className="mt-7 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400">

              <ShieldCheck size={16} />

              Secure access to your business account

            </div>

          </div>


          <p className="mt-6 text-center text-xs text-slate-400">
            © 2026 SmartShop. All rights reserved.
          </p>

        </div>

      </div>

    </div>
  );
}

export default Login;
