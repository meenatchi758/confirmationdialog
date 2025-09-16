import React, { useState } from "react";
import ConfirmationDialog from "./components/ConfirmationDialog";

const App = () => {
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    console.log("✅ Item deleted!");
    setOpen(false);
  };

  return (
    <div className="app">
      <h1>Confirmation Dialog</h1>
      <button onClick={() => setOpen(true)}>Delete Item</button>

      <ConfirmationDialog
        open={open}
        message="Are you sure you want to delete this item?"
        onConfirm={handleDelete}
        onCancel={() => setOpen(false)}
      />
    </div>
  );
};

export default App;
