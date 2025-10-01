import TopHeader from "./TopHeader";

const TaskMiniBoard = () => {
  return (
    <div className="bg-[rgb(34,42,75)] py-5 rounded-xl">
      <div className="flex gap-3 px-3 pb-5">
        <span>Trackit Task Management Board</span>
        <span>28 tasks</span>
      </div>
      <TopHeader />
    </div>
  );
};

export default TaskMiniBoard;
