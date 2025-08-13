import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import API from "./api";
import "../css/Auth.css"; // Make sure updated CSS is imported
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Login({ setCartCount, setUsername }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Initialize AOS animations with smooth config
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      delay: 100,
    });

    // Redirect if already logged in
    if (localStorage.getItem("token")) navigate("/");
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleLogin();
  };

  const handleLogin = async () => {
    const { username, password } = form;

    if (!username || !password) {
      toast.error("❌ Please fill in all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", form);
      const { role, username: resUsername, token } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("username", resUsername);

      toast.success("✅ Login successful");

      if (role === "ROLE_USER") {
        const countRes = await API.get("/api/cart/count", {
          params: { username: resUsername },
        });
        setCartCount(countRes.data);
        setUsername(resUsername);
        navigate("/");
      } else {
        setUsername(resUsername);
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      const status = err.response?.status;

      if (status === 401) {
        toast.error("❌ Invalid username or password");
      } else if (status === 404) {
        toast.error("❌ User not found");
      } else {
        toast.error("❌ Login failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="login-page">
        <div className="login-split-container" data-aos="fade-up">
          <div className="login-left">
            <h1>Welcome to website</h1>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="login-right">
            <div className="login-container">
              <h2>Login</h2>
              <form onSubmit={handleSubmit} aria-label="Login form">
                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="Username"
                  aria-label="Username"
                  className="input"
                  disabled={loading}
                  autoComplete="username"
                  required
                />
                <input
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Password"
                  type="password"
                  aria-label="Password"
                  className="input"
                  disabled={loading}
                  autoComplete="current-password"
                  required
                />
                <button type="submit" className="btn" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>
              <Link className="nav-link" to="/register">
                Register
              </Link>
              <Link to="/forgot" className="link">
                Forgot Password?
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ToastContainer for showing toasts globally */}
      <ToastContainer
        autoClose={3000}
        draggable
        pauseOnHover
        toastStyle={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: "600",
          borderRadius: "8px",
        }}
      />
    </>
  );
}

export default Login;
