import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import type { ProductCardProps } from "../types/Types";
import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MoonLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { addToCart, removeFromCart } from "../redux/cartSlice";

const ProductCard = ({
  product,
  onWishlistToggle,
}: ProductCardProps) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);
  const [inCart, setInCart] = useState(false);
  const isLoggedIn=useSelector((state:RootState)=>state.auth.isLoggedIn)
  const cartItems = useSelector((state: RootState) => state.cart.items);
  useEffect(() => {
    const wishlistItems = localStorage.getItem("wishlist");
    const wishlist = wishlistItems ? JSON.parse(wishlistItems) : [];
    setIsWishlisted(wishlist.includes(product.id));

    const item = cartItems.some((item) => item.id === product.id);
    if (item) setInCart(true);
  }, [product.id]);

  const setWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();

    if(!isLoggedIn){
      toast.error('please login...')
      return
    }


    const wishlistItems = localStorage.getItem("wishlist");
    let wishlist = wishlistItems ? JSON.parse(wishlistItems) : [];

    if (isWishlisted) {
      wishlist = wishlist.filter((id: number) => id !== product.id);
      setIsWishlisted(false);
      toast.success("product removed from wishlist");
      onWishlistToggle?.();
    } else {
      wishlist.push(product.id);
      setIsWishlisted(true);
      toast.success("product added to wishlist");
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  };

  const setAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();

     if(!isLoggedIn){
      toast.error('please login...')
      return
    }

    const item = cartItems.some((item) => item.id === product.id);
    if (item) {
      dispatch(removeFromCart(product.id));
      toast.success("product removed from cart");
      setInCart(false);
    } else {
      dispatch(addToCart(product));
      toast.success("product added to cart");
      setInCart(true);
    }
  };

  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="w-full max-w-xs bg-white shadow-md rounded-lg overflow-hidden cursor-pointer hover:shadow-xl transition relative"
    >
      <div className="relative w-full h-60 flex justify-center items-center bg-white p-4">
        {imgLoading && (
          <div className="absolute z-10">
            <MoonLoader size={25} color="#000" />
          </div>
        )}

        <img
          src={product.image}
          alt={product.title}
          onLoad={() => setImgLoading(false)}
          onError={() => setImgLoading(false)}
          className={`w-full h-full object-contain duration-500 hover:scale-110 transition-transform ${
            imgLoading ? "opacity-0" : "opacity-100"
          }`}
        />
      </div>

      <button
        onClick={setWishlist}
        className="absolute top-3 right-3 bg-white p-1 rounded-full shadow text-red-500"
      >
        {isWishlisted ? <FaHeart /> : <FaRegHeart />}
      </button>

      <div className="p-4 space-y-2">
        <h3 className="text-md font-semibold truncate">{product.title}</h3>

        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-black">${product.price}</span>
        </div>

        {product.rating && (
          <div className="text-yellow-500 text-sm">
            ⭐ {product.rating.rate} / 5
          </div>
        )}

        <button
          onClick={setAddToCart}
          className="mt-2 w-full flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold bg-black text-white rounded-full hover:bg-gray-800 transition"
        >
          <FaShoppingCart />
          {inCart ? "Remove from cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
