import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import API from "./api";
import "../css/Auth.css";
import { toast } from "react-toastify";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    try {
      const res = await API.post("/auth/register", form);
      toast.success(res.data || "✅ Registration successful!");
      navigate("/login");
    } catch (err) {
      if (err.response?.data?.errors) {
        toast.error(err.response.data.errors);
      } else {
        toast.error(`❌ Registration failed: ${err.message}`);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-split-container" data-aos="fade-up">
        <div className="login-left">
          <h1>Create an Account</h1>
          <p>
            Join us today and enjoy a personalized shopping experience. Get
            started by creating your account.
          </p>
        </div>

        <div className="login-right">
          <div className="register-container">
            <h2>Register</h2>
            <input
              name="username"
              onChange={handleChange}
              placeholder="Username"
              className="input"
              value={form.username}
            />
            <input
              name="email"
              onChange={handleChange}
              placeholder="Email"
              className="input"
              value={form.email}
            />
            <input
              name="password"
              onChange={handleChange}
              placeholder="Password"
              type="password"
              className="input"
              value={form.password}
            />
            <button onClick={handleSubmit} className="btn">
              Register
            </button>
            <Link className="nav-link" to="/login">
              Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
