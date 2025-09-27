import React from "react";
import { Link } from "react-router-dom";

function Footer(){
    return(

        <section id="footer">
            <div className="row ">
            <div className="col ">
              <div className="p-4">
                <h3>CVM Construction</h3>
                <img className="logoFoot " src="./images/logo.jpg" alt="" />
              </div>
              </div>
              <div className="col">
              <div className="p-4">
                <h5>CVM Construction Ltd.</h5>
                <p>725 Queens Avenue, Victoria 8C, V8T 1M2</p>
              </div>
            </div>
            <div className="col">
              <div className="p-4">
                <h5>Phone</h5>
                
                <p>250-986-3165</p>
              </div>
            </div>
            <div className="col">
              <div className="p-4">
                <h5>RRSS</h5>
                <p>
                  <Link to='https://www.facebook.com/profile.php?id=100063744296137&mibextid=ZbWKwl' target="_blank">
                    <img
                      className="logoFootRS"
                      src="./images/facebook.png"
                      alt=""
                    />
                  </Link>
                </p>
                <p>
                  <Link to='https://instagram.com/cvm_construction?igshid=YmMyMTA2M2Y=' target="_blank">
                    <img
                      className="logoFootRS"
                      src="./images/instagram.png"
                      alt=""
                    />
                  </Link>
                </p>
                <p>
                  <Link to='mailto:construction00.cvm.bc@gmail.com?Subject=I need more information '>
                    <img
                      className="logoFootRS"
                      src="./images/gmail.png"
                      alt=""
                    />
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </section>

    );
} export default Footer;