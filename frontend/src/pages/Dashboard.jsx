import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setEvents } from "../redux/eventSlice";
import instance from "../axios";
import EventCard from "./components/EventCard";
import { Container, Row, Col } from "react-bootstrap";
import "./Dashboard.css";

function Dashboard() {

  const dispatch = useDispatch();
  const { events } = useSelector(state => state.events);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data } = await instance.get("/event/getevent");
      dispatch(setEvents(data));
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <Container className="dashboard-container">

      <h2 className="dashboard-title">Upcoming Events</h2>

      <Row>
        {events.map(event => (
          <Col key={event._id} md={6} lg={4} className="mb-4">
            <EventCard event={event} />
          </Col>
        ))}
      </Row>

    </Container>
  );
}

export default Dashboard;