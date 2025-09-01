import * as Yup from "yup";

export const expertValidationSchema = Yup.object().shape({
  firstName: Yup.string()
    .required("First name is required")
    .min(4, "First name must be at least 4 characters"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits"),
  experience: Yup.number()
    .required("Experience is required")
    .min(3, "Experience must be at least 3 years"),
  location: Yup.string().optional(),
  profession: Yup.string().required("Profession is required"),
  about: Yup.string()
    .required("About is required")
    .min(10, "Please write at least 10 characters"),
  skills: Yup.array()
    .of(Yup.string())
    .min(1, "Please add at least one skill"),
  languages: Yup.array()
    .of(Yup.string())
    .min(1, "Please add at least one language"),
  termsVersion: Yup.boolean()
    .oneOf([true], "You must accept the Terms and Conditions"),
  privacyVersion: Yup.boolean()
    .oneOf([true], "You must accept the Privacy Policy"),
//   profileFile: Yup.mixed()
//     .required("Profile is required")
//     .test(
//       "fileType",
//       "Only images are allowed",
//       (value) => value && ["image/jpeg", "image/png", "image/jpg"].includes(value.type)
//     )

});
