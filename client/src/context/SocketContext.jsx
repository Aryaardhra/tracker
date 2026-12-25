import { createContext } from "react";
import { useAuthContext } from "./AuthContext";
import { useState } from "react";
import socket from "../socket/socket";
import { useEffect } from "react";
import { useContext } from "react";

const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { isAuthenticated, loading } = useAuthContext();

  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    if (loading) return;
    if (isAuthenticated) {
      socket.connect();
    } else {
      socket.disconnect();
    }

    const handleConnect = () => {
      console.log("Socket connected", socket.id);
      setIsConnected(true);
    };

    const handleDisconnect = (reason) => {
      console.log("Socket disconnected", reason);
      setIsConnected(false);
    };

    const handleConnectErr = (err) => {
      console.log("Socket disconnected error", err);
      setIsConnected(false);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connection_error", handleConnectErr);

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connection_error", handleConnectErr);
    };
  }, [isAuthenticated, loading]);

  return (
    <SocketContext.Provider
      value={{
        socket,
        isConnected,
      }}
    >
      {children}
    </SocketContext.Provider>
  );
};

export const useSocketContext = () => {
  return useContext(SocketContext);
};