import Item from "./Item";

import { useAutoAnimate } from "@formkit/auto-animate/react";

export default function List({ items, onDel, onUp }) {
  const [parent] = useAutoAnimate();

  return (
    <div className="list-container w-full max-w-2xl mx-auto py-10 px-4 pb-24">
      <ul ref={parent} className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {items.map((i) => (
          <Item item={i} key={i.id} onDel={onDel} onUp={onUp} />
        ))}
      </ul>
    </div>
  );
}
