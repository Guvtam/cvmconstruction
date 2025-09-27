import React from "react";
import { useState } from "react";
import { Modal } from "react-bootstrap";
import GaleriaNosotros from "./GaleriaNosotros";

function Nosotros() {
  const [showModal, setShowModal] = useState(false);

  const handleModal = () => {
    setShowModal(!showModal);
  };

  return (
    <section id="ourCompany">
      <div
        className="nosotros"
        data-aos="fade-down"
        data-aos-duration="1000"
        data-aos-delay="300"
      >
        <h2 className="textoAbout">QUALIFIED PROFESSIONALS FOR THE PROJECT YOU NEED</h2>

        <p
          className="text-center"
          data-aos="fade-down-left"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          CVM Construction Ltd. Is a family company, we have experience in
          framing and forming. Our professionals have completed a generous
          number of projects on British Columbia. We strive to forge meaningful
          and long-lasting relationships with our clients, driven by our family
          culture and entrepreneurial spirit, we embrace strategic decision,
          dedication and commitment to our employees one every project. We stand
          out for our structure’s construction excellent in buildings and
          houses, ensuring delivery in a timely manner, guaranteeing the quality
          of our services offered.
        </p>
      </div>

      <h3 className="text-center">OUR FIRST WORKERS WITH LMIA</h3>

      <div className="container">
        <div className="row text-center imgInicio flex-column flex-lg-row">
          <div
            className="col"
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            <img 
              src="./images/team/team4.jpeg"
              className="rounded-circle zoom-in-image"
              alt="Team member 1"
            />
          </div>

          <div
            className="col"
            data-aos="fade-up"
            data-aos-offset="300"
            data-aos-duration="1000"
          >
            <img
              src="./images/team/team2.jpeg"
              className="rounded-circle zoom-in-image"
              alt="Team member 2"
            />
          </div>
          <div
            className="col"
            data-aos="fade-left"
            data-aos-offset="300"
            data-aos-duration="1000"
          >
            <img
              src="./images/team/team3.jpeg"
              className="rounded-circle zoom-in-image"
              alt="Team member 2"
            />
          </div>
        </div>
        <h2 className="titulo-cvm-team">CVM Team</h2>
        <div className="row text-center imgInicio flex-column flex-lg-row">
          <div
            className="col"
            data-aos="fade-right"
            data-aos-offset="300"
            data-aos-easing="ease-in-sine"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            <img
              src="./images/19.jpg"
              className="rounded-circle zoom-in-image"
              alt="Team member 1"
            />
          </div>

          
          <div
            className="col"
            data-aos="fade-left"
            data-aos-offset="300"
            data-aos-duration="1000"
          >
            <img
              src="./images/18.jpg"
              className="rounded-circle zoom-in-image"
              alt="Team member 2"
            />
          </div>
        </div>


        <div className="row text-center mt-4">
          <div className="col">
            <button
              className="btnIrAbout btn btn-warning hover-effect"
              onClick={handleModal}
            >
              TEAM GALLERY
            </button>
          </div>
        </div>
      </div>

      <Modal
        dialogClassName="modal-90w"
        size="xl"
        show={showModal}
        onHide={handleModal}
      >
        <Modal.Header closeButton>
          <h2 className="text-center"> TEAM GALLERY</h2>
        </Modal.Header>
        <Modal.Body>
          <GaleriaNosotros />
        </Modal.Body>
      </Modal>
    </section>
  );
}
export default Nosotros;
