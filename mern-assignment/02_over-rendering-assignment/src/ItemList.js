import React from 'react';

const ItemList = React.memo(({ items, onItemClick }) => {
  console.log("ItemList rendered");
  return (
    <ul>
      {items.map((item, index) => (
        <li key={index} onClick={() => onItemClick(item)}>{item}</li>
      ))}
    </ul>
  );
});

export default ItemList;
