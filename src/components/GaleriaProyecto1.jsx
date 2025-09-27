import "./../../src/index.css";

const GaleriaProyecto1 = () => {
  return (
    <div>
      <div className="container-fluid text-center teamGalery">
        <div className="row">
          <div className="col col-lg-6 col-xl-4">
            <img
              src="./images/proyecto_kelowna/kelowna1.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-lg-6 col-xl-4 col-xxl-4">
            <img
              src="./images/proyecto_kelowna/kelowna2.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-lg-6 col-xl-4 col-xxl-4">
            <img
              src="./images/proyecto_kelowna/kelowna3.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default GaleriaProyecto1;
