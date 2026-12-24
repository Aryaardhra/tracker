import toast from "react-hot-toast";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../api/authApi";
import { createContext } from "react";
import { useState } from "react";
import { useEffect } from "react";
import { useContext } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const getUser = async () => {
    try {
      const { data } = await getCurrentUser();
      setUser(data.user);
      setIsAuthenticated(true);
    } catch {
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  };

  const login = async (formData) => {
    try {
      const { data } = await loginUser(formData);
      setUser(data.user);
      setIsAuthenticated(true);
      toast.success(data.message);
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || "login failed. please try again.");
      throw error;
    }
  };

  const register = async (formData) => {
    try {
      const { data } = await registerUser(formData);
      toast.success(data?.message);
      return data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed. please try again.");
      throw error;
    }
  };

  const logout = async () => {
    try {
    const { data } = await logoutUser();
    setUser(null);
     setIsAuthenticated(false);
    toast.success(data.message);
    return data;
    } catch (err) {
      console.error("Logout API failed:", err);
    } 
  };

  useEffect(() => {
    getUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
        getUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  return useContext(AuthContext);
};
