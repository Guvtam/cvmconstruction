import React from "react";


function NavBar() {
  return (
    <section id="navbar">
      <nav className="navbar navbar-expand-sm navbar-expand-md bg-light fixed-top navbar-no-transparency">
        <div className="container-fluid">
          <a className="navbar-brand" href="/">
            <img src="./images/logo.jpg" alt="" className="logo-cvm" />
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" href="/">
                  HOME
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="#ourCompany">
                  OUR COMPANY
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link active" href="#projects">
                  PROJECTS
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link active" href="#contact">
                  CONTACT
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </section>
  );
}
export default NavBar;
