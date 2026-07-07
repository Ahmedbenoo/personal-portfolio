import { Container, Row, Col } from "react-bootstrap";
import { MailchimpForm } from "./MailchimpForm";
import logo from "../assets/img/logo-me.svg";
import navIcon1 from '../assets/img/nav-icon1.svg';
import navIcon2 from '../assets/img/github-icon.png';
import navIcon3 from '../assets/img/whatsapp-xl.png';

export const Footer = () => {
  // whatsapp

  const phoneNumber = '+201092313486'; // Replace with the recipient's WhatsApp number

  const openWhatsApp = () => {
    window.open(`https://wa.me/${phoneNumber}`, '_blank');
  };
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <MailchimpForm />
          <Col size={12} sm={6} className="logg">
            <img src={logo} alt="Logo" className="log" />
          </Col>

          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/ahmed-mahmoud-fathy-a82a94207" target="_blank"><img src={navIcon1} alt="" /></a>
              <a href="https://github.com/Ahmedbenoo" target="_blank"><img src={navIcon2} alt="" className="scal" /></a>
              <a href="" onClick={openWhatsApp}><img src={navIcon3} alt="" className="scal2" /></a>
            </div>

            <p>Copyright 2025. All Rights Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
