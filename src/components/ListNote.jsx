import { useState } from "react";
import { NoteForm } from "./NoteForm";
import { RowNote } from "./RowNote";

export const ListNote = ({
  noteInput,
  state,
  handleSubmit,
  handleNoteInput,
  handleRemoveNote,
  handleUpdateNote,
  editingNote,
}) => {
  // Estado para mostrar el formulario
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="container mt-4">
      
      {/* Botón para mostrar el formulario */}
      {!showForm && (
        <button
          className="btn btn-success mb-3"
          onClick={() => setShowForm(true)}
        >
          Añadir nota nueva
        </button>
      )}

      {/* Formulario */}
      {showForm && (
        <div className="container mt-3">
          <NoteForm
            noteInput={noteInput}
            handleSubmit={(e) => {
              handleSubmit(e);
              setShowForm(false); // cerrar formulario al enviar
            }}
            handleNoteInput={handleNoteInput}
            editingNote={editingNote}
          />
        </div>
      )}

      {/* Lista de notas — solo se muestra si showForm es false */}
      {!showForm && (
        <>
          <h1 className="display-4 fw-bold text-center mb-4">Lista de notas</h1>
          <ol className="list-group list-group-numbered">
            {state.length === 0 ? (
              <div
                className="alert alert-warning d-flex align-items-center justify-content-center"
                role="alert"
              >
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                Todavía no hay notas en el sistema
              </div>
            ) : (
              state.map((note) => (
                <RowNote
                  key={note.id}
                  note={note}
                  handleRemoveNote={handleRemoveNote}
                  handleUpdateNote={(note) =>{
                    handleUpdateNote(note);
                    setShowForm(true);
                  }}
                />
              ))
            )}
          </ol>
        </>
      )}
    </div>
  );
};
