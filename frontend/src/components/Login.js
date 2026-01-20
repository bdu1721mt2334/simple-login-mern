import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth, provider } from "../firebase";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // 🔹 Google Login
  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      localStorage.setItem("userName", user.displayName);
      localStorage.setItem("userEmail", user.email);

      alert("Google Login Successful ✅");
      navigate("/home");
    } catch (error) {
      if (
        error.code === "auth/popup-closed-by-user" ||
        error.code === "auth/cancelled-popup-request"
      ) return;

      alert("Google Login Failed ❌");
    }
  };

  // 🔹 Email + Password Login
  const handleEmailLogin = async (e) => {
    e.preventDefault();

    try {
      const result = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const user = result.user;

      localStorage.setItem("userEmail", user.email);
      localStorage.setItem("userName", user.displayName || "User");

      alert("Login Successful ✅");
      navigate("/home");
    } catch (error) {
      alert("Invalid email or password ❌");
    }
  };

  // 🔹 Forgot Password
  const handleForgotPassword = async () => {
    if (!email) {
      alert("Please enter your email first ❗");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
      alert("Password reset link sent to your email 📧");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container">
      <h2>Login</h2>

      {/* Email + Password Login */}
      <form onSubmit={handleEmailLogin}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password with eye icon */}
        <div className="password-wrapper">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <span
            className="eye-icon"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button type="submit">Login</button>
      </form>

      {/* Forgot password */}
      <p
        className="link"
        style={{ marginTop: "10px" }}
        onClick={handleForgotPassword}
      >
        Forgot Password?
      </p>

      <p className="or-text">OR</p>

      {/* Google Login */}
      <button className="google-btn" onClick={handleGoogleLogin}>
        Login with Google
      </button>

      {/* Signup link */}
      <p>
        New user?{" "}
        <span
          className="link"
          onClick={() => navigate("/register")}
        >
          Sign Up
        </span>
      </p>
    </div>
  );
}

export default Login;
