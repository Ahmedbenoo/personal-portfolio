import { Container, Row, Col, Tab, Nav } from "react-bootstrap";
import { ProjectCard } from "./ProjectCard";
import projImg1 from "../assets/img/term.png";
import projImg2 from "../assets/img/medicate.png";
import projImg3 from "../assets/img/tonsetech3.png";
import projImg4 from "../assets/img/img1.png";
import img3 from "../assets/img/term2.png";
import img4 from "../assets/img/mia.png";
import tkamol from "../assets/img/takamul2.png";
import projImg5 from "../assets/img/tonse2.png";
import projImg6 from "../assets/img/syan.png";
import projImg7 from "../assets/img/mirora.png";
import projImg8 from "../assets/img/eyevisual.png";
import projImg9 from "../assets/img/boliver3.png";
import projImg10 from "../assets/img/reading.png";
import projImg11 from "../assets/img/tadafuq3.png";
import colorSharp2 from "../assets/img/color-sharp2.png";
import arcadia from "../assets/img/arcadia2.png"
import organic from "../assets/img/organic.png"

import 'animate.css';
import TrackVisibility from 'react-on-screen';
// import contents from './content';
export const Projects = () => {

  const projects = [
    {
      title: "MIA Dynamics USA Website",
      description: "live project",
      imgUrl: img4,
      url: "https://miadynamicsusa.com/"
    },
     {
      title: "Takamol Holding",
      description: "live project",
      imgUrl: tkamol,
      url: "https://takamolholding.com/en"
    },
    
    {
      title: "Takamul Website",
      description: "live project",
      imgUrl: projImg4,
      url: "https://tkamol.sa/"
    },
     {
      title: "syan Website",
      description: "Design & Development",
      imgUrl: projImg6,
      url: "https://sayan.pro/"
    },
    
    {
      title: "Arcadia Website",
      description: "live project",
      imgUrl: arcadia,
      url: "https://arcadia-nine-gamma.vercel.app/"
    },
    
     {
      title: "Boliveer Website",
      description: "Live project",
      imgUrl: projImg9,
      url: "https://boliver.vercel.app/"
    },
     {
      title: "Term Website",
      description: "Design & Development",
      imgUrl: img3,
      url: "https://term-dun-eta.vercel.app/"
    },
    
     {
      title: "Organicstore Book",
      description: "Design & Development",
      imgUrl: organic,
      url: "https://new-organic-store.vercel.app/"
    },
    {
      title: "Tadafuq Website",
      description: "live project",
      imgUrl: projImg11,
      url: "https://tadauq.vercel.app/"
    }
    ,
    {
      title: "Tonsetech tecnology",
      description: "live project",
      imgUrl: projImg3,
      url: "https://www.tonsetech.com/"
    },
    {
      title: "Mirora Website",
      description: "Design & Development",
      imgUrl: projImg7,
      url: "https://theme-english.netlify.app/"
    },
    {
      title: "Medicate Website",
      imgUrl: projImg2,
      url: "https://ahmed-mahmoud-medictate.netlify.app/"
    },
    
    
  ];


  const projects2 = [
    {
      title: "MIA Dynamics USA Website",
      description: "live project",
      imgUrl: img4,
      url: "https://miadynamicsusa.com/"
    },
     {
      title: "Takamol Holding",
      description: "live project",
      imgUrl: tkamol,
      url: "https://takamolholding.com/en"
    },
    
    {
      title: "Takamul Website",
      description: "live project",
      imgUrl: projImg4,
      url: "https://tkamol.sa/"
    },
     {
      title: "syan Website",
      description: "Design & Development",
      imgUrl: projImg6,
      url: "https://sayan.pro/"
    },
    
    {
      title: "Tonsetech tecnology",
      description: "live project",
      imgUrl: projImg3,
      url: "https://www.tonsetech.com/"
    },
    
  ];
  const projects3 = [
   {
      title: "Arcadia Website",
      description: "live project",
      imgUrl: arcadia,
      url: "https://arcadia-nine-gamma.vercel.app/"
    },
    {
      title: "Boliveer Website",
      description: "Live project",
      imgUrl: projImg9,
      url: "https://boliver.vercel.app/"
    },
     {
      title: "Term Website",
      description: "Design & Development",
      imgUrl: img3,
      url: "https://term-dun-eta.vercel.app/"
    },
    {
      title: "Organicstore Book",
      description: "Design & Development",
      imgUrl: organic,
      url: "https://new-organic-store.vercel.app/"
    },
    {
      title: "Tadafuq Website",
      description: "live project",
      imgUrl: projImg11,
      url: "https://tadauq.vercel.app/"
    }
  ];

  return (
    <section className="project" id="projects">
      <Container>
        <Row>
          <Col size={12}>
            <TrackVisibility>
              {({ isVisible }) =>
                <div className={isVisible ? "animate__animated animate__fadeIn" : ""}>
                  <h2>Projects</h2><br />
                  {/* <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</p> */}
                  <Tab.Container id="projects-tabs" defaultActiveKey="first">
                    <Nav variant="pills" className="nav-pills mb-5 justify-content-center align-items-center" id="pills-tab">
                      <Nav.Item>
                        <Nav.Link eventKey="first">All Projects</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second">Live Projects</Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="third">Other Projects</Nav.Link>
                      </Nav.Item>
                    </Nav>

                    <Tab.Content id="slideInUp" className={isVisible ? "animate__animated animate__slideInUp" : ""}>
                      <Tab.Pane eventKey="first">
                        <Row>
                          {
                            projects.map((project, index) => {
                              return (
                                <ProjectCard
                                  key={index}
                                  {...project}
                                />
                              )
                            })
                          }
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="second">
                        <Row>
                          {
                            projects2.map((project, index2) => {
                              return (
                                <ProjectCard
                                  key={index2}
                                  {...project}
                                />
                              )
                            })
                          }
                        </Row>
                      </Tab.Pane>
                      <Tab.Pane eventKey="third">
                        <Row>
                          {
                            projects3.map((project, index) => {
                              return (
                                <ProjectCard
                                  key={index}
                                  {...project}
                                />
                              )
                            })
                          }
                        </Row>
                      </Tab.Pane>
                    </Tab.Content>


                  </Tab.Container>
                </div>}
            </TrackVisibility>
          </Col>
        </Row>
      </Container>
      <img className="background-image-right" src={colorSharp2} alt="background-image-right"></img>
    </section>
  )
}
