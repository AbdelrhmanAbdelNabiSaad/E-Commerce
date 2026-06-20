import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  const [userLogin, setUserLogin] = useState(null);

  useEffect(() => {
    if (localStorage.getItem("userToken") === null) {
      return;
    } else {
      setUserLogin(localStorage.getItem("userToken"));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ userLogin, setUserLogin }}>
      {children}
    </AuthContext.Provider>
  );
}
