import { Container, Form, Button, Card } from "react-bootstrap";
import { Formik } from "formik";
import * as yup from "yup";
import instance from "../axios";
import { useNavigate } from "react-router-dom";
import "./CreateEvent.css";

function CreateEvent() {

  const navigate = useNavigate();

  const schema = yup.object().shape({
    title: yup.string().required("Title is required"),
    description: yup.string().required("Description is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    try {
      const { data } = await instance.post("/event/addevent", values);

      alert("Event Created Successfully");
      navigate("/eventlist");
      resetForm();

    } catch (error) {
      console.log(error.response?.data || error.message);
      alert("Error creating event");
    }
  };

  return (
    <div className="create-event-wrapper">

      <Container>

        <Card className="create-event-card">

          <Card.Body>

            <h3 className="create-title">Create Event</h3>

            <Formik
              validationSchema={schema}
              onSubmit={handleSubmit}
              initialValues={{
                title: "",
                description: ""
              }}
            >
              {({ handleSubmit, handleChange, values, touched, errors }) => (

                <Form noValidate onSubmit={handleSubmit}>

                  {/* Title */}
                  <Form.Group className="mb-3">
                    <Form.Label className="form-label">Event Title</Form.Label>
                    <Form.Control
                      type="text"
                      name="title"
                      value={values.title}
                      placeholder="Enter event title"
                      onChange={handleChange}
                      isValid={touched.title && !errors.title}
                      isInvalid={!!errors.title}
                      className="input-field"
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.title}
                    </Form.Control.Feedback>
                  </Form.Group>

                  {/* Description */}
                  <Form.Group className="mb-3">
                    <Form.Label className="form-label">Description</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={4}
                      name="description"
                      value={values.description}
                      placeholder="Enter event description"
                      onChange={handleChange}
                      isValid={touched.description && !errors.description}
                      isInvalid={!!errors.description}
                      className="input-field"
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.description}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Button type="submit" className="create-btn w-100">
                    Create Event
                  </Button>

                </Form>
              )}
            </Formik>

          </Card.Body>

        </Card>

      </Container>

    </div>
  );
}

export default CreateEvent;