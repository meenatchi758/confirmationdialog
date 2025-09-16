import React, { useState } from "react";
import ConfirmationDialog from "./ConfirmationDialog";

export default function App() {
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    alert("✅ Item deleted!");
    setOpen(false);
  };

  return (
    <div className="app">
      <h1>Mini Project 3: Confirmation Dialog</h1>
      <button className="btn" onClick={() => setOpen(true)}>
        Delete Item
      </button>

      <ConfirmationDialog
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleDelete}
        title="Are you sure?"
        message="Do you really want to delete this item? This action cannot be undone."
      />
    </div>
  );
}
