import React from "react"; 
import { Button, Container } from "react-bootstrap";
import { Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

function HomePage() {
  return (
    <Container className="mt-5">
        <Row className="justify-content-center">
            <Col md={12}>
                <h1>Welcome to the Chatbot Project</h1>
                <p>This is the home page of the chatbot project.</p>
                <Button variant="primary" href="/script">
                    Go to Script Page
                </Button>
            </Col>
            <Col md={12}>
                <Button variant="primary" href="/game-recommend">
                    Go to GameRecommendPage
                </Button>
            </Col>
            
        </Row>
    </Container>
  );
}
export default HomePage;