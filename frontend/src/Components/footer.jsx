import React from "react";
import { Container, Row, Col, Nav, Navbar } from "react-bootstrap";

const Footer = () => {
  return (
    <>
      <footer style={{ backgroundColor: "#333", color: "#fff", marginTop: "50px", paddingTop:"20px" }}>
        <Container>
          <Row>
            <Col md={3} className="text-center">
              <h5 style={{ color: "#fff" }}>About Us</h5>
              <p style={{ color: "#ccc" }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit
                amet nulla auctor, vestibulum magna sed, convallis ex.
              </p>
            </Col>
            <Col md={3} className="text-center">
              <h5 style={{ color: "#fff" }}>Quick Links</h5>
              <Nav className="flex-column">
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  Home
                </Nav.Link>
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  About
                </Nav.Link>
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  Contact
                </Nav.Link>
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  FAQ
                </Nav.Link>
              </Nav>
            </Col>
            <Col md={3} className="text-center">
              <h5 style={{ color: "#fff" }}>Follow Us</h5>
              <Nav className="flex-column">
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  <i className="fab fa-facebook-f"></i> Facebook
                </Nav.Link>
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  <i className="fab fa-twitter"></i> Twitter
                </Nav.Link>
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  <i className="fab fa-instagram"></i> Instagram
                </Nav.Link>
                <Nav.Link href="#" style={{ color: "#ccc" }}>
                  <i className="fab fa-linkedin-in"></i> LinkedIn
                </Nav.Link>
              </Nav>
            </Col>
            <Col md={3} className="text-center">
              <h5 style={{ color: "#fff" }}>Contact Us</h5>
              <p style={{ color: "#ccc" }}>
                <i className="fas fa-map-marker-alt"></i> 123 Main St, Anytown,
                USA
              </p>
              <p style={{ color: "#ccc" }}>
                <i className="fas fa-phone"></i> (123) 456-7890
              </p>
              <p style={{ color: "#ccc" }}>
                <i className="fas fa-envelope"></i> [info@example.com](mailto:info@example.com)
              </p>
            </Col>
          </Row>
          <Row>
            <Col className="text-center">
              <span style={{ color: "#fff" }}>
                Copyright &copy; MehakSharma
              </span>
            </Col>
          </Row>
        </Container>
      </footer>
    </>
  );
};

export default Footer;