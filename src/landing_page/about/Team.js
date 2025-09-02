function Team(){
    return <>
        <div className="container p-5">
           
            <div className="row">
                <h4 className="text-center fs-2 mb-5">People</h4>
                <div className="col-6 text-center">
                    <img className="m-4" src="media/images/nithinKamath.jpg" style={{borderRadius: "100%", width: "60%"}}></img>
                    <h5>Nitin Kamnath</h5>
                    <p>Founder, CEO</p>
                </div>

                <div className="col-6">
                    <p>Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during his decade long stint as a trader. Today, Zerodha has changed the landscape of the Indian broking industry.</p>
                    <p>He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data Advisory Committee (MDAC).</p>
                    <p>Playing basketball is his zen.</p>
                    <p>Connect on 
                        <a href="#">Homepage</a>
                        <a href="#">TradingQnA</a> 
                        <a href="#">Twitter</a>
                    </p>
                </div>
            </div>
        </div>
    </>
}

export default Team;