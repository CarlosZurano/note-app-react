export const RowNote = ({ note, handleRemoveNote, handleUpdateNote }) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      {/* Contenido de la nota */}
      <div className="ms-2 me-auto">
        <div className="fw-bold">{note.title}</div>
        {note.content}
      </div>

      {/* Fecha y botones */}
      <div className="d-flex align-items-center gap-2">
        {/* Fecha */}
        <span className="badge bg-primary rounded-pill d-flex align-items-center justify-content-center">
          {new Date(note.created_at).toLocaleDateString()}
        </span>

        {/* Botón Editar */}
        <button
          className="btn btn-warning btn-sm"
          onClick={() => handleUpdateNote(note)}
        >
          Editar
        </button>

        {/* Botón Eliminar */}
        <button
          className="btn btn-danger btn-sm"
          onClick={() => handleRemoveNote(note.id)}
        >
          Eliminar
        </button>
      </div>
    </li>
  );
};
