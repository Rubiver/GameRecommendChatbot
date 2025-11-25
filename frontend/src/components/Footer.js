import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col } from "react-bootstrap";

function Footer() {
  return (
    <footer className="bg-dark text-white">
      <Container>
        <Row className="py-3">
          <Col className="text-center">
            <p>&copy; {new Date().getFullYear()} Chatbot Project. All rights reserved.</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
export default Footer;