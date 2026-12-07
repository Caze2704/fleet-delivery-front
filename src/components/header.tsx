import type { Props } from "../types/Props"
import { Link } from "react-router-dom"

function Header(props: Props) {
    return (
        <div>
            <h1>{props.title}</h1>
            <Link to="/">Entregas</Link>
            <Link to="/vehicles">Veículos</Link>
        </div>
    )
}

export default Header