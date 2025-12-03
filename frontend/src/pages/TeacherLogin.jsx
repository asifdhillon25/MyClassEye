import { useState } from "react";
import "./Login.css";

export default function StudentLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("student login", email, password);
    // TODO: call backend auth or navigate to student dashboard
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Student Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
          />

          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
          />

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
