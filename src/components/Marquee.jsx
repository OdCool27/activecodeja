import './Marquee.css'

function Marquee(){

    return (
        <section id="marquee">
            <div className="container">
                <div className="marquee-track">
                    <span className="marquee-text">100% Client Focused</span>
                    <span className="separator">•</span>
                    <span className="marquee-text">Fast Turnaround Time</span>
                    <span className="separator">•</span>
                    <span className="marquee-text">Reliable Support</span>
                    <span className="separator">•</span>
                    <span className="marquee-text">Full Stack Capabilities</span>

                    <span className="separator">•</span>
                    <span className="marquee-text">100% Client Focused</span>
                    <span className="separator">•</span>
                    <span className="marquee-text">Fast Turnaround Time</span>
                    <span className="separator">•</span>
                    <span className="marquee-text">Reliable Support</span>
                    <span className="separator">•</span>
                    <span className="marquee-text">Full Stack Capabilities</span>
                </div>
            </div>
        </section>
    )

}

export default Marquee;