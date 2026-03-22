import { useSelector } from "react-redux";
import { Container, Card, Row, Col, Image } from "react-bootstrap";
import "./Profile.css";

function Profile() {

  const { user } = useSelector(state => state.auth);

  return (
    <Container className="profile-container">

      <Row className="justify-content-center">
        <Col md={6}>

          <Card className="profile-card">

            <Card.Body className="text-center">

              {/* Profile Image */}
              <Image
                src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                roundedCircle
                className="profile-img"
              />

              {/* User Info */}
              <h3 className="mt-3">{user?.fullName}</h3>

              <p className="text-muted">{user?.email}</p>

              <span className="role-badge">
                {user?.role}
              </span>

            </Card.Body>

          </Card>

        </Col>
      </Row>

    </Container>
  );
}

export default Profile;