import { OptionIcon } from "lucide-react";

const Card = () => {
  return (
    <section className="bg-[rgb(48,58,88)] w-full max-w-[320px] p-5 rounded-2xl flex flex-col gap-2 mt-3 hover:bg-[rgb(119,95,226)] hover:cursor-pointer">
      <div className="flex flex-row justify-between items-center">
        <p className="text-white">SNND</p>
        <OptionIcon />
      </div>
      <p className="text-white">Sharing contacts via social media</p>
      <div className="flex flex-row gap-2 items-center mt-4">
        <div className="bg-black w-[40px] h-10 rounded-[100%]"></div>
        <p className="text-white">Bradly Lake</p>
      </div>
    </section>
  );
};

export default Card;
