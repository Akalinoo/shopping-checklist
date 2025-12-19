export default function Summary({ items }) {
  const itemsSize = items.length;
  const compItems = items.filter((item) => item.comp).length;
  let message;

  if (itemsSize === 0) {
    message = "Wow, your list is empty!";
  } else if (itemsSize === compItems) {
    message = "You bought all products in your list!";
  } else {
    message = `You have ${itemsSize} product${
      itemsSize > 1 ? "s" : ""
    } in your list and you bought ${compItems} of them.`;
  }

  return (
    <footer className="fixed bottom-0 left-0 w-full bg-teal-600 py-4 text-center font-bold text-white shadow-lg">
      {message}
    </footer>
  );
}
