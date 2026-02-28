import React from "react";

function DynamicList({ title, items, setItems }) {

  const addItem = () => {
    setItems([...items, ""]);
  };

  const removeItem = (index) => {
    const newList = items.filter((_, i) => i !== index);
    setItems(newList);
  };

  const updateItem = (value, index) => {
    const newList = [...items];
    newList[index] = value;
    setItems(newList);
  };

  return (
    <div>

      <h4>{title}</h4>

      {items.map((item, index) => (
        <div key={index}>

          <input
            value={item}
            onChange={(e) => updateItem(e.target.value, index)}
          />

          <button type="button" onClick={() => removeItem(index)}>
            Remove
          </button>

        </div>
      ))}

      <button type="button" onClick={addItem}>
        Add {title}
      </button>

    </div>
  );
}

export default DynamicList;