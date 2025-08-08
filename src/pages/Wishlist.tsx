import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import type { Product } from "../types/Types";
import toast from "react-hot-toast";
import { SyncLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);    
  const navigate=useNavigate()

  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();

      const wishlistItems = localStorage.getItem("wishlist");
      const wishlist = wishlistItems ? JSON.parse(wishlistItems) : [];
      const filtered = data.filter((item: Product) =>
        wishlist.includes(item.id)
      );
      setProducts(filtered);
    } catch (error) {
      setIsLoading(false);
      console.log(error);
      toast.error("failed to load products");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <span className="font-medium text-lg">Loading</span>{" "}
        <SyncLoader color="#000" size={5} />
      </div>
    );

  return (
    <>
      {products.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[300px] gap-4 pt-25">
          <p className="text-center text-gray-600 text-xl">
            Your wishlist is empty
          </p>
          <button
            className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition"
            onClick={() => navigate("/products")}
          >
            Shop Now
          </button>
        </div>
      ) : (
        <div className="p-3 py-10">
          <h1 className="text-center text-4xl font-medium mb-5">My Wishlist</h1>
          <div className="grid justify-self-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard
                product={product}
                onWishlistToggle={() =>
                  setProducts((prev) => prev.filter((p) => p.id !== product.id))
                }
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default Wishlist;
