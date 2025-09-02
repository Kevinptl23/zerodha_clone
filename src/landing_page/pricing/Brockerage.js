function Brockerage(){
    return <>
        <div className="container">
            <div className="row border-top p-5">
                <div className="col-8 p-3 text-center">
                    <a href="#">
                        <h1 className="fs-5">Brockerage calculator</h1>
                    </a>
                    <ul style={{textAlign: "left", lineHeight: "3"}} 
                        className="text-muted">
                        <li>Call & trade RMS  autsquadOff</li>
                        <li>Digital contract notes will be sent via e-mail.</li>
                        <li>Physcal copies of contract, if requires.</li>
                        <li>For NRI account (non-PIS) 0.5% of rs.100.</li>
                        <li>For NRI (PIS), 0.5% or rs.2000 per executed order for equality.</li>
                        <li>if the account in debit balance, any order placed will be charged rs.400pre executed order.</li>
                    </ul>
                </div>
                <div className="col-4 p-3">
                    <a href="#">
                        <h1 className="fs-5">List of charges</h1>
                    </a>
                </div>
            </div>
        </div>
    </>
}

export default Brockerage;