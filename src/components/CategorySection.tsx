import { useNavigate } from "react-router-dom";

const categories = [
  {
    name: "Men's Clothing",
    category: "men's clothing",
    image:
      "https://plus.unsplash.com/premium_photo-1661326297568-65045688d10a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWVucyUyMGNsb3RoaW5nfGVufDB8fDB8fHww",
  },
  {
    name: "Women's Clothing",
    category: "women's clothing",
    image:
      "https://plus.unsplash.com/premium_photo-1673757110542-e2ce512bf60e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fHdvbWVucyUyMGNsb3RoaW5nfGVufDB8fDB8fHww",
  },
  {
    name: "Jewelry",
    category: "jewelery",
    image:
      "https://plus.unsplash.com/premium_photo-1661645473770-90d750452fa0?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8amV3ZWxyeXxlbnwwfHwwfHx8MA%3D%3D",
  },
  {
    name: "Electronics",
    category: "electronics",
    image:
      "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2FkZ2V0c3xlbnwwfHwwfHx8MA%3D%3D",
  },
];

const CategorySection = () => {
  const navigate = useNavigate();

  const handleClick = (category: string) => {
    navigate(`/products?category=${encodeURIComponent(category)}`);
  };

  return (
    <section className="px-6 py-12 md:px-12 lg:px-20">
      <h2 className="text-3xl font-bold mb-8 text-center">Shop by Category</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <div
            key={i}
            onClick={() => handleClick(cat.category)}
            className="group cursor-pointer relative overflow-hidden rounded-xl shadow hover:shadow-lg transition-all"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-64 object-cover transition-all duration-300 group-hover:blur-xs group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-opacity-40 flex items-center justify-center text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {cat.name}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;
