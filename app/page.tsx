"use client";

import Menu from "@/components/menu";
import { connectSocket, socket } from "@/libs/socket.lib";
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    socket.on("connect", () => {
      console.log("connected server");
    });

    socket.on("disconnect", () => {
      console.log("disconnect server");
    });

    connectSocket();
  }, []);

  return (
    <div className="flex h-full justify-center items-center bg-gray-800 text-white">
      <Menu />
    </div>
  );
}
