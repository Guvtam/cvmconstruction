import "./../../src/index.css";


const OurCompany = () => {
  return (
    <div> 
      <div className="container-fluid text-center teamGalery">
        <div className="row ">
          <div className="col col-lg-6 col-xl-4">
            <img
              src="./images/19.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-lg-6 col-xl-4 col-xxl-4">
            <img
              src="./images/18.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
          <div className="col col-lg-6 col-xl-4 col-xxl-4">
            <img
              src="./images/22.jpg"
              className="card-img-top zoom-in-image"
              alt="19"
            />
          </div>
        </div>

        <div className="row">
          
          <div className=" col col-lg-6 col-xl-4 col-xxl-4">
            <img src="./images/2.jpg" className="card-img-top zoom-in-image" alt="2" />
          </div>
          <div className="col col-lg-6 col-xl-4 col-xxl-4 ">
            <img src="./images/1.jpg" className="card-img-top zoom-in-image" alt="1" />
          </div>
        </div>

        
      </div>
    </div>
  );
};

export default OurCompany;
