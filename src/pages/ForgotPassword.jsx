import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import API from "./api";
import "../css/Auth.css";
import { toast } from "react-toastify";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
  }, []);

  const handleSendOtp = async () => {
    try {
      const res = await API.post("/auth/send-otp", null, { params: { email } });
      toast.success(res.data || "OTP sent!");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to send OTP");
    }
  };

  const handleVerifyOtp = async () => {
    try {
      const res = await API.post("/auth/verify-otp", null, {
        params: { email, otp, newPassword },
      });
      toast.success(res.data || "Password reset!");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to verify OTP");
    }
  };

  return (
    <div className="login-container" data-aos="fade-up">
      <h2>Reset Password</h2>
      <input
        type="email"
        placeholder="Enter your email"
        className="input"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button className="btn" onClick={handleSendOtp}>
        Send OTP
      </button>
      <input
        type="text"
        placeholder="Enter OTP"
        className="input"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />
      <input
        type="password"
        placeholder="New Password"
        className="input"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <button className="btn" onClick={handleVerifyOtp}>
        Reset Password
      </button>
      <Link to="/login" className="link">
        Back to Login
      </Link>
    </div>
  );
}

export default ForgotPassword;
