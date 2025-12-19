import { NavLink } from "react-router-dom"


export const Menu = () => {
    return <nav>
        {/* <a href="/">Inicio</a>
        <a href="/interna/5">Cowboy Bebop: Tengoku no Tobira</a> */}
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/interna/5">Cowboy Bebop: Tengoku no Tobira</NavLink>
    </nav>
}