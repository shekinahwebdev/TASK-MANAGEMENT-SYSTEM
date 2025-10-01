import { useState } from "react";
import { Edit3Icon, Search, X } from "lucide-react";
import { Button } from "./ui/button";
import TaskMiniBoard from "./TaskMiniBoard";
import { useDispatch } from "react-redux";
import { addTask } from "@/features/taskSlice";
import type { AppDispatch } from "@/app/store";

const MainBoard = () => {
  const dispatch = useDispatch<AppDispatch>();
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  return (
    <div className="bg-[hsl(225,47%,17%)] w-full max-w-4xl rounded-2xl p-5">
      <div className="border-b-2 border-b-[hsl(225,30%,25%)] pb-4 flex justify-between">
        <Button
          size="lg"
          onClick={() => setShowForm(true)}
          className="bg-[rgb(30,32,60)] text-[rgb(153,154,217)] border-2 border-[rgb(153,154,217)]"
        >
          <Edit3Icon className="text-[rgb(153,154,217)] mr-2" />
          Create Task
        </Button>
      </div>

      <section className="flex items-center justify-between mt-4">
        <div className="relative py-5 flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[rgb(153,154,217)]" />
          <input
            type="text"
            placeholder="Search for tasks..."
            className="w-full pl-10 pr-4 py-2 border border-[rgb(153,154,217)] rounded-lg focus:outline-none bg-transparent text-white"
          />
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
          <div className="bg-[hsl(225,47%,17%)] p-6 rounded-2xl w-full max-w-lg shadow-lg relative">
            <button
              onClick={() => setShowForm(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>

            <h2 className="text-xl text-white mb-4">Create New Task</h2>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                dispatch(
                  addTask({
                    id: Date.now(),
                    title,
                    description,
                    status,
                  })
                );
                setShowForm(false);
                setTitle("");
                setDescription("");
                setStatus("in-progress");
              }}
              className="flex flex-col gap-4"
            >
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Task Title"
                className="p-2 rounded-lg border border-[rgb(153,154,217)] bg-transparent text-white"
              />
              <textarea
                placeholder="Task Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="p-2 rounded-lg border border-[rgb(153,154,217)] bg-transparent text-white"
              />

              <label className="text-white text-sm">Category</label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "todo" | "in-progress" | "done")
                }
                className="p-2 rounded-lg border border-[rgb(153,154,217)] bg-transparent text-white"
                defaultValue="todo"
              >
                <option value="todo">Todo</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
              <input
                type="date"
                className="p-2 rounded-lg border border-[rgb(153,154,217)] bg-transparent text-white"
              />
              <Button
                type="submit"
                className="bg-[rgb(30,32,60)] text-[rgb(153,154,217)] border-2 border-[rgb(153,154,217)]"
              >
                Save Task
              </Button>
            </form>
          </div>
        </div>
      )}
      <TaskMiniBoard />
    </div>
  );
};

export default MainBoard;
