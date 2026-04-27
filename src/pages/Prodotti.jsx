import { Link } from "react-router-dom"

export default function Prodotti(props) {

    const { prodotti } = props

    return (
        <div className="container d-flex flex-wrap gap-3" >
            {
                prodotti.map((prodotto) => (
                    <div key={prodotto.id} className="card d-flex justify-content-between align-item-center" style={{ width: "250px" }}>
                        <img src={prodotto.image} alt={prodotto.title} />
                        <div className="card-body">
                            <h4>{prodotto.title}</h4>
                            <span>{prodotto.description}</span>
                            <Link to={`/prodotti/${prodotto.id}`} className="btn btn-dark">vedi dettagli</Link>
                        </div>
                    </div>
                ))}
        </div>
    )
}