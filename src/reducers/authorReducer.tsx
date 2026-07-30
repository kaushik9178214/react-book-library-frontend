import type { Author, AuthorAction } from "../types";

export function authorReducer(state: Author[], action: AuthorAction) {
  switch (action.type) {
    case "ADD":
      return [...state, action.payload];

    case "EDIT":
      return state.map((a) => (a.id == action.payload.id ? action.payload : a));

    case "DELETE":
      return state.filter((a) => a.id != action.payload);

    default:
      return state;
  }
}
