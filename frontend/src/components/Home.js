import React, { useState } from "react";

function Home() {
  // Load data from localStorage (Firebase login)
  const [name, setName] = useState(
    localStorage.getItem("userName") || ""
  );
  const [email] = useState(
    localStorage.getItem("userEmail") || ""
  );
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!name || !phone) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/user/save",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            loginType: "Google", // or Email
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("userName", name);
        alert("Details saved & email sent ✅");
      } else {
        alert(data.message || "Something went wrong");
      }
    } catch (error) {
      alert("Server not reachable ❌");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2>Home</h2>

      {/* Name */}
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      {/* Email (read-only) */}
      <input
        type="email"
        value={email}
        readOnly
      />

      {/* Phone */}
      <input
        type="text"
        placeholder="Enter Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      {/* Save Button */}
      <button
        className="save-btn"
        onClick={handleSave}
        disabled={loading}
      >
        {loading ? "Saving..." : "Save"}
      </button>
    </div>
  );
}

export default Home;
