import { useState } from 'react';
import { useNoteContext } from '../context/NoteContext';
import Modal from './Modal';
import NoteForm from './NoteForm';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import styles from './NoteList.module.css';

const NoteList = () => {
  const { state, dispatch, filteredNotes } = useNoteContext();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedNote, setSelectedNote] = useState(null);
  const [noteToDelete, setNoteToDelete] = useState(null);

  const handleAddClick = () => {
    setSelectedNote(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (note) => {
    setSelectedNote(note);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (note) => {
    setNoteToDelete(note);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (noteToDelete) {
      dispatch({ type: 'DELETE_NOTE', payload: noteToDelete.id });
      setIsDeleteModalOpen(false);
      setNoteToDelete(null);
    }
  };

  const handleSearch = (e) => {
    dispatch({ type: 'SET_SEARCH', payload: e.target.value });
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>My Notes</h1>
        <button onClick={handleAddClick} className={styles.addButton}>
          Add New Note
        </button>
      </div>

      <div className={styles.searchContainer}>
        <input
          type="text"
          placeholder="Search notes..."
          value={state.searchQuery}
          onChange={handleSearch}
          className={styles.searchInput}
        />
        <div className={styles.noteCount}>
          Showing {filteredNotes.length} of {state.notes.length} notes
        </div>
      </div>

      <div className={styles.grid}>
        {filteredNotes.map((note) => (
          <div key={note.id} className={styles.note}>
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div className={styles.actions}>
              <button
                onClick={() => handleEditClick(note)}
                className={styles.editButton}
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteClick(note)}
                className={styles.deleteButton}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <NoteForm
          note={selectedNote}
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setNoteToDelete(null);
        }}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
};

export default NoteList;