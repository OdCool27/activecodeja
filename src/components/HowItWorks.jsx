import './HowItWorks.css'

const steps = [
    {
        "letter": "A",
        "word": "Approach",
        "description" : "Reach out to us with your idea, business need, or project request, and we’ll begin the conversation.",
    },
    {
        "letter": "C",
        "word": "Consult",
        "description" : "We discuss your goals, brand, audience, features, and the best solution for your business.",
    },
    {
        "letter": "T",
        "word": "Tailor",
        "description" : "We create a custom plan that fits your needs, including the design direction, timeline, and project scope.",
    },
    {
        "letter": "I",
        "word": "Implement",
        "description" : "We design and develop your website, web app, or custom solution with regular updates along the way.",
    },
    {
        "letter": "V",
        "word": "Verify",
        "description" : "We test, review, and refine the project to make sure everything works smoothly and meets your expectations.",
    },
    {
        "letter": "E",
        "word": "Execute",
        "description" : "We launch your project and provide guidance, support, and future improvement options.",
    }
]



function HowItWorks() {
    return (
        <section id="howItWorks">
            <div className="container">
                <h3 className="kicker">How It Works</h3>
                <h2 className="subheading">From Approach to Execution</h2>
                <p className="subtext">Our ACTIVE process is clear, collaborative and<br/>
                    keeps you informed and in control every step<br/>
                    of the way.</p>

                <div className="info-container">
                    {steps.map((step, i) => (
                    <div key={i} className="info">
                        <h4 className="letter">{step.letter}</h4>
                        <p className="word">{step.word}</p>
                        <p className="description">{step.description}</p>
                    </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default HowItWorks;