import { useAlmacenamiento } from "../almacenamiento/useAlmacenamiento.js"
import Swal from "sweetalert2";

export default function CarritoCabecera() {

    const {total, cantidad , cerarTodo} = useAlmacenamiento()

    return (<>
        <header>
            <h3>Cantidad de articulos: {cantidad} y precio a pagar: {total} </h3>
            <button onClick={() => {
                cerarTodo()
                Swal.fire({
                    icon: "success",
                    title: "Compra realizada",
                    text: "Muchas gracias por la compra",
                })
            }}>Pagar todo</button>
        </header>
    </>)
}