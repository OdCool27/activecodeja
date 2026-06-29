import './Hero.css'
import heroimage1 from '/src/assets/index_bkg1.jpg'
import heroimage2 from '/src/assets/index_bkg2.jpg'
import heroimage3 from '/src/assets/index_bkg3.jpg'
import {useEffect, useState} from "react";

function Hero(){

    const images = [heroimage1, heroimage2, heroimage3]

    const [currentSlide, setCurrentSlide] = useState(0)
    const [imageLoaded, setImageLoaded] = useState(false)

    useEffect(()=>{
        const interval = window.setInterval(() => {
            setCurrentSlide((prev)=>
                prev === images.length - 1 ? 0 : prev + 1
            );
        }, 5000);

        return () => window.clearInterval(interval);
    }, [images.length])



    const words = [
        "Elevate",
        "Upgrade",
        "Empower",
        "Automate",
        "Activate"
    ];

    const [wordIndex, setWordIndex] = useState(0);
    const [displayText, setDisplayText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentWord = words[wordIndex];

        let timeout;

        if (!isDeleting && displayText.length < currentWord.length) {
            // Typing
            timeout = setTimeout(() => {
                setDisplayText(
                    currentWord.substring(0, displayText.length + 1)
                );
            }, 100);
        } else if (!isDeleting && displayText === currentWord) {
            // Pause before deleting
            timeout = setTimeout(() => {
                setIsDeleting(true);
            }, 1500);
        } else if (isDeleting && displayText.length > 0) {
            // Deleting
            timeout = setTimeout(() => {
                setDisplayText(
                    currentWord.substring(0, displayText.length - 1)
                );
            }, 50);
        } else if (isDeleting && displayText.length === 0) {
            // Next word
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
        }

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, wordIndex, words]);


    return(
        <section id="hero">
            <div id="text-overlay">
                <h1>{displayText}
                    <span className="cursor">|</span>
                    <br/>Your Business</h1>
                <p>We deliver end-to-end technology<br></br>
                     solutions, from stunning websites<br></br>
                     and custom web apps to AI integration,<br></br>
                     all engineered to scale your business.
                </p>
                <div className="button-group">
                    <button className="get-started">Get Started</button>
                    <button className="view-catalogue">View Catalogue</button>
                </div>
            </div>

            <div id="overlay">
            </div>

            <div id="hero-image">
                {!imageLoaded && (
                    <div className="hero-skeleton"></div>
                )}

                {images.map((image, index) => (
                    <img
                        key={image}
                        src={image}
                        alt="hero-image"
                        onLoad={() => setImageLoaded(true)}
                        className={`hero-slide ${currentSlide === index ? "active" : ""}`}
                    />
                ))}
            </div>
        </section>
    )
}

export default Hero;
