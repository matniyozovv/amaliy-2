import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [foydalanuvchi, setFoydalanuvchi] = useState(null);

  const kirish = (ism) => {
    setFoydalanuvchi({ ism, roli: "foydalanuvchi" });
  };

  const chiqish = () => {
    setFoydalanuvchi(null);
  };

  return (
    <AuthContext.Provider value={{ foydalanuvchi, kirish, chiqish }}>
      {children}
    </AuthContext.Provider>
  );
}

// custom hook
export function useAuth() {
  return useContext(AuthContext);
}