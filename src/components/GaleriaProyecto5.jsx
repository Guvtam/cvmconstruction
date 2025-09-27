import "./../../src/index.css";

const GaleriaProyecto5 = () => {
  return (
    <div>
      <div className="container-fluid text-center teamGalery">
        <div className="row">
          <div className="col col-md-12">
          <div className="video-container">
            <video width="640" height="360" autoPlay muted loop playsInline>
              <source
                src="./images/Proyecto_calgary/calgaryVideo.mp4"
                type="video/mp4"
              />
              Tu navegador no soporta el elemento de video.
            </video>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col col-md-6 col-lg-6 col-xl-6">
            <img
              src="./images/Proyecto_calgary/calgary1.jpeg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-md-6 col-lg-6 col-xl-6 col-xxl-6">
            <img
              src="./images/Proyecto_calgary/calgary2.jpeg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GaleriaProyecto5;
