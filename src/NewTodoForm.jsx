import { useState } from "react";

export function NewTodoForm(props) {
      const [newitem, setNewItems] = useState("");

    function handleSubmit(e) {
    e.preventDefault();
    if (newitem=== "") 
      return
    props.onSubmit(newitem);

    setNewItems("");
  }

  return (
    <form onSubmit={handleSubmit} className="new-item-form">
      <div className="form-row">
        <label htmlFor="item"> <em>
          Enter New Item
          </em></label>
        <input  value={newitem} onChange={(e) => setNewItems(e.target.value)} type="text" id="item" />
      </div>
        <button type="submit">Add Item</button>
    </form>
    )
}