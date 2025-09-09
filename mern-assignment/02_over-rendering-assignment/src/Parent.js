import React, { useState, useCallback, useMemo } from 'react';
import ItemList from './ItemList';

function Parent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [items] = useState(["Apple", "Banana", "Orange", "Mango"]);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredItems = useMemo(() =>
    items.filter(item =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    ), [items, searchTerm]
  );

  const onItemClick = useCallback((item) => {
    console.log("Clicked:", item);
  }, []);

  return (
    <div>
      <input
        type="text"
        placeholder="Search..."
        value={searchTerm}
        onChange={handleChange}
      />
      <ItemList items={filteredItems} onItemClick={onItemClick} />
    </div>
  );
}

export default Parent;
