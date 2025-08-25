import Modal from './Modal';
import styles from './DeleteConfirmationModal.module.css';

const DeleteConfirmationModal = ({ isOpen, onClose, onConfirm }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className={styles.deleteConfirmation}>
        <h2>Delete Note</h2>
        <p>Are you sure you want to delete this note? This action cannot be undone.</p>
        <div className={styles.buttons}>
          <button 
            onClick={onConfirm}
            className={styles.deleteButton}
          >
            Delete
          </button>
          <button 
            onClick={onClose}
            className={styles.cancelButton}
          >
            Cancel
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmationModal;
