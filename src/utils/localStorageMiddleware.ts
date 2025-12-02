import type { Middleware } from "@reduxjs/toolkit";
import type { RootState } from "../redux/store";

// Middleware to save notes to localStorage
export const localStorageMiddleware: Middleware =
  (store) => (next) => (action) => {
    const result = next(action); 

    try {
      const state = store.getState() as RootState;
      localStorage.setItem("notesData", JSON.stringify(state.notes.notes)); // Save notes to localStorage
    } catch (e) {
      console.warn("Failed saving notes to localStorage", e);
    }

    return result; // Return action result
  };
