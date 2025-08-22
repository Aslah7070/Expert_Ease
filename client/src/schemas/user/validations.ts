
import * as Yup from "yup"

export const userLogin=Yup.object({
    email:Yup.string()
     .email("Invalid Email Address")
     .required("Email is required"),
    password:Yup.string() 
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

})

export const userRegister = Yup.object({
  name: Yup.string().required("Name is required"),
  email: Yup.string()
    .email("Invalid Email Address")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
    .required("Phone number is required"),
  password: Yup.string()
    .min(6, "Password must be at least six chars")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match")
    .required("Confirm Password is required"),
});
