export const Tarjeta = ({nombre, imagen, estado}) => {
    return <article>
        <h3>{nombre}</h3>
        <div>
            <img src={imagen} alt={imagen} />
        </div>
        <h4>{estado}</h4>
    </article>
}