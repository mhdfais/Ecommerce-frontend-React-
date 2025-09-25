import { ErrorMessage, Field, Form, Formik } from "formik";
import {
  loginInitialValues,
  loginValidatior,
} from "../utils/validations/loginValidator";
import type { LoginFormData, UserData } from "../types/Types";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { login } from "../redux/authSlice";
import { useDispatch } from "react-redux";

const LoginForm = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleLogin = async (values: LoginFormData) => {
    try {
      const storedUsers = localStorage.getItem("users");
      const users: UserData[] = storedUsers ? JSON.parse(storedUsers) : [];

      if (users.length === 0) {
        toast.error("No registered users found. Please sign up first.");
        return;
      }

      const user = users.find((u) => u.email === values.email);

      if (!user) {
        toast.error("Email not found. Please register.");
        return;
      }

      if (user.password !== values.password) {
        toast.error("Incorrect password. Please try again.");
        return;
      }

      dispatch(login());
      toast.success("Login successful.");
      navigate("/");
    } catch (error) {
      toast.error("Failed to login, please try again");
      console.error(error);
    }
  };

  return (
    <div
      className="rounded-xl p-4 bg-white shadow-xl w-100
    "
    >
      <h1 className="text-center text-3xl font-bold mb-1">SHOP.CO</h1>
      <h1 className="text-center text-2xl font-semibold mb-3">Welcome back</h1>
      <Formik
        validationSchema={loginValidatior}
        initialValues={loginInitialValues}
        onSubmit={handleLogin}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="mt-3">
              <label htmlFor="">Email</label>
              <br />
              <Field
                className="border rounded-sm p-1 border-gray-300 pl-3 mt-2 w-full focus:outline-none"
                name="email"
                type="email"
                placeholder="example@gmail.com"
              />
              <ErrorMessage
                className="text-sm text-red-500"
                component="div"
                name="email"
              />
            </div>
            <div className="mt-3">
              <label htmlFor="">Password</label>
              <br />
              <Field
                className="border rounded-sm p-1 border-gray-300 pl-3 mt-2 w-full focus:outline-none"
                name="password"
                type="password"
                placeholder="password"
              />
              <ErrorMessage
                className="text-sm text-red-500"
                component="div"
                name="password"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="block m-auto mt-5 border w-full rounded-md bg-black text-white p-1.5 hover:bg-gray-900"
            >
              {isSubmitting ? "Logging" : "Login "}
            </button>
            <div className="text-center mt-2">
              <p className="text-sm">
                Don't have an account{" "}
                <Link className="underline text-gray-600" to="/register">
                  Sign up
                </Link>
              </p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default LoginForm;
