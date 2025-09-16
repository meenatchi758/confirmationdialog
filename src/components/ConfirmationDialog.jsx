import React from "react";
import DialogPortal from "./DialogPortal";

export default function ConfirmationDialog({ open, onClose, onConfirm, title, message }) {
  if (!open) return null;

  return (
    <DialogPortal>
      <div className="overlay">
        <div className="dialog">
          <h2>{title}</h2>
          <p>{message}</p>
          <div className="actions">
            <button className="btn cancel" onClick={onClose}>Cancel</button>
            <button className="btn confirm" onClick={onConfirm}>Confirm</button>
          </div>
        </div>
      </div>
    </DialogPortal>
  );
}
