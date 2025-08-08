import * as yup from "yup";

export const loginInitialValues = {
  email: "",
  password: "",
};

export const loginValidatior = yup.object({
  email: yup
    .string()
    .trim()
    .email("invalid email")
    .required("email is required"),
  password: yup
    .string()
    .trim()
    .min(6, "min 6 characters required")
    .required("password is required"),
});
