"use client";

import CopyButton from "./copyButton";
import generatePrompt from "@/utils/generatePrompt";
import { useState } from "react";
import { verifyTestJson } from "@/libs/test.lib";
import IHostFormData from "@/interfaces/hostFormData.interface";
import { Asap_Condensed } from "next/font/google";
import { createLobby, socket } from "@/libs/socket.lib";
import { name } from "next/dist/server/ci-info";

interface IHostMenuProps {
  values: IHostFormData;
  onChange: <K extends keyof IHostFormData>(
    key: K,
    value: IHostFormData[K],
  ) => void;
}

export default function HostForm({ values, onChange }: IHostMenuProps) {
  const [hasTest, setHasTest] = useState<boolean>(false);

  const [nameError, setNameError] = useState<boolean>(false);
  const [testError, setTestError] = useState<boolean>(false);

  const handleCreateLobby = () => {
    console.log("handleCreateLobby");

    console.log(values.name);

    if (values.name.length === 0 || values.name === null) {
      setNameError(true);
      return;
    }

    if (values.test.length === 0) {
      setTestError(true);
      return;
    }

    createLobby({
      test: values.test,
      username: values.name,
    });
  };

  return (
    <div className="flex w-full">
      {/* form */}
      <div className="flex flex-col p-5 gap-y-5 w-full">
        {/* input username */}
        <div className="flex flex-col gap-2">
          <div>Username</div>
          <input
            className="flex w-full h-full border rounded-[10px] pl-5 p-2 text-lg"
            style={{
              borderColor: nameError ? "#fb2c36" : "#4a5565",
            }}
            type="text"
            value={values.name}
            onChange={(e) => {
              onChange("name", e.target.value);
              setNameError(false);
              if (e.target.value.length !== 0) {
                localStorage.setItem("name", e.target.value);
              } else {
                localStorage.removeItem("name");
              }
            }}
            placeholder="Username"
          />
        </div>

        {/* test setting */}
        <div className="flex gap-2">
          {/* container 1 */}
          <div className="flex gap-2 w-full">
            {/* input test quantity */}
            <div className="flex flex-col gap-2 w-full">
              <div>Test Quantity</div>
              <input
                className="w-full border pl-5 p-2 text-lg rounded-[10px]"
                type="number"
                min={1}
                max={50}
                value={values.testQuantity}
                onChange={(e) => {
                  onChange("testQuantity", Number(e.target.value));
                }}
              />
            </div>
            {/* input choice quantity */}
            <div className="flex flex-col gap-2 w-full">
              <div>Choice Quantity</div>
              <input
                className="w-full border border-gray-600 pl-5 p-2 text-lg rounded-[10px]"
                type="number"
                min={3}
                max={6}
                value={values.choiceQuantity}
                onChange={(e) => {
                  onChange("choiceQuantity", Number(e.target.value));
                }}
              />
            </div>
          </div>

          {/* container 2 */}
          <div className="flex gap-2 w-[50%] pt-8">
            {/* change test language */}
            <div className="flex flex-col gap-2 w-full">
              <button
                className="flex justify-center items-center rounded-[15px] w-full h-full group bg-white hover:bg-gray-500"
                onClick={() => {
                  onChange(
                    "lang",
                    values.lang == "thai" ? "english A2" : "thai",
                  );

                  localStorage.setItem(
                    "lang",
                    values.lang == "thai" ? "english A2" : "thai",
                  );
                }}
              >
                {values.lang == "thai" ? "🇹🇭" : "🇺🇸"}
              </button>
            </div>

            {/* copy prompt button */}
            <div className="flex flex-col gap-2 w-full">
              <CopyButton
                onClick={() => {
                  const prompt = generatePrompt(
                    values.testQuantity,
                    values.choiceQuantity,
                    values.lang,
                  );

                  if (typeof navigator !== "undefined" && navigator.clipboard) {
                    try {
                      navigator.clipboard.writeText(prompt);
                    } catch (err) {
                      console.error("Failed to copy text:", err);
                    }
                  }
                }}
              />
            </div>
          </div>
        </div>

        {/* input test code */}
        <div className="flex gap-2">
          {/* Test Json */}
          <div className="flex flex-col gap-2 w-full">
            <div>Test Code</div>
            <input
              className="flex w-full h-full border rounded-[10px] pl-5 p-2 text-lg border-gray-600 border-green-"
              style={{
                borderColor: hasTest
                  ? "#00c950"
                  : testError
                    ? "#fb2c36"
                    : "#4a5565",
              }}
              type="text"
              value={values.testCode}
              onChange={(e) => {
                const _testCode = e.target.value;
                const result = verifyTestJson(_testCode);

                if (result.success) {
                  onChange("testCode", _testCode);
                  onChange("test", result.test);
                  setHasTest(true);
                  setTestError(false);
                  console.log(result.test);
                }
              }}
              placeholder="Paste test code here..."
            />
          </div>
        </div>

        {/* create lobby button */}
        <button
          className="flex justify-center items-center w-full h-full text-gray-800 bg-white hover:bg-gray-500 hover:text-white text-2xl rounded-[10px] py-2"
          onClick={handleCreateLobby}
        >
          Create Lobby
        </button>
      </div>
    </div>
  );
}
