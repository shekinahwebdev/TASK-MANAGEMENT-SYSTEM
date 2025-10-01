import { useSelector } from "react-redux";
import Card from "./Card";
import type { RootState } from "@/app/store";

const TopHeader = () => {
  const tasks = useSelector((state: RootState) => state.task.tasks);
  return (
    <div className="flex flex-row">
      <section className="border-r-2 border-r-[hsl(225,30%,25%)] px-3">
        <header className="bg-[rgb(40,50,83)] w-[250px] px-3 py-5 border-b-2 border-b-[hsl(225,30%,25%)]">
          <p>TODO</p>
        </header>
        {tasks
          .filter((t) => t.status === "todo")
          .map((task) => (
            <Card key={task.id} {...task} />
          ))}
      </section>
      <section className="border-r-2 border-r-[hsl(225,30%,25%)] px-3">
        <header className="bg-[rgb(40,50,83)]  w-[250px]  px-3 py-5 border-b-2 border-b-[hsl(225,30%,25%)]">
          <p>INPROGRESS</p>
        </header>
        {tasks
          .filter((t) => t.status === "in-progress")
          .map((task) => (
            <Card key={task.id} {...task} />
          ))}
      </section>
      <section className="border-r-2 border-r-[hsl(225,30%,25%)] px-3">
        <header className="bg-[rgb(40,50,83)] w-[250px]  px-3 py-5 border-b-2 border-b-[hsl(225,30%,25%)]">
          <p>DONE</p>
        </header>
        {tasks
          .filter((t) => t.status === "done")
          .map((task) => (
            <Card key={task.id} {...task} />
          ))}
      </section>
    </div>
  );
};

export default TopHeader;
