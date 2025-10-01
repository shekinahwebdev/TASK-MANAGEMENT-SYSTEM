import { Bell, CircleDashed, Projector, Search, Settings2 } from "lucide-react";

const TaskHeader = () => {
  return (
    <div className="flex flex-row items-center justify-between">
      <div className="relative py-5 w-full max-w-4xl">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4  text-[rgb(153,154,217)]" />
        <input
          type="text"
          placeholder="Search for tasks..."
          className="w-full pl-10 pr-4 py-2 border border-[rgb(153,154,217)] rounded-lg focus:outline-none"
        />
      </div>
      <div className="flex flex-row justify-center gap-5">
        <Bell />
        <Settings2 />
        <CircleDashed />
        <Projector />
      </div>
    </div>
  );
};

export default TaskHeader;
