import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function LoginSahifa() {
  const { kirish } = useAuth();
  const [ism, setIsm] = useState("");

  return (
    <div>
      <h2>🔐 Kirish</h2>
      <input
        value={ism}
        onChange={(e) => setIsm(e.target.value)}
        placeholder="Ismingiz"
      />
      <button onClick={() => kirish(ism)}>Kirish</button>
    </div>
  );
}

export default LoginSahifa;