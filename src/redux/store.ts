import { configureStore } from "@reduxjs/toolkit";
import notesReducer from "./notesSlice";
import { localStorageMiddleware } from "../utils/localStorageMiddleware";

export const store = configureStore({
  reducer: {
    notes: notesReducer, // Register notes state in the store
  },
  middleware: (getDefault) => getDefault().concat(localStorageMiddleware), // Add custom middleware
});

// Type for accessing the Redux state
export type RootState = ReturnType<typeof store.getState>;

// Type for dispatching Redux actions
export type AppDispatch = typeof store.dispatch;
