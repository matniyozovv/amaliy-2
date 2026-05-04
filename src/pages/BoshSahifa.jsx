import { useAuth } from "../context/AuthContext";

function BoshSahifa() {
  const { foydalanuvchi, chiqish } = useAuth();

  return (
    <div>
      <h2>👋 Xush kelibsiz, {foydalanuvchi.ism}!</h2>
      <button onClick={chiqish}>Chiqish 🚪</button>
    </div>
  );
}

export default BoshSahifa;