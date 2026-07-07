import { Server as SocketIOServer } from "socket.io";
import type { Server as HttpServer } from "http";
import { env } from "../config/env.js";

let io: SocketIOServer | null = null;

/** Call once, in server.ts, right after creating the HTTP server */
export const initSocket = (httpServer: HttpServer) => {
  io = new SocketIOServer(httpServer, {
    cors: {
      origin: env.CLIENT_URL,
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log("🔌 Socket connected:", socket.id);
    socket.on("disconnect", () => {
      console.log("🔌 Socket disconnected:", socket.id);
    });
  });

  return io;
};

/** Call this anywhere else (controllers/services) to emit events */
export const getIO = (): SocketIOServer => {
  if (!io) throw new Error("Socket.io not initialized yet");
  return io;
};