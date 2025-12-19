import { useContext } from "react"
import { TemaWebContexto } from "./../contexto/tema";

export const Item = ({ nombre, edad}) => {
    const { tema } = useContext(TemaWebContexto)

    return (
    <li>Nombre: {nombre} | Edad: {edad} - Tema aplicado: {tema}</li>
)}