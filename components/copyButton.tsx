"use client";

import { cn } from "@/utils/mergeTw";
import { CircleCheck, Copy } from "lucide-react";
import { ReactNode, useEffect, useState } from "react";

interface ICopyButtonProps {
  onClick: () => void;
  className?: string;
  children?: ReactNode;
}

export default function copyButton({
  onClick,
  className,
  children,
}: ICopyButtonProps) {
  const [onCopy, setOnCopy] = useState<boolean>(false);

  return (
    <button
      className={cn(
        `flex justify-center items-center rounded-[15px] w-full h-full group bg-white hover:bg-gray-500`,
        className,
      )}
      style={{
        backgroundColor: onCopy ? "#05df72" : undefined,
      }}
      onClick={() => {
        if (!onCopy) {
          setOnCopy(true);
          setTimeout(() => {
            setOnCopy(false);
          }, 1000);
          onClick();
        }
      }}
    >
      {onCopy ? (
        <CircleCheck className="text-white" />
      ) : children ? (
        children
      ) : (
        <Copy className="text-black group-hover:text-white" />
      )}
    </button>
  );
}
