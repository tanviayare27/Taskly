
import { useState } from "react";
import "./App.css";
import Dashboard from "./components/Dashboard";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(
  JSON.parse(localStorage.getItem("user")) || null
);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const formData = new FormData(e.target);

    const data = {
      email: formData.get("email"),
      password: formData.get("password")
    };

    if (!isLogin) {
      data.name = formData.get("name");
    }

    try {
      const endpoint = isLogin ? "login" : "register";

      const response = await fetch(
        `http://localhost:5000/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      if (isLogin) {
        localStorage.setItem("token", result.token);
        localStorage.setItem("user", JSON.stringify(result.user));
        setUser(result.user);
        setMessage("Login successful! Welcome, " + result.user.name);
      } else {
        setMessage("Registration successful! Please login.");
        setIsLogin(true);
        e.target.reset();
      }

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };
  if (user) {
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <h2>Taskly📒</h2>
        <p>Your tasks. Your pace. Your progress.</p>
        <button onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          setUser(null);
        }}>
          Logout
        </button>
      </header>

      <main className="dashboard-content">
        <Dashboard
  user={user}
  onProfileUpdate={(updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  }}
/>
      </main>
    </div>
  );
}
  return (
    
    <div className="app">
      <div className="auth-container">
        <h1>Taskly</h1>
        <p>Organize your day, achieve your goals.</p>

        <div className="auth-card">
          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

          <form onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              required
              minLength={6}
            />

            <button type="submit" disabled={loading}>
              {loading
                ? "Please wait..."
                : isLogin ? "Login" : "Register"}
            </button>
          </form>

          {message && <p className="message">{message}</p>}

          <p className="toggle-text">
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <span onClick={() => {
              setIsLogin(!isLogin);
              setMessage("");
            }}>
              {isLogin ? " Register" : " Login"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
