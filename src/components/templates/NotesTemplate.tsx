import NoteForm from "../molecules/NoteForm";
import SearchBar from "../molecules/SearchBar";
import NotesList from "../organisms/NotesList";

export default function NotesTemplate() {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12 col-md-6">
          <h2 className="mb-3">Notes Manager</h2>
          <NoteForm />
        </div>

        <div className="col-12 col-md-6">
          <div className="mb-3 d-flex align-items-center justify-content-between">
            <h5 className="mt-3">All Notes</h5>
          </div>
          <SearchBar />
          <NotesList />
        </div>
      </div>
    </div>
  );
}
