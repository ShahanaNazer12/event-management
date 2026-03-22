import { useEffect } from "react";
import { Container, Card, Button, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { setEvents, deleteEvent as deleteEventAction } from "../redux/eventSlice";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import "./EventList.css";

function EventList() {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const events = useSelector((state) => state.events.events);

  const handleDelete = async (id) => {
    try {
      await instance.delete(`/event/delevent/${id}`);
      dispatch(deleteEventAction(id));
      alert("Deleted");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleEdit = (event) => {
    navigate(`/editevent/${event._id}`);
  };

  const fetchEvents = async () => {
    try {
      const { data } = await instance.get("/event/getevent");
      dispatch(setEvents(data));
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  return (
    <Container className="event-container">

      <h2 className="event-title">All Events</h2>

      <Row>
        {events.map((event) => (
          <Col md={6} lg={4} key={event._id} className="mb-4">

            <Card className="event-card">

              <Card.Body>

                <Card.Title className="event-card-title">
                  {event.title}
                </Card.Title>

                <Card.Text className="event-card-desc">
                  {event.description}
                </Card.Text>

                <div className="event-btns">
                  <Button
                    variant="outline-warning"
                    size="sm"
                    onClick={() => handleEdit(event)}
                  >
                    Edit
                  </Button>

                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => handleDelete(event._id)}
                  >
                    Delete
                  </Button>
                </div>

              </Card.Body>

            </Card>

          </Col>
        ))}
      </Row>

    </Container>
  );
}

export default EventList;