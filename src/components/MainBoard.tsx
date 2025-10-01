import { Edit3Icon, Search } from "lucide-react";
import { Button } from "./ui/button";
import TaskMiniBoard from "./TaskMiniBoard";

const MainBoard = () => {
  return (
    <div className="bg-[hsl(225,47%,17%)] w-full max-w-4xl rounded-2xl p-5">
      <div className="border-b-2 border-b-[hsl(225,30%,25%)] pb-4">
        <Button
          size="lg"
          className="bg-[rgb(30,32,60)] text-[rgb(153,154,217)] border-2 border-[rgb(153,154,217)]"
        >
          <Edit3Icon className="text-[rgb(153,154,217)]" />
          Create Task
        </Button>
      </div>
      <section className="flex items-center justify-between">
        <div className="relative py-5">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4  text-[rgb(153,154,217)]" />
          <input
            type="text"
            placeholder="Search for tasks..."
            className="w-full pl-10 pr-4 py-2 border border-[rgb(153,154,217)] rounded-lg focus:outline-none"
          />
        </div>
        <Button
          size="lg"
          className="bg-[rgb(30,32,60)] text-[rgb(153,154,217)] border-2 border-[rgb(153,154,217)]"
        >
          <Edit3Icon className="text-[rgb(153,154,217)]" />
          Create Task
        </Button>
      </section>
      <TaskMiniBoard />
    </div>
  );
};

export default MainBoard;
