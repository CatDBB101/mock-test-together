"use client";

import { useEffect, useState } from "react";
import { connectSocket, socket } from "@/libs/socket.lib";

export default function Chat() {
  const [messages, setMessages] = useState<{ user: string; text: string }[]>(
    [],
  );
  const [input, setInput] = useState("");
  // 1. ใช้ค่าปัจจุบันจาก socket.connected แทน false
  const [isConnected, setIsConnected] = useState(socket.connected);

  useEffect(() => {
    function onConnect() {
      setIsConnected(true);
    }

    function onDisconnect() {
      setIsConnected(false);
    }

    // 2. แยกฟังก์ชันออกมาเพื่อให้ cleanup ด้วย socket.off ได้
    function onConnectError(err: Error) {
      console.error("Socket connection error:", err.message);
    }

    function onMessage(data: { user: string; text: string }) {
      setMessages((prev) => [...prev, data]);
    }

    socket.on("connect", onConnect);
    socket.on("disconnect", onDisconnect);
    socket.on("connect_error", onConnectError);
    socket.on("message", onMessage);

    // เรียก connectSocket() ได้เลย เพราะข้างในเช็ค socket.connected ให้แล้ว
    connectSocket();

    return () => {
      socket.off("connect", onConnect);
      socket.off("disconnect", onDisconnect);
      socket.off("connect_error", onConnectError);
      socket.off("message", onMessage);
      // เอา socket.disconnect() ออก
    };
  }, []);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    // 3. กันกดส่งตอนยังไม่ connect
    if (!input.trim() || !socket.connected) return;

    socket.emit("sendMessage", { user: "User", text: input });
    setInput("");
  };

  return (
    <div className="p-4 border rounded-md max-w-md">
      <p className="text-sm mb-2">
        Status: {isConnected ? "🟢 Connected" : "🔴 Disconnected"}
      </p>

      <div className="h-48 overflow-y-auto border p-2 mb-2 space-y-1">
        {messages.map((msg, i) => (
          <div key={i}>
            <strong>{msg.user}:</strong> {msg.text}
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border p-1 flex-1"
          placeholder="Type a message..."
        />
        <button
          type="submit"
          disabled={!isConnected}
          className="bg-blue-600 text-white px-3 py-1 disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </div>
  );
}
