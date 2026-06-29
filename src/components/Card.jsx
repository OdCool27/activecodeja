import './Card.css'

function Card({ data }) {
    return (
        <div className="card">
            <div className={data.isAvailable ? "isAvailable" : "notAvailable"}>
                <span>Coming Soon</span>
            </div>
            <div className="card-icon">
                <img src={data.icon} alt="icon" />
            </div>
            <h3 className="card-heading">{data.heading}</h3>
            <p className="card-text">{data.text}</p>
        </div>
    )
}

export default Card;