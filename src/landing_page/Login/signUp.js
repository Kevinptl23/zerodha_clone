import { Link } from "react-router-dom";

function SignUp() {
    return <>
        <div className="container p-5 m-5">
            <div className="row mb-5">\
                <h1 className="fs-2 text-center mb-3">Sign-Up here</h1> 
                <div className="col-7 mt-5 mr-5">
                    <img src="media/images/signup.png" alt="Kite" className="img-fluid mb-3" style={{width: "90%"}} />
                </div>
                <div className="col-5 mt-5 ml-5">
                    <div className="row p-3">
                        <div>
                            <label for="username" className="fs-5 mt-3">Username</label>
                            <input type="text" className="form-control mt-2" id="username" placeholder="Username"/>

                            <label for="email" className="fs-5 mt-3">Email</label>
                            <input type="email" className="form-control mt-2" id="email" placeholder="email" />

                            <label for="password" className="fs-5 mt-3">Password</label>
                            <input type="password" className="form-control mt-2" id="password" placeholder="Password"/>
                            <button style={{width: "25%", padding: "1%"}} className="btn btn-primary fs-5 mt-4">Register</button> 
                            <p>already have an account go to <Link to="/login"><a>Login</a></Link></p>              
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </>
}

export default SignUp;