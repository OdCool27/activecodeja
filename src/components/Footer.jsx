import './Footer.css'
import {Link} from "react-router";
import footerlogo from '../assets/activecode_logo_footer.png'
import github from '../assets/github-footer.png'
import linkedin from '../assets/linkedin-footer.png'
import instagram from '../assets/instagram-footer.png'

const currentYear = new Date().getFullYear()

function Footer(){
    return(
    <section id="footer">
        <div className="container">
            <div className="top-container">
                <div className="column">
                    <img className="footer-logo" src={footerlogo} alt="logo"/>
                    <p>Empowering Jamaican and Caribbean businesses with innovative tech solutions.</p>
                    <div className="social-links">
                        <img src={github} alt="github icon"/>
                        <img src={instagram} alt="instagram icon"/>
                        <img src={linkedin} alt="linkedin icon"/>
                    </div>
                </div>

                <div className="column">
                    <h4 className="footer-heading">QUICK LINKS</h4>
                    <Link to="/">Home</Link>
                    <Link to="/service">Service</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/portfolio">Portfolio</Link>
                </div>
                <div className="column">
                    <h4 className="footer-heading">SERVICES</h4>
                    <a>Brand Design</a>
                    <a>Web Development</a>
                    <a>App Development</a>
                    <a>AI Integration</a>
                    <a>Custom Software</a>
                </div>
                <div className="column">
                    <h4 className="footer-heading">CONTACTS</h4>
                    <a href="mailto:activecodeja@hotmail.com">activecodeja@hotmail.com</a>
                    <a href="https://wa.me/18765686030" target="_blank">Whatsapp</a>
                </div>
            </div>

            <hr></hr>

            <div className="bottom-container">
                <p> ©{currentYear} ActiveCodeJa | All rights reserved.</p>
            </div>

        </div>
    </section>
    )
}

export default Footer;