import "./../../src/index.css";

const GaleriaProyecto2 = () => {
  return (
    <div>
      <div className="container-fluid text-center teamGalery">
        <div className="row">
          <div className="col col-lg-6 col-xl-4">
            <img
              src="./images/Proyecto_nanaimo/nanaimo1.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-lg-6 col-xl-4 col-xxl-4">
            <img
              src="./images/Proyecto_nanaimo/nanaimo2.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-lg-6 col-xl-4 col-xxl-4">
            <img
              src="./images/Proyecto_nanaimo/nanaimo3.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
        </div>

       
      </div>
    </div>
  );
};

export default GaleriaProyecto2;
