import  { useState } from "react";
import { loginWithOAuth } from "../auth/oauthService";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    setError("");
    const response = await loginWithOAuth(username, password);

    if (!response.success) {
      setError(response.message || "Login failed");
      return;
    }

    localStorage.setItem("token", response.token!);
    const payload = JSON.parse(atob(response.token!.split(".")[1]));

    if (payload.role === "admin") navigate("/admin");
    else navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          OAuth Login
        </h2>

        <input
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          className="w-full p-3 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition duration-300"
        >
          Sign In
        </button>

        {error && (
          <p className="text-red-500 text-center mt-4 font-medium">
            {error}
          </p>
        )}

        <div className="mt-6 text-sm text-gray-600 text-center">
          <p>Admin → admin / admin123</p>
          <p>User → user / user123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;