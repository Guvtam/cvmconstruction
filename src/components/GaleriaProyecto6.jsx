import "./../../src/index.css";

const GaleriaProyecto6 = () => {
  return (
    <div>
      <div className="container-fluid text-center teamGalery">
        <div className="row">
          <div className="col col-md-12">
          <div className="video-container">
            <video width="640" height="360" autoPlay muted loop playsInline>
              <source
                src="./images/Proyecto_airdrie/airdrievideo.mp4"
                type="video/mp4"
              />
              Tu navegador no soporta el elemento de video.
            </video>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col col-md-4 col-lg-4 col-xl-4 col-xxl-4">
            <img
              src="./images/Proyecto_airdrie/airdrie1.jpeg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-md-4 col-lg-4 col-xl-4 col-xxl-4">
            <img
              src="./images/Proyecto_airdrie/airdrie2.jpeg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-md-4 col-lg-4 col-xl-4 col-xxl-4">
            <img
              src="./images/Proyecto_airdrie/airdrie3.jpeg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default GaleriaProyecto6;
