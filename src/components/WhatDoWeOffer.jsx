import './WhatDoWeOffer.css'
import webDesign from '../assets/web-design.png'
import webApp from '../assets/web-app.png'
import customSoftware from '../assets/custom-software.png'
import mobileApp from '../assets/mobile-app.png'
import aiIntegrate from '../assets/ai-integrate.png'
import network from '../assets/network.png'
import Card from "./Card.jsx";


const services = [
    {
        "heading": "Web Design & Development",
        "text": "Professional, responsive websites that convert visitors into customers. Custom-crafted to reflect your brand identity and business goals.",
        "isAvailable": true,
        "icon": webDesign,
    },
    {
        "heading": "Web Applications",
        "text": "Powerful, scalable web apps built for workflows, portals, e-commerce, and business operations — tailored precisely to your needs.",
        "isAvailable": true,
        "icon": webApp,

    },
    {
        "heading": "Custom Software",
        "text": "Solutions engineered from the ground up. Automate processes, integrate systems, and give your team the tools they deserve.",
        "isAvailable": true,
        "icon": customSoftware,

    },
    {
        "heading": "Mobile Applications",
        "text": "Native and cross-platform mobile apps that deliver seamless experiences for your customers on any device, anywhere.",
        "isAvailable": false,
        "icon": mobileApp,
    },
    {
        "heading": "AI Integration",
        "text": "Integrate intelligent automation, chatbots, and machine learning into your business to boost efficiency and unlock new capabilities.",
        "isAvailable": false,
        "icon": aiIntegrate,

    },
    {
        "heading": "Network and Cybersecurity",
        "text": "End-to-end infrastructure, networking setups, and cybersecurity solutions to keep your business protected and running at peak performance.",
        "isAvailable": false,
        "icon": network,

    }
]

function WhatDoWeOffer(){

    return (
        <section id="whatDoWeOffer">
            <div className="container">
                <h3 className="kicker">What Do We Offer?</h3>
                <h2 className="subheading">Technology Tailored<br/>For Your Business</h2>
                <p className="subtext">From a simple website, to a complex enterprise system, <br/>we deliver solutions that driver real, measurable results.</p>
                <div className="card-container">
                    {services.map((service, index) => (
                        <Card key={index} data={service} />
                    ))}
                </div>
            </div>

        </section>
    )

}

export default WhatDoWeOffer;