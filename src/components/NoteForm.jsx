import { useState, useEffect } from 'react';
import { useNoteContext } from '../context/NoteContext';
import styles from './NoteForm.module.css';

const NoteForm = ({ note, onClose }) => {
  const { dispatch } = useNoteContext();
  const [formData, setFormData] = useState({
    title: '',
    content: '',
  });

  useEffect(() => {
    if (note) {
      setFormData({ title: note.title, content: note.content });
    }
  }, [note]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    if (note) {
      dispatch({
        type: 'UPDATE_NOTE',
        payload: { ...note, ...formData },
      });
    } else {
      dispatch({
        type: 'ADD_NOTE',
        payload: formData,
      });
    }
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h2>{note ? 'Edit Note' : 'Add New Note'}</h2>
      <input
        type="text"
        placeholder="Title"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        className={styles.input}
      />
      <textarea
        placeholder="Content"
        value={formData.content}
        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
        className={styles.textarea}
      />
      <div className={styles.buttons}>
        <button type="submit" className={styles.submitButton}>
          {note ? 'Update' : 'Add'}
        </button>
        <button type="button" onClick={onClose} className={styles.cancelButton}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default NoteForm;