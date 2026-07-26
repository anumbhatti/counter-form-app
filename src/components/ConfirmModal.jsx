import { FaExclamationTriangle } from "react-icons/fa";

function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div className="modal-overlay">

      <div className="modal">

        <div className="warning-icon">
          <FaExclamationTriangle />
        </div>

        <h2>Reset Counter?</h2>

        <p>
          Are you sure you want to reset the counter?
          This action cannot be undone.
        </p>

        <div className="modal-buttons">

          <button
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            className="confirm-btn"
            onClick={onConfirm}
          >
            Yes, Reset
          </button>

        </div>

      </div>

    </div>
  );
}

export default ConfirmModal;