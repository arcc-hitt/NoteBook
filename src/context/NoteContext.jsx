import { createContext, useContext, useReducer } from 'react';

const NoteContext = createContext();

const initialState = {
  notes: [],
  searchQuery: '',
};

const noteReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_NOTE':
      return {
        ...state,
        notes: [...state.notes, { ...action.payload, id: Date.now() }],
      };
    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map((note) =>
          note.id === action.payload.id ? action.payload : note
        ),
      };
    case 'DELETE_NOTE':
      return {
        ...state,
        notes: state.notes.filter((note) => note.id !== action.payload),
      };
    case 'SET_SEARCH':
      return {
        ...state,
        searchQuery: action.payload,
      };
    default:
      return state;
  }
};

export const NoteProvider = ({ children }) => {
  const [state, dispatch] = useReducer(noteReducer, initialState);

  const filteredNotes = state.notes.filter((note) =>
    note.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
    note.content.toLowerCase().includes(state.searchQuery.toLowerCase())
  );

  return (
    <NoteContext.Provider value={{ state, dispatch, filteredNotes }}>
      {children}
    </NoteContext.Provider>
  );
};

export const useNoteContext = () => {
  const context = useContext(NoteContext);
  if (!context) {
    throw new Error('useNoteContext must be used within a NoteProvider');
  }
  return context;
};

export default NoteContext;