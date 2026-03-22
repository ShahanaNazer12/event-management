import { useNavigate } from "react-router-dom";
import instance from "../axios";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Container, Card, Button } from "react-bootstrap";
import "./Register.css";

function Register() {

  const navigate = useNavigate();

  // ✅ Validation Schema
  const validationSchema = Yup.object({
    fullName: Yup.string().required("Full Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string()
      .min(6, "Minimum 6 characters")
      .required("Password is required"),
  });

  // ✅ Submit Handler
  const handleSubmit = async (values, { resetForm }) => {
    try {
      await instance.post("/auth/register", values);
      resetForm();
      navigate("/loginnew");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <Container className="register-container">

      <Card className="register-card">

        <h3 className="text-center mb-4">Create Account</h3>

        <Formik
          initialValues={{ fullName: "", email: "", password: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >

          <Form>

            {/* Full Name */}
            <div className="form-group">
              <Field
                type="text"
                name="fullName"
                placeholder="Full Name"
                className="form-control"
              />
              <ErrorMessage name="fullName" component="div" className="error" />
            </div>

            {/* Email */}
            <div className="form-group">
              <Field
                type="email"
                name="email"
                placeholder="Email"
                className="form-control"
              />
              <ErrorMessage name="email" component="div" className="error" />
            </div>

            {/* Password */}
            <div className="form-group">
              <Field
                type="password"
                name="password"
                placeholder="Password"
                className="form-control"
              />
              <ErrorMessage name="password" component="div" className="error" />
            </div>

            <Button type="submit" className="w-100 register-btn">
              Register
            </Button>

          </Form>

        </Formik>

      </Card>

    </Container>
  );
}

export default Register;