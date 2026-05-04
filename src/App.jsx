import { useAuth } from "./context/AuthContext";
import LoginSahifa from "./pages/LoginSahifa";
import BoshSahifa from "./pages/BoshSahifa";

function App() {
  const { foydalanuvchi } = useAuth();

  return foydalanuvchi ? <BoshSahifa /> : <LoginSahifa />;
}

export default App;