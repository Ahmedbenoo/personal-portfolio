"use client";

import { Container, Row, Col } from "react-bootstrap";
import { ScrollReveal } from "./ScrollReveal";

export const Contact = () => {
  return (
    <section className="contact" id="connect">
      <Container>
        <Row className="align-items-center">
          <Col size={12} md={6}>
            <ScrollReveal animation="reveal-scale">
              <img src="/assets/img/contact-img.svg" alt="Contact Us" loading="lazy" decoding="async" />
            </ScrollReveal>
          </Col>
          <Col size={12} md={6}>
            <ScrollReveal animation="reveal-slide-right" delay={120}>
              <div>
                <h2>Get In Touch</h2>
                <form action="https://formspree.io/f/mayrqgde" method="POST">
                  <Row>
                    <Col size={12} sm={6} className="px-1">
                      <input type="text" name="name" placeholder="Your Name" required />
                    </Col>
                    <Col size={12} sm={6} className="px-1">
                      <input type="tel" name="phone" placeholder="Phone No." required />
                    </Col>
                    <Col size={12} sm={6} className="px-1">
                      <input type="email" name="_replyto" placeholder="Your Email" required />
                    </Col>
                    <Col size={12} sm={6} className="px-1">
                      <input type="text" name="subject" placeholder="Subject" required />
                    </Col>
                    <Col size={12} className="px-1">
                      <textarea rows="6" name="message" placeholder="Message" required></textarea>
                      <button type="submit" className="b-r">
                        <span>Send Message</span>
                      </button>
                    </Col>
                  </Row>
                </form>
              </div>
            </ScrollReveal>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
