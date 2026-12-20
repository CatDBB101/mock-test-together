import { Server, Socket } from "socket.io";

interface CustomSocket extends Socket {
  clientId?: string;
}

const io = new Server(3001, {
  cors: {
    origin: [
      "http://localhost:3000",
      "http://127.0.0.1:3000",
      "http://192.168.1.160:3000",
    ],
    methods: ["GET", "POST"],
  },
});

io.use((socket: CustomSocket, next) => {
  const clientId = socket.handshake.auth?.clientId;
  if (!clientId || typeof clientId !== "string") {
    return next(new Error("Missing clientId"));
  }
  socket.clientId = clientId;
  next();
});

io.on("connection", (socket: CustomSocket) => {
  console.log(`User connected: ${socket.id} uuid: ${socket.clientId!}`);
  socket.join(socket.clientId!);

  socket.on("sendMessage", (data) => {
    io.emit("message", data);
  });

  socket.on("disconnect", () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

console.log("Socket.IO server running on http://localhost:3001");