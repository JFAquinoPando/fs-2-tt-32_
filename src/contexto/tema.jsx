import { useState, createContext, useContext } from "react";

export const TemaWebContexto = createContext("claro")

export function ProveedorDeTemaWeb({ children }) {
    const [tema, setTema] = useState("claro")

    const cambiarTema = () => {
        setTema((valorPrevio) => (valorPrevio === "claro" ? "oscuro" : "claro"))
    }

    return <TemaWebContexto.Provider value={{ tema, setTema, cambiarTema }}>
        {children}
    </TemaWebContexto.Provider>
}

export function BotonCambiarTema() {
    const { tema, cambiarTema } = useContext(TemaWebContexto)
    return <button onClick={cambiarTema}>
        Cambiar tema a: {tema === "claro" ? "oscuro" : "claro"}
    </button>
}
