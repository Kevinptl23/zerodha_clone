import React from "react";

function Pricing() {
    return <>
        <div className="container">
            <div className="row p-5">
                <div className="col-5">
                    <h1 className="fs-2 mb-3">Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href="#" style={{textDecoration: "none"}}>See pricing <i className="fa-solid fa-arrow-right mx-2"></i> </a>
                </div>
                <div className="col-2"></div>
                <div className="col-5">
                    <div className="row text-center">
                        <div className="col border p-2">
                            <h1 className="mb-3 mt-3">₹ 0</h1>
                            <p>Free equaity delivery and <br/> direact mutual funds</p>
                        </div>
                        <div className="col border p-2">
                            <h1 className="mb-3 mt-3">₹ 0</h1>
                            <p>Intraday and F&D</p>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </>
}

export default Pricing;