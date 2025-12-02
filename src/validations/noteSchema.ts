import * as Yup from "yup";

export const noteSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(3, "Minimum 3 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Minimum 10 characters"),
});
