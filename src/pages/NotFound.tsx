import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center space-y-4">
      <h1 className="text-4xl font-bold text-gray-800">Page not found</h1>
      <p className="text-gray-500">
        Oops! It looks like something went wrong or doesn't exist.
      </p>
      <Link
        to={"/"}
        className="inline-block mt-4 px-6 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition"
      >
        Go home
      </Link>
    </div>
  );
};

export default NotFound;
