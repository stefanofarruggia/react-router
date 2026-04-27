import { Link, useParams } from "react-router-dom";

export default function DettaglioProdotti(props) {

    const { prodotti } = props

    const { id } = useParams()

    const prodotto = prodotti.find(p => p.id == id)
    return (
        <div className="card">
            <h3>Dettagli su {id}</h3>
            <div className="card-body">
                {
                    prodotto && (
                        <>
                            <div>
                                <h2>{prodotto.title}</h2>
                                <img src={prodotto.image} alt={prodotto.title} />
                                <span>Prezzo:{prodotto.price}</span>
                                <p>Descrizione prodotto:{prodotto.description}</p>
                                <p>Categoria:{prodotto.category}</p>
                                <p>Voto:{prodotto.rating.rate}</p>
                                <p>Numero recensioni:{prodotto.rating.count}</p>

                                <Link to="/prodotti" className="btn btn-dark">torna ai prodotti</Link>
                            </div>

                        </>
                    )

                }
            </div>

        </div>
    )
}