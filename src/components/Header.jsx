import { NavLink } from "react-router-dom"

export default function Header() {
    return (
        <div className='container'>
            <nav className='navbar navbar-expand-lg bg-body-tertiary'>
                <div className='container'>
                    <NavLink className="nav-link" to="/" >Homepage</NavLink>
                    <NavLink className="nav-link" to="/chisiamo" >Chi siamo</NavLink>
                    <NavLink className="nav-link" to="/prodotti" >Prodotti</NavLink>
                </div>
            </nav>
        </div>
    )
}