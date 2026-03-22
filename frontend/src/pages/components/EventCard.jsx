import { Card, Button } from "react-bootstrap";
import "./EventCard.css";

function EventCard({ event }) {
  return (
    <Card className="event-card">

      {/* Optional Image */}
      <div className="event-img-wrapper">
        <img
          src="https://images.unsplash.com/photo-1501281668745-f7f57925c3b4"
          alt="event"
          className="event-img"
        />
      </div>

      <Card.Body>

        <Card.Title className="event-title">
          {event.title}
        </Card.Title>

        <Card.Text className="event-desc">
          {event.description}
        </Card.Text>

        <Button className="event-btn">
          View Details
        </Button>

      </Card.Body>

    </Card>
  );
}

export default EventCard;