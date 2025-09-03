import { ListNote } from "./components/ListNote";
import { useNotesForm } from "./hook/useNotesForm";

export const NoteApp = () => {
  const { noteInput, state, editingNote, handleSubmit, handleNoteInput, handleRemoveNote, handleUpdateNote } = useNotesForm();

  return (
    <ListNote 
      noteInput={noteInput}
      state={state}
      editingNote={editingNote}
      handleSubmit={handleSubmit}
      handleNoteInput={handleNoteInput}
      handleRemoveNote= {handleRemoveNote}
      handleUpdateNote={handleUpdateNote}/>
  );
};
