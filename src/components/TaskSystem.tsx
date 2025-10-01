import Layout from "@/app/Layout";
import MainBoard from "./MainBoard";
import TaskHeader from "./layout/TaskHeader";
import CardDetails from "./CardDetails";

const TaskSystem = () => {
  return (
    <Layout>
      <div className="text-[#8384b2] flex flex-col justify-between gap-10">
        <div>
          <TaskHeader />
        </div>
        <div className="flex gap-2">
          <MainBoard />
          <CardDetails />
        </div>
      </div>
    </Layout>
  );
};

export default TaskSystem;
