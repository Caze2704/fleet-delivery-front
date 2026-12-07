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
                    <Link to="/">Entregas</Link>
                    <Link to="/vehicles">Veículos</Link>
                </nav>   
            </header>  
        </>
    )
}

export default Header