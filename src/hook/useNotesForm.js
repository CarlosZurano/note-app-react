import { useEffect, useReducer, useState } from "react";
import { noteReducer } from "../reducers/noteReducer";
import Swal from "sweetalert2";

const InitialNote = JSON.parse(localStorage.getItem("notes")) || [];

export const useNotesForm = () => {
  // estado para los inputs
  const [noteInput, setNoteInput] = useState({ title: "", content: "" });

  // reducer
  const [state, dispatch] = useReducer(noteReducer, InitialNote);

  // guardar en localStorage cada vez que cambie el estado
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(state));
  }, [state]);

  // estado para modo edición
  const [editingNote, setEditingNote] = useState(null);

  // cargar datos de la nota a editar en el formulario
  const handleUpdateNote = (note) => {
    setEditingNote(note); // nota que se va a editar
    setNoteInput({
      title: note.title,
      content: note.content,
    }); // precarga los campos en el formulario
  };

  // actualizar estado del input
  const handleNoteInput = (e) => {
    setNoteInput({
      ...noteInput,
      [e.target.name]: e.target.value,
    });
  };

  // procesar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // validar campos 
    if (!noteInput.title.trim() || !noteInput.content.trim()) {
      const missing =
        !noteInput.title.trim() && !noteInput.content.trim()
          ? "título y contenido"
          : !noteInput.title.trim()
          ? "título"
          : "contenido";

      Swal.fire({
        title: "¡Error!",
        text: `No has añadido ningún ${missing} a la tarea.`,
        icon: "error",
        confirmButtonColor: "#d33",
        timer: 2000,
        timerProgressBar: true,
      });

      setNoteInput({ title: "", content: "" });
      return;
    }

    if (editingNote) {
      // actualizar nota existente
      dispatch({
        type: "update_note",
        payload: {
          id: editingNote.id,
          title: noteInput.title,
          content: noteInput.content,
        },
      });

      Swal.fire({
        title: "¡Tarea actualizada!",
        text: `La tarea "${noteInput.title}" ha sido actualizada correctamente.`,
        icon: "success",
        confirmButtonColor: "#3085d6",
        timer: 2000,
        timerProgressBar: true,
      });

      setEditingNote(null); // salimos del modo edición
    } else {
      // agregar nueva nota
      dispatch({
        type: "add_note",
        payload: noteInput,
      });

      Swal.fire({
        title: "¡Tarea añadida!",
        text: `La tarea "${noteInput.title}" ha sido añadida correctamente.`,
        icon: "success",
        confirmButtonColor: "#3085d6",
        timer: 2000,
        timerProgressBar: true,
      });
    }

    setNoteInput({ title: "", content: "" });
  };

  const handleRemoveNote = (id) => {
    dispatch({
      type: "remove_note",
      payload: id,
    });
  };

  return {
    noteInput,
    state,
    editingNote,

    handleSubmit,
    handleNoteInput,
    handleRemoveNote,
    handleUpdateNote,
  };
};
