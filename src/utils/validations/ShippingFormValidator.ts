import type { shippingFormData } from "../../types/Types";
import * as yup from "yup";

export const shippingInitialValues: shippingFormData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  zipcode: "",
  city: "",
};

export const shippingFormValidator = yup.object({
  name: yup.string().trim().min(3, "too short").required("name is required"),
  email: yup
    .string()
    .trim()
    .email("invalid email")
    .required("email is required"),
  phone: yup
    .string()
    .trim()
    .matches(/^[0-9]{10}$/, "phone must be at last 10 digits")
    .required("phone is requried"),
  address: yup.string().trim().min(5, "must be at least 5 characters").required('address is required'),
  zipcode: yup
    .string()
    .trim()
    .matches(/^[0-9]{5,6}$/, "must be at least 5 or 6 digits")
    .required('zip code is required'),
  city: yup.string().trim().required("city is required"),
});
