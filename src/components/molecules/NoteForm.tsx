import { useFormik } from "formik";
import { noteSchema } from "../../validations/noteSchema";
import Input from "../atoms/Input";
import Textarea from "../atoms/Textarea";
import Button from "../atoms/Button";
import { useDispatch } from "react-redux";
import { addNote } from "../../redux/notesSlice";
import type { AppDispatch } from "../../redux/store";
import type { FormValues } from "../../types/automs";



export default function NoteForm() {
   const dispatch = useDispatch<AppDispatch>(); // Create dispatch to call Redux actions

   const formik = useFormik<FormValues>({
     initialValues: { title: "", description: "" }, // Default form values
     validationSchema: noteSchema, // Apply Yup validation rules
     onSubmit: (values, { resetForm }) => {
       dispatch(addNote(values)); // Send new note to Redux store
       resetForm(); // Clear the form after submit
     },
   });

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <Input
        label="Title"
        name="title"
        value={formik.values.title}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.title ? formik.errors.title : undefined}
      />

      <Textarea
        label="Description"
        name="description"
        value={formik.values.description}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        rows={4}
        error={
          formik.touched.description ? formik.errors.description : undefined
        }
      />

      <div>
        <Button type="submit">Add Note</Button>
      </div>
    </form>
  );
}
