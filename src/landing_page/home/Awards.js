import React from "react";

function Awards() {
    return<>
        <div className="container p-5 mt-5">
            <div className="row">
                <div className="col-6">
                    <img src='media\images\largestBroker.svg' alt="Awards image" className="img-fluid mb-5"/>
                </div>

                <div className="col-6">
                    <h1 className="mt-4 mb-3">Largest stock broker in india</h1>
                    <p>2+ million Zerodha client contribute to over 15% of all retail order volumes in india daily by trding and investing in : </p>
                    <div className="row m-4">
                        <ul className="col-6">
                            <li><p>Future and Option</p></li>
                            <li><p>Commodity derivatives</p></li>
                            <li><p>Currency derivatives funds</p></li>
                        </ul>

                        <ul className="col-6">
                            <li><p>Future and Option</p></li>
                            <li><p>Commodity derivatives</p></li>
                            <li><p>Currency derivatives funds</p></li>
                        </ul>
                    </div>
                    <img src='media\images\pressLogos.png' alt="Investors image" className="img-fluid mt-2"/>
                </div>
                
            </div>
        </div>
    </>
}
export default Awards;
