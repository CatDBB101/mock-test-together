import { io, Socket } from "socket.io-client";

const getClientId = () => {
  if (typeof window === "undefined") return "";

  let clientId = sessionStorage.getItem("client_id");
  if (!clientId) {
    clientId = crypto.randomUUID();
    sessionStorage.setItem("client_id", clientId);
  }
  return clientId;
};

const URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3001";

export const socket: Socket = io(
  URL,
  {
    autoConnect: false,
    transports: ["websocket"],
  },
);

export const connectSocket = () => {
  if (typeof window === "undefined" || socket.connected) return;

  socket.auth = { clientId: getClientId() };
  socket.connect();
};
