import { ErrorMessage, Field, Form, Formik } from "formik";
import {
  registerInitialValues,
  registerValidator,
} from "../utils/validations/registerValidator";
import { Link, useNavigate } from "react-router-dom";
import type { RegisterFormData, UserData } from "../types/Types";
import toast from "react-hot-toast";

const RegisterForm = () => {
  const navigate=useNavigate()
  const handleRegister = async(values: RegisterFormData) => {
    // setIsCreating(true)
    // console.log(values)
    try {
      // const users=JSON.parse(localStorage.getItem('users'))||[]
      const storedUsers = localStorage.getItem("users");
      const users = storedUsers ? JSON.parse(storedUsers) : [];
      
      if (users.length !== 0) {
        const userExist = users.some(
          (user: UserData) => user.email === values.email
        );
        if (userExist) {
          toast.error("User already exists, please login..");
        
          return;
        }
      }
      users.push({
        name: values.name,
        email: values.email,
        password: values.password,
      });
      localStorage.setItem("users", JSON.stringify(users));
      toast.success("Registration successfull.");
      navigate('/login')
    
    } catch (error) {
      toast.error("failed to regsiter, please try again");
      console.log(error);
    }
  };
  return (
    <div
      className="rounded-xl p-4 bg-white shadow-xl w-100
    "
    >
      <h1 className="text-center text-3xl font-bold mb-1">SHOP.CO</h1>
      <h2 className="text-center text-2xl font-semibold mb-3">Create an account</h2>
      <Formik
        validationSchema={registerValidator}
        initialValues={registerInitialValues}
        onSubmit={handleRegister}
      >
        {({ isSubmitting }) => (
          <Form>
            <div className="mt-3">
              <label htmlFor="">Name</label>
              <br />
              <Field
                className="border rounded-sm p-1 border-gray-300 pl-3 mt-2 w-full focus:outline-none"
                name="name"
                type="text"
                placeholder="John Doe"
              />
              <ErrorMessage
                className="text-sm text-red-500"
                component="div"
                name="name"
              />
            </div>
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
            <div className="mt-3">
              <label htmlFor="">Confirm password</label>
              <br />
              <Field
                className="border rounded-sm p-1 border-gray-300 pl-3 mt-2 w-full focus:outline-none"
                name="confirmPassword"
                type="password"
                placeholder="confirm password"
              />
              <ErrorMessage
                className="text-sm text-red-500"
                component="div"
                name="confirmPassword"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="block m-auto mt-5 border w-full rounded-md bg-black text-white p-1.5 hover:bg-gray-900"
            >
              {isSubmitting ? "Creating..." : "Create account"}
            </button>
            <div className="text-center mt-2 ">
              <p className="text-sm">
                Already have an account{" "}
                <Link className="underline text-gray-600" to="/login">
                  Sign in
                </Link>
              </p>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default RegisterForm;
