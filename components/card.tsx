import { cn } from "@/utils/mergeTw";
import { ReactNode } from "react";

interface ICardProps {
  children?: ReactNode;
  className?: string;
}

export default function Card(props: ICardProps) {
  return (
    <div className={cn(`flex w-[60%] h-[70%] rounded-[20px] bg-gray-900 overflow-hidden shadow-2xl`, props.className)}>
      {props.children}
    </div>
  );
}
