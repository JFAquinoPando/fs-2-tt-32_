import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { Menu } from "../componentes/Menu"
import CarritoCabecera from "../componentes/CarritoHeader"
import imagen from "./../assets/default-fallback-image.png";

export const Interna = () => {
    const { id } = useParams()
    const [datos, setDatos] = useState({})
    const [cargando, setCargando] = useState(true)
    const url = "https://api.jikan.moe/v4/anime/"

    useEffect(() => {
        setCargando(true)
        fetch(`${url}${id}`).then(
            solicitud => solicitud.json()
        ).then(
            informacion => {
                const { images, title, episodes, synopsis } = informacion.data
                setDatos({
                    imagen: images.webp.image_url,
                    titulo: title,
                    episodios: episodes,
                    sinopsis: synopsis
                })
                setCargando(false)
            }
        )
    }, [id])

    return cargando ? (<>

        <Menu />
        <CarritoCabecera total={0} cantidad={0} />
        <main>
            <h1>Cargando...</h1>
            <figure>
                <img src={imagen} alt="titulo" />
            </figure>
            <h3>Episodios</h3>
            <p>0</p>
            <h3>Sinopsis</h3>
            <p></p>
        </main>

    </>) : <>
        <Menu />
        <CarritoCabecera total={0} cantidad={0} />
        <main>
            <h1>{datos.titulo}</h1>
            <figure>
                <img src={datos.imagen} alt={datos.titulo} />
            </figure>
            <h3>Episodios</h3>
            <p>{datos.episodios}</p>
            <h3>Sinopsis</h3>
            <p>{datos.sinopsis}</p>
        </main>
    </>
}