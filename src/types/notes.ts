export interface INote {
  id: number;
  title: string;
  description: string;
}

export interface NotesState {
  notes: INote[];
  searchQuery: string;
}
