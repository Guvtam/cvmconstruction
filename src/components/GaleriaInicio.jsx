
import React from "react";
import { Carousel } from "react-bootstrap";

function GaleriaInicio ()  {
  return ( 
    <section id="home">
      
            <Carousel>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="./images/12.jpg"
                  alt="Fourth slide"
                />
                <Carousel.Caption>
                  <h3>CVM CONSTRUCTION LTD.</h3>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="./images/portada.PNG"
                  alt="First slide"
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="./images/6.jpg"
                  alt="Second slide"
                />
                <Carousel.Caption>
                  <h3>EXPERTS IN FRAMING AND FORMING.</h3>
                </Carousel.Caption>
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src="./images/9.jpg"
                  alt="Third slide"
                />
                <Carousel.Caption>
                  <h3>QUALIFIED PROFESSIONALS.</h3>
                </Carousel.Caption>
              </Carousel.Item>
            </Carousel>
       
        
    </section>
  );
};

export default GaleriaInicio;
