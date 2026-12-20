import { createServer } from "node:http";
import next from "next";
import { Server, Socket } from "socket.io";
import { serverActionReducer } from "next/dist/client/components/router-reducer/reducers/server-action-reducer";
import { serverState, setServerStatus } from "./serverState";
import ICreateLobby from "./interfaces/socket/createLobby.socket.interface";
import serverLog from "./utils/serverLog";

interface CustomSocket extends Socket {
  clientId?: string;
}

const dev = process.env.NODE_ENV !== "production";
const hostname = "0.0.0.0";
const port = Number(process.env.PORT) || 3000;

const app = next({ dev, hostname, port });
const handler = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer(handler);

  const io = new Server(httpServer, {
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

    socket.on("createLobby", (data: ICreateLobby) => {
      if (serverState.status == "hold") {
        serverLog("create lobby");
        serverState.status = "wait-lobby";
        serverState.test = data.test;

        serverState.users.push({
          socketIds: [socket.id],
          uuid: socket.clientId!,
          username: data.username,
          role: "host",
        });
      } else {
        serverLog(
          `can't create lobby in state "${serverState.status}"`,
          "ERROR",
        );
      }
      console.log(serverState);
    });

    socket.on("disconnect", () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });

  httpServer
    .once("error", (err) => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://localhost:${port}`);
    });
});
