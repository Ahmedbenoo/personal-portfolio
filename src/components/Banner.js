"use client";

import { useEffect, useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ScrollReveal } from "./ScrollReveal";

export const Banner = () => {
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(250);
  const toRotate = ["Frontend Developer", "Frontend Designer"];
  const period = 1000;

  useEffect(() => {
    const tick = () => {
      const i = loopNum % toRotate.length;
      const fullText = toRotate[i];
      const updatedText = isDeleting
        ? fullText.substring(0, text.length - 1)
        : fullText.substring(0, text.length + 1);

      setText(updatedText);

      if (isDeleting) {
        setDelta((prevDelta) => Math.max(prevDelta / 2, 40));
      }

      if (!isDeleting && updatedText === fullText) {
        setIsDeleting(true);
        setDelta(period);
      } else if (isDeleting && updatedText === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setDelta(500);
      }
    };

    const ticker = setInterval(tick, delta);
    return () => clearInterval(ticker);
    // Match the original typewriter timing: restart only after the visible text changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  const downloadCv = () => {
    const link = document.createElement("a");
    link.href = "/ahmed-fathy-CV.pdf";
    link.download = "ahmed-fathy-CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="banner" id="home">
      <Container>
        <Row className="align-items-center">
          <Col xs={12} md={6} xl={7}>
            <ScrollReveal animation="reveal-slide-right" eager>
              <span className="tagline smal">Welcome to my Portfolio</span>
              <h1>
                {`Hi! I'm Ahmed Fathy`}{" "}
                <span className="txt-rotate" data-rotate='[ "Frontend Developer", "Frontend Designer"]'>
                  <span className="wrap">{text}</span>
                </span>
              </h1>
              <p>
                I build fast, responsive websites and web apps with clean, maintainable code. Take a look at my work, and let&apos;s talk about your next project.
              </p>
              <span className="tagline down" onClick={downloadCv}>
                Download CV
              </span>
            </ScrollReveal>
          </Col>
          <Col xs={12} md={6} xl={5}>
            <ScrollReveal animation="reveal-slide-left" eager>
              <img src="/assets/img/header-img.svg" alt="Portfolio illustration" decoding="async" fetchPriority="high" />
            </ScrollReveal>
          </Col>
        </Row>
      </Container>
    </section>
  );
};
