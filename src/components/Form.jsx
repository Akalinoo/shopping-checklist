import { useState } from "react";

export default function Form({ onAdd, onClear }) {
  const [title, setTitle] = useState("");
  const [quantity, setQuantity] = useState(1);

  function onSum(e) {
    e.preventDefault();
    if (title) {
      const item = { id: Date.now(), title, quantity, comp: false };

      onAdd(item);

      setTitle("");
      setQuantity(1);
    }
  }
  return (
    <form
      className="py-8 flex items-center justify-center gap-4"
      onSubmit={onSum}
    >
      <input
        type="text"
        placeholder="Enter Product."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="bg-white rounded-full px-6 py-2 text-pink-950 placeholder:text-pink-900/50 outline-none"
      />
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        className="bg-white rounded-full px-4 py-2 text-pink-950 font-bold outline-none cursor-pointer"
      >
        {Array.from({ length: 10 }, (v, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <button
        className="bg-cyan-700 text-white px-6 py-2 rounded-full font-bold hover:bg-cyan-800 transition-colors"
        type="submit"
      >
        Add
      </button>
      <button
        type="button"
        onClick={onClear}
        className="bg-purple-500 text-white px-4 py-2 rounded-full font-bold hover:bg-purple-700 transition-colors"
      >
        Clear
      </button>
    </form>
  );
}
