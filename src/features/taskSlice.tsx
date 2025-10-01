import { createSlice } from "@reduxjs/toolkit";

interface TaskItem {
  id: number;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "done";
}

interface TaskState {
  tasks: TaskItem[];
}

const initialState: TaskState = {
  tasks: [],
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask: (state, action: { payload: TaskItem }) => {
      state.tasks.push(action.payload);
    },
    updateTask: (
      state,
      action: { payload: { id: number; updates: Partial<TaskItem> } }
    ) => {
      const { id, updates } = action.payload;
      const taskIndex = state.tasks.findIndex((task) => task.id === id);
      if (taskIndex !== -1) {
        state.tasks[taskIndex] = { ...state.tasks[taskIndex], ...updates };
      }
    },
    deleteTask: (state, action: { payload: number }) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
  },
});

export const { addTask, updateTask, deleteTask } = taskSlice.actions;
export default taskSlice.reducer;
