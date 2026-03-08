import { useContext, useMemo } from "react";
import { NotesContext } from "../NotesContext";
import NoteItem from "./NoteItem";

function NotesList() {

  const { notes } = useContext(NotesContext);

  const totalNotes = useMemo(() => {
    return notes.length;
  }, [notes]);

  return (
    <div>
      <h3>Total Notes: {totalNotes}</h3>

      {notes.map((note, index) => (
        <NoteItem key={index} note={note} />
      ))}
    </div>
  );
}

export default NotesList;