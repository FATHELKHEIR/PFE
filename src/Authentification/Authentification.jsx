import { Navigate } from "react-router-dom";
import Login from "./Login";

export default function Authentification({ user, setUser }) {
  if (user) {
    return <Navigate to="/dashboard" />;
  }

  return <Login setUser={setUser} />;
}
