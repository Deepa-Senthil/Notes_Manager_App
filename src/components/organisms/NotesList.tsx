import { useSelector, useDispatch } from "react-redux";
import Card from "../atoms/Card";
import Button from "../atoms/Button";
import { deleteNote } from "../../redux/notesSlice";
import type { AppDispatch, RootState } from "../../redux/store";

export default function NotesList() {
    
  // Get notes and search text from Redux store
  const { notes, searchQuery } = useSelector((state: RootState) => state.notes);
    const dispatch = useDispatch<AppDispatch>();
    
  // Filter notes based on search
  const filtered = notes.filter((n) =>
    n.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filtered.length === 0) {
    return <p className="text-muted">No notes found.</p>;
  }

  return (
    <div>
      {filtered.map((note) => (
        <Card key={note.id}>
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h5 className="mb-2">{note.title}</h5>
              <p className="mb-2">{note.description}</p>
            </div>
            <div>
              <Button
                type="button"
                onClick={() => {
                  if (confirm("Are you sure want to Delete this note?"))
                    dispatch(deleteNote(note.id));
                }}
              >
                Delete
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
