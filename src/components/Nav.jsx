import './Nav.css'
import {Link} from "react-router";
import logo from '../assets/ActiveCode_Logo.png'
import ig from '../assets/ig.png'
import github from '../assets/github.png'
import linkedin from '../assets/linkedin.png'

let links = {
    "ig-link": "https://www.instagram.com/",
    "github-link": "https://github.com/",
}

function Nav(){

    return (
        <section id="nav">
            <div className="container">
                <div className="nav-logo">
                    <Link to="/">
                        <img src={logo} alt="logo"></img>
                    </Link>
                </div>

                <div className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/services">Services</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/about">About</Link>
                </div>

                <div className="socials">
                    <img src={github} alt="github-link"></img>
                    <img src={ig} alt="ig-link"></img>
                    <img src={linkedin} alt="linkedin-link"></img>
                </div>
            </div>
        </section>
    )
}

export default Nav;