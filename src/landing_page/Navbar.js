import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
    <nav style={{backgroundColor: '#eee'}} class="navbar border-bottom navbar-expand-lg bg-body-tertiary">
        <div class="container">
            <a class="navbar-brand" href="#">
                <img style={{width: "25%"}} src="media/images/logo.svg"></img>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item mt-2">
                        <Link class="nav-link active" aria-current="page" to="/">Home</Link>
                    </li>
                    <li class="nav-item mt-2">
                        <Link class="nav-link" to="/about">About</Link>
                    </li>
                    
                    <li class="nav-item mt-2">
                        <Link class="nav-link" to="/products">Products</Link>
                    </li>

                    <li class="nav-item mt-2">
                        <Link class="nav-link" to="/pricing">Pricing</Link>
                    </li>
                    <li class="nav-item mt-2">
                        <Link class="nav-link" to="/support">Support</Link>
                    </li>
                    <li class="nav-item mt-2">
                        <Link class="nav-link" to="/signUp">SignUp</Link>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
    );
}

export default Navbar;