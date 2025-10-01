import { OptionIcon } from "lucide-react";
import type React from "react";

interface CardProps {
  id: number;
  title: string;
  description: string;
  status: string;
}

const Card: React.FC<CardProps> = ({ id, title, description, status }) => {
  return (
    <section
      key={id}
      className="bg-[rgb(48,58,88)] w-full max-w-[600px] p-5 rounded-2xl flex flex-col gap-2 mt-3 hover:bg-[rgb(119,95,226)] hover:cursor-pointer"
    >
      <div className="flex flex-row justify-between items-center">
        <p className="text-white">{title}</p>
        <OptionIcon />
      </div>
      <p className="text-white">{description}</p>
      <p>{status}</p>
      <div className="flex flex-row gap-2 items-center mt-4">
        <div className="bg-black w-[40px] h-10 rounded-[100%]"></div>
        <p className="text-white">Bradly Lake</p>
      </div>
    </section>
  );
};

export default Card;
