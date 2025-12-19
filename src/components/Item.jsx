export default function Item({ item, onDel, onUp }) {
  return (
    <li className="bg-white shadow-md rounded-xl p-4 flex flex-col items-center justify-between text-center border-2 border-transparent hover:border-pink-400 transition-all">
      <div className="mb-4">
        <input
          type="checkbox"
          checked={item.comp}
          onChange={() => onUp(item.id)}
          className="h-6 w-6 accent-green-400 mb-2 mr-2 cursor-pointer"
        />
        <span
          className={`text-lg font-bold text-black w-full block break-words ${
            item.comp ? "line-through opacity-50" : ""
          }`}
        >
          {item.quantity} {item.title}
        </span>
      </div>
      <button
        onClick={() => onDel(item.id)}
        className="bg-pink-200 text-red-600 px-4 py-1 rounded-lg hover:bg-red-600 hover:text-white transition-colors w-full font-bold"
      >
        X
      </button>
    </li>
  );
}
