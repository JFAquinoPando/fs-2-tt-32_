import { useState } from "react"
import { Link } from "react-router-dom"
import { useAlmacenamiento } from "../almacenamiento/useAlmacenamiento"


export default function Producto({mal_id, index, title, score, duration, imagen,precio}) {


    const {cambiarCantidad, cambiarTotal, productos} = useAlmacenamiento()    
    const handleClick = (e) => {
        /* setEnCarrito((valorPrevio) => !valorPrevio ) */
        cambiarCantidad()
        cambiarTotal(parseInt(precio), mal_id)
    }

    return (
        <article key={`${mal_id}`}>
            <Link to={`/interna/${mal_id}`} key={`${mal_id}`}>
                <div className='test'>
                    <img src={imagen} alt={title} />
                </div>
                <h3>{title}</h3>
            </Link>
            <div>
                <strong>Puntuación:</strong> <span>{score}</span>
                <hr />
                <strong>Duración:</strong> <span>{duration}</span>
                <hr />
                <strong>Precio: Gs.</strong> <span>
                    {precio}
                </span>
            </div>
            <button disabled={productos.includes(mal_id)} onClick={handleClick}>Comprar</button>
        </article>
    )
}