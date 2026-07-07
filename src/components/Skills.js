import meter1 from "../assets/img/meter1.svg";
import img1 from "../assets/img/html-5.png";
import img2 from "../assets/img/css-3.png";
import img3 from "../assets/img/bootstrap.png";
import img4 from "../assets/img/tailwind.svg";
import img5 from "../assets/img/json.png";
import img6 from "../assets/img/js.png";
import img7 from "../assets/img/atom.png";
import img8 from "../assets/img/redux.png";
import img9 from "../assets/img/nextdotjs.svg";
import img10 from "../assets/img/typescript.svg";
import meter2 from "../assets/img/meter2.svg";
import meter3 from "../assets/img/meter3.svg";
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import arrow1 from "../assets/img/arrow1.svg";
import arrow2 from "../assets/img/arrow2.svg";
import colorSharp from "../assets/img/color-sharp.png"
import "../App.css"

export const Skills = () => {
  const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 3
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1
    }
  };

  return (
    <section className="skill" id="skills">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="skill-bx bx1 wow zoomIn">
              <h2>Skills</h2>
              <p>Senior Frontend developer with 4+ years experiance in building <br></br>responsive websites and develop all websites with clean code .</p>
              <div className="col-12 flex">
                <div className="item">
                  <img src={img1} className="xxx" alt="img1" />
                  <p>Html5</p>
                </div>
                <div className="item">
                  <img src={img2} className="xxx" />
                  <p>Css3</p>
                </div>
                <div className="item">
                  <img src={img3} className="xxx" />
                  <p>Bootstrap</p>
                </div>
                <div className="item">
                  <img src={img4}  />
                  <p>Tailwind Css</p>
                </div>

              </div>
              <div className="col-12 flex">

                <div className="item">
                  <img src={img5} className="xxx" />
                  <p>Json</p>
                </div>
                <div className="item">
                  <img src={img6} />
                  <p>Javascript</p>
                </div>
                <div className="item">
                  <img src={img10} className="xxx" />
                  <p>Typescript</p>
                </div>
                <div className="item">
                  <img src={img7} className="xxx" />
                  <p>React Js</p>
                </div>
              </div>
              <div className="col-12 flex">
                <div className="item">
                  <img src={img8} className="xxx" />
                  <p>Redux</p>
                </div>
                <div className="item">
                  <img src={img9} className="xxx" />
                  <p>Next Js</p>
                </div>
                
              </div>
            </div>

          </div>
          <div className="col-12">
            <div className="skill-bx bx2 wow zoomIn">
              <h2>What Can I do ?</h2><br />
              {/* <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.<br></br> Lorem Ipsum has been the industry's standard dummy text.</p> */}
              <Carousel responsive={responsive} infinite={true} className="owl-carousel owl-theme skill-slider">
                <div className="item">
                  <img src={meter1} alt="Image" />
                  <h5>Create Websites</h5>
                </div>

                <div className="item">
                  <img src={meter1} alt="Image" />
                  <h5>Develop Websites</h5>
                </div>
                <div className="item">
                  <img src={meter2} alt="Image" />
                  <h5>Create Mobile Application </h5>
                </div>
                {/* <div className="item">
                  <img src={meter2} alt="Image" />
                  <h5>develop Mobile Application</h5>
                </div> */}
              </Carousel>
            </div>

          </div>



        </div>
      </div>
      <img className="background-image-left" src={colorSharp} alt="Image" />
    </section>
  )
}
