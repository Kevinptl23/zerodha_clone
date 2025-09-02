function Hero(){
    return <>
        <div className="container" id="supportHero">
            <div className="p-5" id="supportWrapper"> 
                <h1 className="fs-3">Support Portal</h1>
                <a href="#"  style={{color: "white", textDecoration: "underline"}}> Track Tickets</a>
            </div>
            <div className="row p-5 m-auto">
                <div className="col-6 p-5">
                    <h1 className="fs-3 mb-4">Search for an answer or browse help topics to create a ticket</h1>
                    <input style={{height: "30%"}} type="text" className="form-control mb-4" placeholder="Eg: how do i activate F&O, why is my order getting rejected..." />
                    <a href="#" className="me-3" style={{color: "white", textDecoration: "underline"}}>Track account opening</a> 
                    <a href="#" className="me-3" style={{color: "white", textDecoration: "underline"}}>Track segment activation</a>
                    <a href="#" className="me-3" style={{color: "white", textDecoration: "underline"}}> Intraday margins </a>
                    <a href="#" className="me-3" style={{color: "white", textDecoration: "underline"}}>Kite user manual</a>
                </div> 
                <div className="col-6 p-5">
                    <h1 className="fs-3 mb-4">Featured</h1>
                    <a href="#" className="m-4"  style={{color: "white", textDecoration: "underline", lineHeight: "2rem"}}>1. Current Takeovers and Delisting - January 2024</a> <br></br>
                    <a href="#" className="m-4"  style={{color: "white", textDecoration: "underline"}}>2. Latest Intraday leverages - MIS & CO</a>
                </div>
            </div>
        </div>
    </>
}

export default Hero;