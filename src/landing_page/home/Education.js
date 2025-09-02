import React from "react";

function Education() {
    return <>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <img src='media/images/education.svg' alt="Education image" className="img-fluid"/>
          </div>

          <div className="col-md-6 p-5">
            <h1 className="fs-2 mb-4 lg-3">Free and open market education</h1>
            <p className="fs-5 text-muted">Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
            <a style={{textDecoration: "none"}} className="fs-5" href="#">Varsity <i class="fa-solid fa-arrow-right mx-2"></i></a>

            <p className="mt-4 fs-5 text-muted">TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
            <a style={{textDecoration: "none"}} className="fs-5" href="#">TradingQ&A <i class="fa-solid fa-arrow-right mx-2"></i></a>
            
          </div>
        </div>
      </div>
    </>
}

export default Education;