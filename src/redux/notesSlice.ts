import { createSlice, type PayloadAction,} from "@reduxjs/toolkit";
import type { INote, NotesState } from "../types/notes";



const initialState: NotesState = {
  notes: [],
  searchQuery: "",
};

const notesSlice = createSlice({
  name: "notes", // Slice name
  initialState,
  reducers: {
    addNote: (state, action: PayloadAction<Omit<INote, "id">>) => {
      const newNote: INote = {
        id: Date.now(), // Auto-generate unique ID
        title: action.payload.title,
        description: action.payload.description,
      };
      state.notes.push(newNote);
    },
    // Delete a note using its ID
    deleteNote: (state, action: PayloadAction<number>) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
    },
    // Update search query
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    // Load notes from localStorage when app starts
    loadNotesFromStorage: (state, action: PayloadAction<INote[] | null>) => {
      state.notes = action.payload ?? []; // If null, set empty array
    },
  },
});

// Export actions for use in components
export const { addNote, deleteNote, setSearchQuery, loadNotesFromStorage } =
    notesSlice.actions;
  
// Export reducer for store
export default notesSlice.reducer;
