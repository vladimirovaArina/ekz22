function Cart({ items, onCheckout, onChangeQty, onRemove, onBack }) {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  return (
    <div className="max-w-2xl mx-auto font-serif">
      <Button
        onClick={onBack}
        variant="secondary"
        className="mb-5 flex items-center gap-2"
      >
        <ArrowLeft size={18} />
        Back
      </Button>
      <h2 className="text-2xl font-extrabold mb-6 text-olive-900">
        Your Cart
      </h2>
      {items.length === 0 ? (
        <div className="text-beige-700">Your cart is empty.</div>
      ) : (
        <div className="flex flex-col gap-6">
          {items.map((item, idx) => (
            <Card
              key={idx}
              className="flex flex-col sm:flex-row gap-4 items-center sm:items-start"
            >
              <ProductImage src={item.image} alt={item.name} />
              <div className="flex-1 flex flex-col gap-1 pl-0 sm:pl-4">
                <span className="font-semibold text-lg text-olive-900">
                  {item.name}{" "}
                  <span className="text-xs bg-beige-200 p-1 rounded inline-block ml-2 text-olive-700">
                    {item.size}
                  </span>
                </span>
                <span className="font-semibold text-olive-700">
                  ${item.price.toFixed(2)}
                </span>
                <div className="flex gap-2 items-center mt-1">
                  <label className="text-sm text-olive-900">Qty:</label>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={item.quantity}
                    onChange={(e) =>
                      onChangeQty(idx, parseInt(e.target.value) || 1)
                    }
                    className="border border-beige-400 rounded-2xl w-16 px-3 py-1 bg-beige-50 text-olive-700 text-center focus:outline-olive-700"
                  />
                  <Button
                    variant="secondary"
                    onClick={() => onRemove(idx)}
                    className="px-2 py-1 text-xs"
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </Card>
          ))}
          <div className="font-bold text-right text-xl mt-3 text-olive-900">
            Total: <span className="text-olive-700">${total.toFixed(2)}</span>
          </div>
          <Button
            onClick={onCheckout}
            className="w-full mt-1 text-lg rounded-2xl py-3"
          >
            Checkout
          </Button>
        </div>
      )}
    </div>
  );
}
export default Cart;