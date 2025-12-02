import { Provider } from "react-redux";
import { loadNotesFromStorage } from "./redux/notesSlice";
import type { INote } from "./types/notes";
import NotesPage from "./components/pages/NotesPage";
import { store } from "./redux/store";


const stored = localStorage.getItem("notesData");
store.dispatch(
  loadNotesFromStorage(stored ? (JSON.parse(stored) as INote[]) : [])
);

export default function App() {
  return (
    <Provider store={store}>
      <NotesPage />
    </Provider>
  );
}
