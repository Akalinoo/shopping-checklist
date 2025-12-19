import { useState, useEffect } from "react";

import Header from "./components/Header.jsx";
import Form from "./components/Form.jsx";
import List from "./components/List.jsx";
import Summary from "./components/Summary.jsx";

export default function App() {
  const [items, setItems] = useState(() => {
    const savedItems = localStorage.getItem("shoppingList");
    if (savedItems) {
      return JSON.parse(savedItems);
    } else {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("shoppingList", JSON.stringify(items));
  }, [items]);

  function addItems(item) {
    setItems((items) => [...items, item]);
  }

  function delItems(id) {
    setItems((items) => items.filter((item) => item.id !== id));
  }

  function updateItems(id) {
    setItems((items) =>
      items.map((item) =>
        item.id == id ? { ...item, comp: !item.comp } : item
      )
    );
  }

  function clearItems() {
    setItems([]);
  }
  return (
    <div className="app min-h-screen bg-purple-100">
      <div className="bg-gradient-to-b from-pink-700 to-red-400 shadow-xl pb-6">
        <Header />
        <Form onAdd={addItems} onClear={clearItems} />
      </div>
      <List items={items} onDel={delItems} onUp={updateItems} />
      <Summary items={items} />
    </div>
  );
}
