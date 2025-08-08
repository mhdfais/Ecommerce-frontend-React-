import { useEffect, useState } from "react";
import type { Product } from "../types/Types";
import toast from "react-hot-toast";
import ProductCard from "../components/ProductCard";
import { SyncLoader } from "react-spinners";
import { useNavigate, useSearchParams } from "react-router-dom";

const Products = () => {
  const [searchParams] = useSearchParams();
  const searchParamCategory = searchParams.get("category");
  const [products, setProducts] = useState<Product[]>([]);
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [sortBy, setSortBy] = useState("");
  const navigate = useNavigate();
 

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
  useEffect(() => {
    fetchProducts();
     if (searchParamCategory) setCategory(searchParamCategory);
  }, []);

  const filteredProducts = products
    .filter((item) => {
      const matchesCategory = category ? item.category === category : true;
      const matchesPrice = item.price <= maxPrice;
      return matchesCategory && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0;
    });

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-64">
        <span className="font-medium text-lg">Loading</span>{" "}
        <SyncLoader color="#000" size={5} />
      </div>
    );
  return (
    <div className="flex px-6 py-10 gap-8 max-w-[1400px] mx-auto pt-25">
      <aside className="w-64 hidden lg:block pr-6">
        <h2 className="text-xl font-semibold mb-4">Filters</h2>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-medium text-lg mb-2">Category</h4>
            <div className="flex flex-col gap-1 list-none">
              <li
                className={`cursor-pointer px-2 py-1 rounded ${
                  category === "" ? "bg-black text-white" : "text-gray-700"
                }`}
                onClick={() => setCategory("")}
              >
                All
              </li>
              <li
                className={`cursor-pointer px-2 py-1 rounded ${
                  category === "men's clothing"
                    ? "bg-black text-white"
                    : "text-gray-700"
                }`}
                onClick={() => setCategory("men's clothing")}
              >
                Men's clothing
              </li>
              <li
                className={`cursor-pointer px-2 py-1 rounded ${
                  category === "women's clothing"
                    ? "bg-black text-white"
                    : "text-gray-700"
                }`}
                onClick={() => setCategory("women's clothing")}
              >
                Women's clothing
              </li>
              <li
                className={`cursor-pointer px-2 py-1 rounded ${
                  category === "electronics"
                    ? "bg-black text-white"
                    : "text-gray-700"
                }`}
                onClick={() => setCategory("electronics")}
              >
                Electronics
              </li>
              <li
                className={`cursor-pointer px-2 py-1 rounded ${
                  category === "jewelery"
                    ? "bg-black text-white"
                    : "text-gray-700"
                }`}
                onClick={() => setCategory("jewelery")}
              >
                Jewelry
              </li>
            </div>
          </div>

          <div>
            <h4 className="font-medium mb-2">Price</h4>
            <input
              type="range"
              min="20"
              max="1000"
              defaultValue="1000"
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
            <p>$20 - ${maxPrice}</p>
          </div>
        </div>
      </aside>

      <main className="flex-1">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-semibold hidden lg:block">
            We have found {filteredProducts.length || 0} items for you
          </h1>
          <button
            onClick={() => setShowMobileFilter(true)}
            className="lg:hidden mb-4 border px-4 py-2 rounded text-sm"
          >
            Filter
          </button>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border px-3 py-1 rounded"
            >
              <option value="">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        {showMobileFilter && (
          <div className="fixed inset-0 z-50 backdrop-blur-xs bg-opacity-50 flex justify-end lg:hidden">
            <div className="w-3/4 bg-white h-full p-4 overflow-y-auto">
              <button
                onClick={() => setShowMobileFilter(false)}
                className="mb-4 text-right text-lg font-semibold"
              >
                ✕ Close
              </button>

              <div>
                <h4 className="font-medium mb-2">Category</h4>
                <label>
                  <input type="checkbox" /> T-Shirts
                </label>
                <label>
                  <input type="checkbox" /> Shirts
                </label>
              </div>

              <button className="mt-4 w-full bg-black text-white py-2 rounded-full text-sm">
                Apply Filter
              </button>
            </div>
          </div>
        )}

        <div className="grid justify-self-center grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col justify-center h-100">
              <p className="text-gray-500 text-center">No products found...</p>
              <button
                className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition mt-5"
                onClick={() => navigate("/products")}
              >
                Shop Now
              </button>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>

        {/* <div className="flex justify-center mt-10 gap-2 text-sm">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => handlePageChange(i + 1)}
              className={`px-4 py-2 border rounded ${
                currentPage === i + 1 ? "bg-black text-white" : "bg-white"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div> */}
      </main>
    </div>
  );
};

export default Products;
