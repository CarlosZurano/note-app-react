// export const NoteModal = ({
//    showModel,
//    closeModal,
//    noteInput,
//    handle 
// }) => {
//     return (
//         <div className="modal show d-block" tabIndex="-1">
//             <div className="modal-dialog">
//                 <div className="modal-content">
//                     <div className="modal-header">
//                         <h5 className="modal-title">Nueva nota</h5>
//                         <button 
//                             type="buttton"
//                             className="btn-close"
//                             onClick={closeModal}>
//                         </button>
//                     </div>

//                     <div className="modal-body">
//                         <input 
//                             type="text" 
//                             name="title"
//                             value={title}
//                             onChange={handleNoteInput}
//                             className="form-control mb-2"
//                             placeholder="Titulo"/>
//                     </div>
//                     <textarea 
//                         name="content"
//                         value={content}
//                         onChange={handleNoteInput}
//                         className="form-control"
//                         placeholder="Contenido" >
//                         </textarea>
//                 </div>
//                 <div className="modal-footer">
//                     <button 
//                         className="btn btn-secondary"
//                         onClick={closeModal}>Cerrar
//                     </button>
//                     <button 
//                         className="btn btn-primary"
//                         onClick={handleSubmit}>
//                             Guardar
//                     </button>
//                 </div>
//             </div>

//         </div>
//     )
// }