import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import type { Product } from "../types/Types";
import toast from "react-hot-toast";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { MoonLoader, SyncLoader } from "react-spinners";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../redux/store";
import { addToCart, removeFromCart } from "../redux/cartSlice";

const ProductDetails = () => {
  const { productId } = useParams();
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state: RootState) => state.auth.isLoggedIn);
  const [product, setProduct] = useState<Product | null>(null);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [imgLoading, setImgLoading] = useState(true);
  const [inCart, setInCart] = useState(false);

  const cartItems = useSelector((state: RootState) => state.cart.items);

  const setWishlist = () => {
    if (!isLoggedIn) {
      toast.error("please login...");
      return;
    }
    const wishlistItems = localStorage.getItem("wishlist");
    let wishlist = wishlistItems ? JSON.parse(wishlistItems) : [];

    if (isWishlisted) {
      wishlist = wishlist.filter((id: number) => id !== Number(productId));
      setIsWishlisted(false);
      toast.success("product removed from wishlist");
    } else {
      wishlist.push(Number(productId));
      setIsWishlisted(true);
      toast.success("product added to wishlist");
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  };
  const addTocart = (productId: number) => {
    if (!isLoggedIn) {
      toast.error("please login...");
      return;
    }
    const item = cartItems.some((item) => item.id === productId);
    if (item) {
      dispatch(removeFromCart(Number(productId)));
      toast.success("product removed from cart");
      setInCart(false);
    } else {
      dispatch(addToCart(product));
      toast.success("product added to cart");
      setInCart(true);
    }
  };

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `https://fakestoreapi.com/products/${productId}`
        );
        // console.log(res)
        const data = await res.json();
        // console.log(data)
        setProduct(data);
      } catch (error) {
        setIsLoading(false);
        toast.error("Failed to fetch product details");
      } finally {
        setIsLoading(false);
      }
    };
    fetchProduct();

    const wishlistItems = localStorage.getItem("wishlist");
    let wishlist = wishlistItems ? JSON.parse(wishlistItems) : [];
    setIsWishlisted(wishlist.includes(Number(productId)));

    const item = cartItems.some((item) => item.id === Number(productId));
    if (item) setInCart(true);
  }, [productId]);

  if (!product || isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <span className="font-bold text-lg">Loading</span>{" "}
        <SyncLoader color="#000" size={5} />
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-10 pt-25">
      <div className="flex gap-4">
        <div className="relative w-full h-[500px] flex justify-center items-center bg-white p-4 rounded-xl">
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
            className={`w-full h-full object-contain transition-opacity duration-500 ${
              imgLoading ? "opacity-0" : "opacity-100"
            }`}
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="inline-block px-3 py-1 text-xs font-semibold text-white bg-gray-700 rounded-full">
          {product.category}
        </div>

        <h1 className="text-3xl font-bold">{product.title}</h1>

        <div className="text-yellow-500">⭐⭐⭐⭐ {product.rating?.rate}/5</div>

        <div className="">
          <span className="text-2xl font-bold text-black">
            ${product.price}
          </span>
        </div>

        <p className="text-gray-600">{product.description}</p>

        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={setWishlist}
            className="border py-3 px-6 rounded-4xl bg-white"
          >
            <div className=" text-red-500">
              {isWishlisted ? <FaHeart /> : <FaRegHeart />}
            </div>
          </button>

          <button
            onClick={() => addTocart(product.id)}
            className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 flex items-center gap-2"
          >
            <FaShoppingCart />
            {inCart ? "Remove from cart" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
