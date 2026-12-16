import type { Props } from "../types/Props"
import { Link } from "react-router-dom"
import "./header.css"

function Header(props: Props) {
    return (
        <>
            <header>
                <div>
                    <h1>{props.title}</h1>
                </div>
                <nav>
                    <Link to="/deliveries">Entregas</Link>
                    <Link to="/vehicle">Veículos</Link>
                </nav>   
            </header>  
        </>
    )
}

export default Header