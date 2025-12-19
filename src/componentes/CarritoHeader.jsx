import { useAlmacenamiento } from "../almacenamiento/useAlmacenamiento.js"

export default function CarritoCabecera() {

    const {total, cantidad , cerarTodo} = useAlmacenamiento()

    return (<>
        <header>
            <h3>Cantidad de articulos: {cantidad} y precio a pagar: {total} </h3>
            <button onClick={cerarTodo}>Pagar todo</button>
        </header>
    </>)
}