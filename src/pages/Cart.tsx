import { useEffect, useState } from "react";
import CartItems from "../components/CartItems";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import type { Product } from "../types/Types";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../redux/cartSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const Cart = () => {
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector((state: RootState) => state.cart.items);
  const total = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  useEffect(() => {
    setCartItems(items);
  });

  const goToCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("cart is empty, shop now !");
      return;
    }
    navigate("/checkout");
  };
  return (
    <div className="max-w-7xl mx-auto px-4 py-10 grid lg:grid-cols-3 gap-10 pt-25">
      <div className="lg:col-span-2">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold">Your Cart</h2>
          {cartItems.length !== 0 && (
            <button
              onClick={() => dispatch(clearCart())}
              className="text-gray-500 hover:text-red-500 font-medium underline"
            >
              Clear Cart
            </button>
          )}
        </div>
        <div className="bg-white p-6 rounded-xl shadow">
          {cartItems.length === 0 ? (
            <>
              <p className="text-gray-500">Your cart is empty.</p>
              <button
                className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition mt-5"
                onClick={() => navigate("/products")}
              >
                Shop Now
              </button>
            </>
          ) : (
            cartItems.map((product) => (
              <CartItems
                key={product.id}
                product={product}
                onRemove={() => dispatch(removeFromCart(product.id))}
                increase={() => dispatch(increaseQuantity(product.id))}
                decrease={() => dispatch(decreaseQuantity(product.id))}
              />
            ))
          )}
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow h-fit">
        <h3 className="text-xl font-bold mb-4">Order Summary</h3>
        <div className="flex justify-between mb-2">
          <span>Subtotal</span>
          <span>${total.toFixed(2)}</span>
        </div>

        <div className="flex justify-between mb-2">
          <span>Delivery</span>
          <span>Free Shipping</span>
        </div>
        <hr className="my-4" />
        <div className="flex justify-between font-bold text-lg mb-6">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <button
          onClick={() => navigate("/products")}
          className="w-full border mb-1 text-black font-medium py-2.5 rounded-full hover:bg-gray-100"
        >
          Continue shopping
        </button>
        <button onClick={goToCheckout} className="w-full bg-black text-white py-3 rounded-full hover:bg-gray-800">
          Go to Checkout {"->"}
        </button>
      </div>
    </div>
  );
};

export default Cart;
