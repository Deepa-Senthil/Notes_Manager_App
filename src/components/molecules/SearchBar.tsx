import { useDispatch } from "react-redux";
import { setSearchQuery } from "../../redux/notesSlice";
import type { AppDispatch } from "../../redux/store";

export default function SearchBar() {
  const dispatch = useDispatch<AppDispatch>();

  return (
    <input
      placeholder="Search notes..."
      className="form-control mb-3"
      onChange={(e) => dispatch(setSearchQuery(e.target.value))}
      aria-label="Search notes"
    />
  );
}
