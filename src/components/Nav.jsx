import './Nav.css'
import { useEffect, useState } from "react";
import { Link } from "react-router";
import logo from '../assets/ActiveCode_Logo.png'
import ig from '../assets/ig.png'
import github from '../assets/github.png'
import linkedin from '../assets/linkedin.png'

const navigationLinks = [
    { to: "/", label: "Home" },
    { to: "/services", label: "Services" },
    { to: "/contact", label: "Contact" },
    { to: "/about", label: "About" },
];

function Nav(){
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(min-width: 821px)');

        const handleViewportChange = (event) => {
            if (event.matches) {
                setIsMenuOpen(false);
            }
        };

        handleViewportChange(mediaQuery);
        mediaQuery.addEventListener('change', handleViewportChange);

        return () => {
            mediaQuery.removeEventListener('change', handleViewportChange);
        };
    }, []);

    useEffect(() => {
        if (!isMenuOpen) {
            return undefined;
        }

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener('keydown', handleEscape);

        return () => {
            window.removeEventListener('keydown', handleEscape);
        };
    }, [isMenuOpen]);

    return (
        <nav id="nav" aria-label="Primary navigation">
            <div className="container">
                <div className="nav-logo">
                    <Link to="/">
                        <img src={logo} alt="logo"></img>
                    </Link>
                </div>

                <div className="nav-links">
                    {navigationLinks.map((link) => (
                        <Link key={link.to} to={link.to}>
                            {link.label}
                        </Link>
                    ))}
                </div>

                <div className="nav-actions">
                    <button
                        type="button"
                        className={`nav-toggle ${isMenuOpen ? 'is-open' : ''}`}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                        onClick={() => setIsMenuOpen((open) => !open)}
                    >
                        <span className="nav-toggle-bar"></span>
                        <span className="nav-toggle-bar"></span>
                        <span className="nav-toggle-bar"></span>
                    </button>

                    <div className="socials">
                        <a href = "https://github.com/activecodeja" target="_blank"><img src={github} alt="github-link"></img></a>
                        <a href="https://www.instagram.com/activecodeja/" target="_blank"><img src={ig} alt="ig-link"></img></a>
                        <a href="https://www.linkedin.com/company/activecodeja" target="_blank"><img src={linkedin} alt="linkedin-link"></img></a>
                    </div>
                </div>
            </div>

            <div
                id="mobile-navigation"
                className={`mobile-nav-panel ${isMenuOpen ? 'is-open' : ''}`}
                aria-hidden={!isMenuOpen}
            >
                <div className="mobile-nav-links">
                    {navigationLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            tabIndex={isMenuOpen ? 0 : -1}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    )
}

export default Nav;
