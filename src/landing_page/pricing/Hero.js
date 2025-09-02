function Hero(){
    return <>
        <div className="container">
            <div className="row m-5 p-5 text-center border-bottom">
                <h1 className="fs-2">Charges</h1>
                <p className="text-muted">List of all charges and taxes</p>
            </div>

            <div className="row">
                <div className="col-4 mb-5 p-5 text-center text-muted">
                    <img src='media/images/pricingMF.svg' alt="Charges image" className="img-fluid m-auto mt-5 mb-5" style={{width: "80%"}}/>
                    <h1 className="fs-3">Free equity delivery</h1>
                    <p>All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.</p>
                </div>

                <div className="col-4 mb-5 p-5 text-center text-muted">
                    <img src='media\images\intradayTrades.svg' alt="Charges image" className="img-fluid m-auto mt-5 mb-5" style={{width: "80%"}}/>
                    <h1 className="fs-3">Intraday and F&O trades</h1>
                    <p>Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades. Flat ₹20 on all option trades.</p>
                </div>

                <div className="col-4 mb-5 p-5 text-center text-muted">
                    <img src='media/images/pricingMF.svg' alt="Charges image" className="img-fluid m-auto mt-5 mb-5" style={{width: "80%"}}/>
                    <h1 className="fs-3">Free direct MF</h1>
                    <p>All direct mutual fund investments are absolutely free — ₹ 0 commissions & DP charges.</p>
                </div>
            </div>
        </div>
    </>
}

export default Hero;