import { Link, useParams, NavLink } from "react-router-dom"
import { Menu } from "../componentes/Menu"
import CarritoCabecera from "../componentes/CarritoHeader"
import { useEffect, useState } from 'react'
import imagen from "./../assets/default-fallback-image.png"
import Producto from "../componentes/Producto"
import axios from "axios";


export const Home = () => {
    const { idPagina } = useParams()
    const url = "https://api.jikan.moe/v4/anime?page="
    const [animes, setAnimes] = useState([])
    const [pagina, setPagina] = useState(parseInt(idPagina) || 1)

    const [cargando, setCargando] = useState(true)
    /* const handleChange = (e) => {
        setPagina(e.target.value)
    } */


    useEffect(() => {
        if (idPagina) {
            setPagina(parseInt(idPagina))
        }
    }, [idPagina])

    useEffect(() => {
        /* solicitarDatos() */
        setCargando(true)
        axios.get(`${url}${pagina}`).then(
            datos => {
                console.log({datosUsar: datos.data});
                
                setAnimes(datos.data.data || [])
                setCargando(false)
            }
        ).catch(
            error => {
                console.error("Error al obtener animes:", error)
                setAnimes([])
            }
        )



    }, [pagina])


    return (
        cargando ? (
            <>
                <Menu />
                <CarritoCabecera />
                <section className='listado'>
                    {
                        [...Array(10)].map((anime, index) => {
                            return <Producto
                                key={`${index}`}
                                mal_id={""}
                                imagen={imagen}
                                title={"..."}
                                score={0}
                                duration={0}
                                precio={0}
                            />
                        })
                    }
                </section >
                <footer>

                    {[...Array(10)].map((_, indice) => <NavLink
                        activeClassName="activo"
                        key={indice}
                        to={`/${indice + 1}`}
                    >{indice + 1}</NavLink>)}
                </footer>
            </>

        ) : (<>
            <Menu />
            <CarritoCabecera />
            <section className='listado'>
                {
                    animes && Array.isArray(animes) && animes.map((anime, index) => {

                        const { mal_id, images, title, score, duration } = anime

                        return <Producto
                            key={`${mal_id}-${index}`}
                            mal_id={mal_id}
                            imagen={images.webp.image_url}
                            title={title}
                            score={score}
                            duration={duration}
                            precio={(Math.random(0, 1) * 100000 + 10000).toFixed(0)}
                        />

                    })
                }
            </section >
            <footer>

                {[...Array(10)].map((_, indice) => <NavLink
                    activeClassName="activo"
                    key={indice}
                    to={`/${indice + 1}`}
                >{indice + 1}</NavLink>)}
            </footer>
        </>)
    )
}