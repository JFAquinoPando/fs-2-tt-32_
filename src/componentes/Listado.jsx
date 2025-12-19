import { Item } from "./Item"

export const Listado = ({ listadoPersonas }) => {
    return (
        <ul>
            {listadoPersonas.map(function (p, indice) {
                return <Item key={indice} nombre={p.nombre} edad={p.edad} />
            })}
        </ul>)
}