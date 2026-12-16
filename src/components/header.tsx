import { Link } from "react-router-dom"
import "./header.css"

function Header() {
    return (
        <>
            <header>
                <div>
                    <Link to='/' className="header-title">
                        <h1 id="title">Fleet Delivery</h1>
                    </Link>
                </div>
                <nav>
                    <Link to="/delivery">Entregas</Link>
                    <Link to="/vehicle">Veículos</Link>
                </nav>   
            </header>  
        </>
    )
}

export default Header