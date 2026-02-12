import { useState, createContext, useContext } from "react";

const AuthContext = createContext();

const USERS = {
  "0110": { id: "pa", name: "PA", role: "admin" },
  "0809": { id: "melanie", name: "Mélanie", role: "user" },
  "1401": { id: "maman", name: "Maman", role: "user" }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = (code) => {
    const found = USERS[code];
    if (found) {
      setUser(found);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default function useAuth() {
  return useContext(AuthContext);
}
