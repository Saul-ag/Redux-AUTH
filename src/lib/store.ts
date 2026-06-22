import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "@/lib/features/tasks/tasksSlice";
import authReducer from "@/lib/features/auth/authSlice";

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;