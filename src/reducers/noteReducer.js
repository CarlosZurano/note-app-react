import { v4 as uuidv4 } from "uuid";

export const noteReducer = (state = [], action) => {
  switch (action.type) {
    case "add_note":
      return [
        ...state,
        {
          id: uuidv4(),
          title: action.payload.title,
          content: action.payload.content,
          created_at: new Date(),
        },
      ];

    case "remove_note":
      return state.filter((note) => note.id !== action.payload);

    case "update_note":
      return state.map((note) =>
        note.id === action.payload.id
          ? {
              ...note,
              title: action.payload.title,
              content: action.payload.content,
            }
          : note
      );
    default:
      return state;
  }
};
