import React from "react";
import { Link } from "react-router-dom";

function Contacto() {
  return (
    <section id="contact">
      <div
        className="container marketing container-fluid  "
        data-aos="zoom-in"
        data-aos-duration="1000"
        data-aos-delay="300"
      >
        <h2 className="text-center textoAbout">CONTACT</h2>
        <hr />
        <p className="text-center">To more information contact us.</p>
      </div>
      <div className="container marketing contenedorContacto">
        <div className="row text-center flex-column flex-lg-row">
          <div
            className="col  col-lg-6"
            data-aos="flip-left"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            <div className="contact">
              <p>Phone:</p>
              <p>
                <Link
                  className="btn btn-outline-primary "
                  to="tel:+12509863165"
                >
                  <img className="logoFootRS" src="./images/phone.png" alt="" />
                  +1 250 986 3165
                </Link>
              </p>
              <p>Gmail:</p>
              <p>
                <Link
                  className="btn btn-outline-primary "
                  to='mailto:construction00.cvm.bc@gmail.com?Subject=I need more information '
                >
                  <img className="logoFootRS" src="./images/gmail.png" alt="" />
                  construction00.cvm.bc@gmail.com
                </Link>
              </p>
              <p>Direction: </p>
              <p>725 Queens Ave, Victoria, BC V8T 1M2, Canadá</p>
            </div>
          </div>
          <div
            className="col  col-lg-6"
            data-aos="flip-right"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            <div className="text-center contMapa container marketing">
              <iframe
                className="container-fluid"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2647.178203270978!2d-123.36577098255614!3d48.43391950000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x548f7481a56d233b%3A0x7f4f5de886c9386c!2s725%20Queens%20Ave%2C%20Victoria%2C%20BC%20V8T%201M2%2C%20Canad%C3%A1!5e0!3m2!1ses!2scl!4v1682009062366!5m2!1ses!2scl"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
        <hr />
      </div>
    </section>
  );
}
export default Contacto;
