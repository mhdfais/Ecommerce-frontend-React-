import { FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const OrderSuccess = () => {
  const navigate = useNavigate();
  return (
    <div className="h-100 flex items-center justify-center px-4 pt-25">
      <div className="bg-white p-8 rounded-lg shadow-md max-w-md w-full text-center">
        <FaCheckCircle className="text-green-500 text-5xl mb-4 mx-auto" />
        <h2 className="text-2xl font-semibold mb-2">
          Thank you for your purchase!
        </h2>
        <p className="text-gray-600 mb-6">
          Your order has been placed successfully. We'll send you a confirmation
          email shortly.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800 transition"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
