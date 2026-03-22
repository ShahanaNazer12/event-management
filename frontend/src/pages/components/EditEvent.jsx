import { useEffect, useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useParams, useNavigate } from "react-router-dom";
import { Formik } from "formik";
import * as yup from "yup";
import instance from "../../axios"; // ✅ FIXED PATH

function EditEvent() {

  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  const schema = yup.object().shape({
    title: yup.string().required("Title required"),
    description: yup.string().required("Description required"),
  });

  const fetchEvent = async () => {
    const { data } = await instance.get(`/event/getevent`);
    const found = data.find((e) => e._id === id);

    setEvent(found); // ✅ FIXED
  };

  useEffect(() => {
    fetchEvent();
  }, []);

  const handleSubmit = async (values) => {
    await instance.put(`/event/upevent/${id}`, values);
    alert("Updated Successfully");
    navigate("/");
  };

  if (!event) return <p>Loading...</p>;

  return (
    <Container>

      <h2>Edit Event</h2>

      <Formik
        enableReinitialize={true}
        initialValues={{
          title: event.title,
          description: event.description
        }}
        validationSchema={schema}
        onSubmit={handleSubmit}
      >
        {({ handleSubmit, handleChange, values }) => (
          <Form onSubmit={handleSubmit}>

            <Form.Control
              name="title"
              value={values.title}
              onChange={handleChange}
              className="mb-2"
            />

            <Form.Control
              name="description"
              value={values.description}
              onChange={handleChange}
              className="mb-2"
            />

            <Button type="submit">Update</Button>

          </Form>
        )}
      </Formik>

    </Container>
  );
}

export default EditEvent;