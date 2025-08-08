import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import toast from "react-hot-toast";
import type { Product } from "../types/Types";
import { Link } from "react-router-dom";
import { SyncLoader } from "react-spinners";
import CategorySection from "../components/CategorySection";

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        setIsLoading(false);
        toast.error("failed to load products");
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <Hero />
      <CategorySection />
      <div className="p-3 py-10">
        <h1 className="text-center text-4xl font-medium">Latest Products</h1>
        {isLoading ? (
          <div className="flex justify-center items-center h-64">
            <span className="font-medium text-lg">Loading</span>{" "}
            <SyncLoader color="#000" size={5} />
          </div>
        ) : (
          <div className="grid justify-self-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
            {products.slice(0, 8).map((product) => (
              <ProductCard
                key={product.id}
                product={{ ...product }}
                // onAddToCart={()=>addTocart(product.id)}
              />
            ))}
          </div>
        )}

        <Link
          to="/products"
          className="mt-6 mx-auto block w-fit border border-black px-8 py-2.5 rounded-full text-sm hover:bg-black hover:text-white transition"
        >
          View all
        </Link>
      </div>
    </>
  );
};
export default Home;
