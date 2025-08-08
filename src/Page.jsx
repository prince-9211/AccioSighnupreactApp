import React, { useEffect, useState } from "react";
import "./Page.css";
import { useNavigate } from "react-router-dom";

const Page = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [CnfPassword, setCnfPassword] = useState("");

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/profile");
    }
  }, [navigate]);

  const handleSignup = () => {
    setError("");
    setSuccess("");

    if (!name || !email || !password || !CnfPassword) {
      setError("All the fields are mandatory");
      return;
    }

    if (password !== CnfPassword) {
      setError("Passwords do not match");
      return;
    }

    const token = Math.random().toString(36).substring(2);
    const user = { name, email, password, token };

    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);

    setSuccess("Successfully Signed Up!");

    setTimeout(() => {
      navigate("/profile");
    }, 1000);
  };

  return (
    <>
      <div className="header">
        <h3>Header</h3>
        <button className="signup">Signup</button>
        <button onClick={() => navigate("/profile")} className="profile">
          Profile
        </button>
      </div>

      <div className="box">
        <h1>SignUp</h1>
        <input
          type="text"
          className="name"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <input
          type="email"
          className="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <input
          type="password"
          className="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <input
          type="password"
          className="CnfPassword"
          placeholder="Confirm Password"
          value={CnfPassword}
          onChange={(e) => setCnfPassword(e.target.value)}
        />
        <br />
        <div>
          {error && <h3 style={{ color: "red" }}>{error}</h3>}
          {success && <h3 style={{ color: "green" }}>{success}</h3>}
        </div>
        <button onClick={handleSignup} className="signup">
          Signup
        </button>
      </div>
    </>
  );
};

export default Page;
