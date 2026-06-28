import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../Component/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});