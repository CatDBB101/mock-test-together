import ICreateLobby from "@/interfaces/socket/createLobby.socket.interface";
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

export const socket: Socket = io({
  autoConnect: false,
  transports: ["websocket"],
});

export const connectSocket = () => {
  if (typeof window === "undefined" || socket.connected) return;

  socket.auth = { clientId: getClientId() };
  socket.connect();
};

export const createLobby = (props: ICreateLobby) => {
  socket.emit("createLobby", props);
};
