const Hero = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between gap-12 px-8 py-16 bg-gray-100 pt-30">
      <div className="flex-1 max-w-xl">
        <h2 className="text-4xl font-bold mb-6 leading-tight">
          Discover Your Perfect Style
        </h2>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Explore our latest collection of trendy outfits for every occasion
        </p>
        <div className="flex gap-4">
          <a
            href="/products"
            className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transform hover:-translate-y-0.5 transition"
          >
            Shop Now
          </a>
          <a
            href="#"
            className="border border-black text-black px-6 py-3 rounded-full font-semibold hover:bg-gray-200 transform hover:-translate-y-0.5 transition"
          >
            Learn More
          </a>
        </div>
      </div>

      <div className="flex-1 rounded-xl overflow-hidden shadow-lg">
        <img
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
          alt="Fashion Collection"
          className="w-full h-auto transition-transform duration-500 hover:scale-105"
        />
      </div>
    </section>
  );
};

export default Hero;
