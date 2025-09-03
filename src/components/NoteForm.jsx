export const NoteForm = ({ noteInput, handleSubmit, handleNoteInput, editingNote }) => {
  const { title, content } = noteInput;

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "60vh",
        backgroundImage: 'url("/ruta-de-tu-imagen.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: "2rem",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="p-4 rounded shadow"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.9)", minWidth: "300px" }}
      >
        <h2 className="text-center mb-3">
          {editingNote ? "Editar Nota" : "Nueva Nota"}
        </h2>

        <input
          type="text"
          placeholder="Título"
          name="title"
          value={title}
          onChange={handleNoteInput}
          className="form-control mb-3"
        />

        <textarea
          className="form-control mb-3"
          name="content"
          value={content}
          onChange={handleNoteInput}
          placeholder="Contenido de la nota"
          rows={4}
        />

        <button type="submit" className="btn btn-primary w-100">
          {editingNote ? "Actualizar nota" : "Añadir nota"}
        </button>
      </form>
    </div>
  );
};
