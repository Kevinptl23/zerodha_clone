function RightSection({imageUrl, productName, productDescription, learnMore}) {
    return <>
        <div className="container mt-5">
            <div className="row mt-5">
                <div className="col-5 mt-5 mb-5 p-5">
                    <div className="row p-5">
                        <h1 className="mb-2 fs-2">{productName}</h1>
                        <p className="mb-2 mt-3 fs-5 text-muted lh-base">{productDescription}</p>
                        <p className="fs-5 text-muted">
                            { 
                                {learnMore} && <a href={learnMore}>Learn more → </a>
                            }
                        </p>
                    </div>
                </div>
                 <div className="col-7 mt-5 mb-5 p-5">
                    <img src={imageUrl} alt="Kite" className="img-fluid mb-3" />
                </div>
            </div>
        </div>
    </>
}

export default RightSection;