import './AboutActiveCode.css'
import program from '../assets/program-window.png'
import bullet from '../assets/bullet.png'
import ProgramWindow from "./ProgramWindow.jsx";

function AboutActiveCode(){
    return (
        <section id="aboutActiveCode">
            <div className="container">
                <h3 className="kicker">About ActiveCode</h3>
                <h2 className="subheading">Passion for Innovation<br/>With a Caribbean Heartbeat</h2>
                <p className="subtext">We combine world-class technical expertise with an<br/>
                    intimate understanding of the business landscape.</p>

                <div className="points">
                    <div className="point">
                        <img src={bullet} alt="" className="bullet"/>
                        <p>Locally Rooted, Globally Minded<br/>
                            <span className="mini-text">Built in Jamaica, designed with international standards and reach in mind.</span>
                        </p>
                    </div>

                    <div className="point">
                        <img src={bullet} alt="" className="bullet"/>
                        <p>End-to-End Partnership<br/>
                            <span className="mini-text">We don't just build and disappear, we stay with you through every stage of growth.</span>
                        </p>
                    </div>

                    <div className="point">
                        <img src={bullet} alt="" className="bullet"/>
                        <p>Transparent Pricing<br/>
                            <span className="mini-text">No hidden fees, no jargon. Clear proposals that respect your budget.</span>
                        </p>
                    </div>

                </div>

            </div>
            <div className="program-container">
                <ProgramWindow/>
            </div>
        </section>
    );
}

export default AboutActiveCode;