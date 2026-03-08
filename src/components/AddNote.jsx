import { useState, useContext, useRef, useEffect } from "react";
import { NotesContext } from "../NotesContext";

function AddNote() {

  const [input, setInput] = useState("");
  const { addNote } = useContext(NotesContext);

  const inputRef = useRef();

  // Auto focus
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (input.trim() === "") return;

    addNote(input);
    setInput("");
  };

  return (
    <div>
      <input
        ref={inputRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter note"
      />

      <button onClick={handleAdd}>Add Note</button>
    </div>
  );
}

export default AddNote;