import "./../../src/index.css";
import { useState } from "react";
import { Modal } from "react-bootstrap";
import GaleriaProyecto1 from "./GaleriaProyecto1";
import GaleriaProyecto2 from "./GaleriaProyecto2";
import GaleriaProyecto3 from "./GaleriaProyecto3";
import GaleriaProyecto4 from "./GaleriaProyecto4";
import GaleriaProyecto5 from "./GaleriaProyecto5";
import GaleriaProyecto6 from "./GaleriaProyecto6";

const Proyectos = () => {
  const [showProject1, setShowProject1] = useState(false);

  const handleProject1 = () => {
    setShowProject1(!showProject1);
  };
  const [showProject2, setShowProject2] = useState(false);

  const handleProject2 = () => {
    setShowProject2(!showProject2);
  };
  const [showProject3, setShowProject3] = useState(false);

  const handleProject3 = () => {
    setShowProject3(!showProject3);
  };
  const [showProject4, setShowProject4] = useState(false);

  const handleProject4 = () => {
    setShowProject4(!showProject4);
  };

  const [showProject5, setShowProject5] = useState(false);

  const handleProject5 = () => {
    setShowProject5(!showProject5);
  };
  const [showProject6, setShowProject6] = useState(false);

  const handleProject6 = () => {
    setShowProject6(!showProject6);
  };
  return (
    <div>
      <div id="projects" className="container-fluid container marketing">
        <div className="row">
          <h2 className="text-center textoAbout" data-aos="fade-up">
            {" "}
            CVM PROJECTS
          </h2>
          <p className="text-center">
            CVM Construction Ltd. Has the skills and expertise needed in framing
            and forming. Our work includes many commercial and residential
            buildings. We are around British Columbia working in Kelowna,
            Tofino, Nanaimo, Victoria and Vancouver.
          </p>
        </div>

        <div className="container-fluid  projectGallery">
          <div className="row">
            <div className="col   col-lg-6 col-xl-6">
              <div
                className="proj1 "
                data-aos="fade-right"
                data-aos-duration="1000"
                data-aos-delay="300"
              >
                <p>KELOWNA</p>
                <h4
                  className="btn btn-warning zoom-in-image"
                  onClick={handleProject1}
                >
                  View Project
                </h4>
              </div>
            </div>

            <div className="col   col-lg-6 col-xl-6">
              <div
                className="proj2 "
                data-aos="fade-left"
                data-aos-duration="1000"
                data-aos-delay="300"
              >
                <p>NANAIMO</p>
                <h4
                  className="btn btn-warning zoom-in-image"
                  onClick={handleProject2}
                >
                  View Project
                </h4>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col   col-lg-6 col-xl-6">
              <div
                className="proj3"
                data-aos="fade-right"
                data-aos-duration="1000"
                data-aos-delay="300"
              >
                <p>TOFINO</p>
                <h4
                  className="btn btn-warning zoom-in-image"
                  onClick={handleProject3}
                >
                  View Project
                </h4>
              </div>
            </div>

            <div className="col   col-lg-6 col-xl-6">
              <div
                className="proj4"
                data-aos="fade-left"
                data-aos-duration="1000"
                data-aos-delay="300"
              >
                <p>VANCOUVER</p>
                <h4
                  className="btn btn-warning zoom-in-image text-center"
                  onClick={handleProject4}
                >
                  View Project
                </h4>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col   col-lg-6 col-xl-6">
              <div
                className="proj5 "
                data-aos="fade-right"
                data-aos-duration="1000"
                data-aos-delay="300"
              >
                <p>CALGARY</p>
                <h4
                  className="btn btn-warning zoom-in-image"
                  onClick={handleProject5}
                >
                  View Project
                </h4>
              </div>
            </div>

            <div className="col   col-lg-6 col-xl-6">
              <div
                className="proj6 "
                data-aos="fade-left"
                data-aos-duration="1000"
                data-aos-delay="300"
              >
                <p>AIRDRIE</p>
                <h4
                  className="btn btn-warning zoom-in-image"
                  onClick={handleProject6}
                >
                  View Project
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal size="xl" show={showProject1} onHide={handleProject1}>
        <Modal.Header closeButton>
          <h2 className="text-center">KELOWNA PROJECT</h2>
        </Modal.Header>
        <Modal.Body>
          <GaleriaProyecto1 />
        </Modal.Body>
      </Modal>
      <Modal size="xl" show={showProject2} onHide={handleProject2}>
        <Modal.Header closeButton>
          <h2 className="text-center">NANAIMO PROJECT</h2>
        </Modal.Header>
        <Modal.Body>
          <GaleriaProyecto2 />
        </Modal.Body>
      </Modal>
      <Modal size="xl" show={showProject3} onHide={handleProject3}>
        <Modal.Header closeButton>
          <h2 className="text-center">TOFINO PROJECT</h2>
        </Modal.Header>
        <Modal.Body>
          <GaleriaProyecto3 />
        </Modal.Body>
      </Modal>
      <Modal size="lg" show={showProject4} onHide={handleProject4}>
        <Modal.Header closeButton>
          <h2 className="text-center">VANCOUVER PROJECT</h2>
        </Modal.Header>
        <Modal.Body>
          <GaleriaProyecto4 />
        </Modal.Body>
      </Modal>
      <Modal size="lg" show={showProject5} onHide={handleProject5}>
        <Modal.Header closeButton>
          <h2 className="text-center">CALGARY PROJECT</h2>
        </Modal.Header>
        <Modal.Body>
          <GaleriaProyecto5 />
        </Modal.Body>
      </Modal>
      <Modal size="xl" show={showProject6} onHide={handleProject6}>
        <Modal.Header closeButton>
          <h2 className="text-center">AIRDRIE PROJECT</h2>
        </Modal.Header>
        <Modal.Body>
          <GaleriaProyecto6 />
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Proyectos;
