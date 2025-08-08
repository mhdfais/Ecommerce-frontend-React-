import * as yup from "yup";

export const registerInitialValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export const registerValidator = yup.object({
  name: yup.string().trim().min(3, "too short").required("name is required"),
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
  confirmPassword: yup
    .string()
    .trim()
    .oneOf([yup.ref("password")], "passwords must match")
    .required("confirm password is required"),
});
