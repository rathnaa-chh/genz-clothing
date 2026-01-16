export default function CartSidebar({ open, cart, onClose, onRemove }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <>
      {open && (
        <div onClick={onClose} className="fixed inset-0 bg-white/50 z-40"/>
      )}
      <div className={`fixed top-0 right-0 h-full w-80 bg-white z-50 transition-transform ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="p-6 border-b flex justify-between">
          <h3 className="font-display text-xl font-bold">Your Cart 🛒</h3>
          <button onClick={onClose}>✕</button>
        </div>
        <div className="p-6 space-y-4">
          {cart.length === 0 && <p className="opacity-60">Cart is empty</p>}
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between">
              <span>{item.name} × {item.qty}</span>
              <button onClick={() => onRemove(item.id)}>❌</button>
            </div>
          ))}
        </div>
        <div className="p-6 border-t font-bold">
          Total: ${total.toFixed(2)}
        </div>
      </div>
    </>
  );
}
