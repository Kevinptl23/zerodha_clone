function LeftSection({imageUrl, productName, productDescription, tryDemo, learnMore, googlePlayBadge, appStoreBadge}) {
    return <>
        <div className="container p-5 m-5 border-top">
            <div className="row mb-5">
                <div className="col-7 mt-5 mr-5">
                    <img src={imageUrl} alt="Kite" className="img-fluid mb-3" style={{width: "90%"}} />
                </div>
                <div className="col-5 mt-5 ml-5">
                    <div className="row p-5">
                        <h1 className="fs-2">{productName}</h1>
                        <p className="mb-2 fs-5 text-muted">{productDescription}</p>
                        <p className="fs-5 text-muted">
                            <a href={tryDemo} className="me-5">Try demo → </a>
                            <a href={learnMore}>Learn more → </a>
                        </p>
                        <div>
                            <a href={googlePlayBadge}><img src="media/images/googlePlayBadge.svg" className="me-4" style={{width: "40%"}}></img></a>
                            <a href={appStoreBadge}><img src="media\images\appstoreBadge.svg" style={{width: "40%"}}></img></a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default LeftSection;