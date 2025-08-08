import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import type { RootState } from "../redux/store";
import { logout } from "../redux/authSlice";
import Swal from "sweetalert2";
import useFuzzySearch from "../hooks/useFuzzySearch";
import toast from "react-hot-toast";
import type { Product } from "../types/Types";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        toast.error("failed to load products");
        console.log(error);
      }
    };
    fetchProducts();
  }, []);

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You are going to logout from the site.",
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, go!",
      cancelButtonText: "No, stay here",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(logout());
        navigate("/login");
      }
    });
  };

  const handleSuggestionClick = (productId: number) => {
    navigate(`/product/${productId}`);
    setSearchTerm("");
    setShowSuggestions(false);
  };

  const suggestions = useFuzzySearch(products, searchTerm);
  // console.log(isLoggedIn)
  return (
    <nav className="flex items-center justify-between px-17 py-4 shadow-md bg-white fixed z-10 w-screen">
      <div className="flex items-center gap-10">
        <button
          className="lg:hidden text-2xl"
          onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
        >
          <i className="fa fa-bars" aria-hidden="true"></i>
        </button>

        <h1 className="text-xl font-bold">SHOP.CO</h1>

        <ul className="hidden lg:flex gap-6 font-medium text-sm">
          <li className="hover:text-gray-600">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-gray-600">
            <Link to="/products">Shop</Link>
          </li>
          <li className="hover:text-gray-600">
            <Link to="/contact">Contact</Link>
          </li>
          <li className="hover:text-gray-600">
            <Link to="/about">About</Link>
          </li>
          <li className="hover:text-gray-600">
            <Link to="#">Account</Link>
          </li>
        </ul>
      </div>

      <div className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 w-96">
        <i className="fa fa-search text-gray-500 mr-2" aria-hidden="true"></i>
        <input
          type="search"
          placeholder="Search for products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          className="bg-transparent focus:outline-none w-full"
        />
        {suggestions.length === 0 && showSuggestions && searchTerm && (
          <ul className="absolute top-full mt-2 bg-white shadow-lg rounded w-full max-h-60 overflow-y-auto z-50">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm truncate">
              no items found
            </li>
          </ul>
        )}
        {showSuggestions && searchTerm && suggestions.length > 0 && (
          <ul className="absolute top-full mt-2 bg-white shadow-lg rounded w-full max-h-60 overflow-y-auto z-50">
            {suggestions.map((item) => (
              <li
                key={item.id}
                onClick={() => handleSuggestionClick(item.id)}
                className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm truncate"
              >
                {item.title}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="flex items-center gap-4 text-xl">
        <div className="lg:hidden">
          <i className="fa fa-search " aria-hidden="true"></i>
        </div>
        <a href="/cart">
          {" "}
          <i
            className="fa fa-shopping-cart hover:text-gray-600"
            aria-hidden="true"
          ></i>
        </a>
        <a href="/wishlist">
          {" "}
          <i className="fa fa-heart hover:text-gray-600" aria-hidden="true"></i>
        </a>

        {isLoggedIn ? (
          <div className="text-sm">
            <button onClick={handleLogout}>
              <i
                className="fa fa-sign-out hover:text-gray-600"
                aria-hidden="true"
              >
                {" "}
                Logout
              </i>
            </button>
          </div>
        ) : (
          <div className="flex gap-0.5 p-1 bg-gray-200 rounded-full w-fit">
            <button
              onClick={() => {
                navigate("/login");
              }}
              className="px-4 py-1 rounded-full text-sm
           bg-black text-white"
            >
              Login
            </button>
            <button
              onClick={() => {
                navigate("/register");
              }}
              className="px-4 py-1 rounded-full text-sm text-black"
            >
              {" "}
              Register
            </button>
          </div>
        )}
      </div>

      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md p-4 lg:hidden">
          <ul className="flex flex-col gap-3 text-sm font-medium">
            <li>
              <a href="/">Home</a>
            </li>
            <li>
              <a href="/products">Shop</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
            <li>
              <a href="#">Account</a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
