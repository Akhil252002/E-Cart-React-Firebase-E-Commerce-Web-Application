import { useContext, useMemo } from "react";
import { CartContext } from "../../../Homecomp/CartContext";

const Cart = () => {
  const {
    cart,
    removeFromCart,
    incrementQty,
    decrementQty,
    setCart,
  } = useContext(CartContext);

  const total = useMemo(() => {
    return cart.reduce(
      (acc, item) => acc + item.price * item.qty,
      0
    );
  }, [cart]);

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-3xl text-center mb-6">🛒 My Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty</p>
      ) : (
        <>
          <div className="flex flex-col gap-4 items-center">
            {cart.map((item) => (
              <div
                key={item.id}
                className="w-[800px] flex justify-between border p-4"
              >
                <img src={item.image} className="h-[100px]" />

                <div>
                  <h2>{item.title}</h2>
                  <p>${item.price}</p>
                  <p>
                    Subtotal: $
                    {(item.price * item.qty).toFixed(2)}
                  </p>
                </div>

                <div className="flex gap-2 items-center">
                  <button
                    onClick={() => decrementQty(item.id)}
                    disabled={item.qty === 1}
                  >
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button
                    onClick={() => incrementQty(item.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-2"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-6">
            <h2>Total: ${total.toFixed(2)}</h2>

            <button
              onClick={() => setCart([])}
              className="mt-4 bg-black text-white px-4 py-2"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;