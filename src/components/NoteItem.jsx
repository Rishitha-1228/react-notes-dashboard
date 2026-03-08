import { useContext } from "react";
import { NotesContext } from "../NotesContext";

function NoteItem({ note }) {

  const { selectedNote, setSelectedNote } = useContext(NotesContext);

  return (
    <div
      onClick={() => setSelectedNote(note)}
      style={{
        padding: "10px",
        margin: "5px",
        border: "1px solid black",
        backgroundColor: selectedNote === note ? "yellow" : "white"
      }}
    >
      {note}
    </div>
  );
}

export default NoteItem;

