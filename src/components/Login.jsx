import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await login(email, password);
      navigate("/lista-productos");
    } catch (err) {
      setError(err.message || "Error de autenticación");
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Iniciar sesión</h2>
        {error && <p className="error">{error}</p>}
        <form onSubmit={onSubmit}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={e=>setEmail(e.target.value)} required />

          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={e=>setPassword(e.target.value)} required />

          <button type="submit" className="btn btn-primary full-width">
            Login
          </button>
        </form>
        <p className="login-help">Puedes usar cualquier email/password que existan en tu base (seguridad).</p>
      </div>
    </div>
  );
}
export default Login;
