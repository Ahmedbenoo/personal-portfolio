"use client";

import { Container, Row, Col } from "react-bootstrap";

const phoneNumber = "201092313486";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <Col size={12} sm={6} className="logg">
            <img src="/assets/img/logo-me.svg" alt="Logo" className="log" />
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/ahmed-mahmoud-fathy-a82a94207" target="_blank" rel="noreferrer">
                <img src="/assets/img/nav-icon1.svg" alt="" />
              </a>
              <a href="https://github.com/Ahmedbenoo" target="_blank" rel="noreferrer">
                <img src="/assets/img/github-icon.png" alt="" className="scal" />
              </a>
              <a href={`https://wa.me/${phoneNumber}`} target="_blank" rel="noreferrer">
                <img src="/assets/img/whatsapp-xl.png" alt="" className="scal2" />
              </a>
            </div>
            <p>Copyright 2025. All Rights Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};
