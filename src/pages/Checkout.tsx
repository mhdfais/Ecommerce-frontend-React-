import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { ErrorMessage, Field, Form, Formik } from "formik";
import {
  shippingFormValidator,
  shippingInitialValues,
} from "../utils/validations/ShippingFormValidator";
import { useNavigate } from "react-router-dom";
import type { shippingFormData } from "../types/Types";
import toast from "react-hot-toast";
import { clearCart } from "../redux/cartSlice";
import { useEffect } from "react";

const Checkout = () => {
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  useEffect(()=>{
    if(cartItems.length===0){
      navigate('/products')
    }
  },[])

  const handlePlaceOrder = (values: shippingFormData) => {
    navigate("/order-success");
    dispatch(clearCart());
    toast.success("order placed...");
  };
  return (
    <div className="max-w-6xl mx-auto px-4 py-10 pt-25">
      <Formik
        onSubmit={handlePlaceOrder}
        initialValues={shippingInitialValues}
        validationSchema={shippingFormValidator}
      >
        <Form className="grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>

            <div className="space-y-4">
              <div className="space-y-1">
                <Field
                  type="text"
                  placeholder="Full Name"
                  name="name"
                  className="w-full border rounded px-4 py-2"
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="text-red-500 text-sm min-h-[1.25rem]"
                />
              </div>

              <div className="space-y-1">
                <Field
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className="w-full border rounded px-4 py-2"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="text-red-500 text-sm min-h-[1.25rem]"
                />
              </div>

              <div className="space-y-1">
                <Field
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  className="w-full border rounded px-4 py-2"
                />
                <ErrorMessage
                  name="phone"
                  component="div"
                  className="text-red-500 text-sm min-h-[1.25rem]"
                />
              </div>

              <div className="space-y-1">
                <Field
                  type="text"
                  name="address"
                  placeholder="Street Address"
                  className="w-full border rounded px-4 py-2"
                />
                <ErrorMessage
                  name="address"
                  component="div"
                  className="text-red-500 text-sm min-h-[1.25rem]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 space-y-1">
                  <Field
                    type="text"
                    name="city"
                    placeholder="City"
                    className="w-full border rounded px-4 py-2"
                  />
                  <ErrorMessage
                    name="city"
                    component="div"
                    className="text-red-500 text-sm min-h-[1.25rem]"
                  />
                </div>
                <div className="flex-1 space-y-1">
                  <Field
                    type="text"
                    name="zipcode"
                    placeholder="Zip Code"
                    className="w-full border rounded px-4 py-2"
                  />
                  <ErrorMessage
                    name="zipcode"
                    component="div"
                    className="text-red-500 text-sm min-h-[1.25rem]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-2">Payment Method</h3>
              <div className="space-y-2">
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" defaultChecked />
                  <span>Cash on Delivery</span>
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="payment" disabled />
                  <span className="text-gray-500">
                    Credit/Debit Card (Coming Soon)
                  </span>
                </label>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-4 border-b pb-6">
              {cartItems.map((item) => (
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img className="w-10" src={item.image} alt="" />
                    <div>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                      <p className="font-medium">{item.title}</p>
                    </div>
                  </div>
                  <p className="font-semibold">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free Shipping</span>
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={() => handlePlaceOrder}
              className="mt-6 w-full bg-black text-white py-3 rounded hover:bg-gray-900 transition"
            >
              Place Order
            </button>
          </div>
        </Form>
      </Formik>
    </div>
  );
};

export default Checkout;
