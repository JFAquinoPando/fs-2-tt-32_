import {  useEffect, useState } from 'react'
import './App.css'
import { Tarjeta } from './componentes/Tarjeta'
import { Listado } from './componentes/Listado'
import { BotonCambiarTema, ProveedorDeTemaWeb } from './contexto/tema'

const App = () => {

  const [persona, setPersona] = useState({})
  const [personaje, setPersonaje] = useState({})
  const [id, setId] = useState(0)

  const [listado, setListado] = useState([])

  function handleSubmit(evento) {
    evento.preventDefault()
    console.log({ evento });
    const form = new FormData(evento.target)
    setPersona({
      nombre: form.get("nombre"),
      edad: form.get("edad")
    })
    setListado([...listado, {
      nombre: form.get("nombre"),
      edad: form.get("edad")
    }])
    setId(form.get("personaje"))



  }

  useEffect(() => {
    const tituloWeb = document.querySelector("title")
    tituloWeb.textContent = `último: ${persona.nombre}`

    if (id > 0) {
      fetch(`https://rickandmortyapi.com/api/character/${id}`).then(
        peticion => peticion.json()
      ).then(
        datos => {
          const { id, name, status, image } = datos
          setPersonaje({
            id: id,
            nombre: name,
            estado: status,
            imagen: image
          })
        }
      )
    }


  }, [persona, id])


  return <>
    <ProveedorDeTemaWeb>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="nombre">Nombre:</label>
          <input type="text" name='nombre' placeholder='Juan' />
        </div>
        <div>
          <label htmlFor="edad">Edad:</label>
          <input type="number" name='edad' placeholder='80' />
        </div>
        <div>
          <label htmlFor="personaje">Escoge el personaje por su ID:</label>
          <select name="personaje" id="personaje">
            {
              Array(826).fill(0).map((_, indice) => {
                return <option key={indice + 1} value={indice + 1}>Personaje {indice + 1}</option>
              })
            }
          </select>
        </div>
        <hr />
        <button >Guardar</button>
      </form>
      <hr />
      <Listado listadoPersonas={listado} />
      <hr />
      <Tarjeta imagen={personaje.imagen} nombre={personaje.nombre} estado={personaje.estado} />
      <BotonCambiarTema />
    </ProveedorDeTemaWeb>
  </>
}

export default App
