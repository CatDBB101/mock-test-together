"use client";

import { useEffect, useState } from "react";
import Card from "./card";
import TLang from "@/types/lang.type";
import HostForm from "./hostForm";
import IHostFormData from "@/interfaces/hostFormData.interface";
import IJoinFormData from "@/interfaces/joinFormData.interface";
import JoinForm from "./joinForm";

export default function Menu() {
  const [mode, setMode] = useState<"host" | "join">("join");
  const [formValues, setFormValues] = useState<IHostFormData & IJoinFormData>({
    name: "",
    testQuantity: 10,
    choiceQuantity: 4,
    lang: "thai",
    testCode: "",
    test: [],
  });

  useEffect(() => {
    const localStorageName = localStorage.getItem("name");
    setFormValues((prev) => {
      prev.name = localStorageName || "";
      return JSON.parse(JSON.stringify(prev));
    });

    const localLang = localStorage.getItem("lang");
    setFormValues((prev) => {
      prev.lang = (localLang as TLang) || "english A2";
      return JSON.parse(JSON.stringify(prev));
    });
  }, []);

  return (
    <Card className="flex flex-col h-auto">
      {/* header */}
      <div className="flex justify-center items-center h-[10%] py-5 text-2xl font-bold bg-gray-700">
        Mock Test Together
      </div>

      {/* change mode bar */}
      <div className="grid grid-cols-2 w-full h-[10%] bg-gray-700">
        <button
          className="flex justify-center items-center text-1xl py-2"
          style={{
            backgroundColor: mode == "host" ? "#4a5565" : "#364153",
          }}
          onClick={() => {
            setMode("host");
          }}
        >
          Host
        </button>
        <button
          className="flex justify-center items-center text-1xl py-2"
          style={{
            backgroundColor: mode == "join" ? "#4a5565" : "#364153",
          }}
          onClick={() => {
            setMode("join");
          }}
        >
          Join
        </button>
      </div>

      {mode == "host" ? (
        // host form
        <HostForm
          values={formValues}
          onChange={(key, value) => {
            setFormValues((prev) => ({
              ...prev,
              [key]: value,
            }));
          }}
        />
      ) : (
        // join form
        <JoinForm
          values={formValues}
          onChange={(key, value) => {
            setFormValues((prev) => ({
              ...prev,
              [key]: value,
            }));
          }}
        />
      )}
    </Card>
  );
}
