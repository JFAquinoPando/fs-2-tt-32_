import { create } from "zustand";
import Producto from "../componentes/Producto";

export const useAlmacenamiento = create(
    (set) => ({
        total: 0,
        cantidad: 0,
        productos: [],
        cambiarCantidad: () => set((estado) => ({
            cantidad: estado.cantidad + 1
        })),
        cambiarTotal: (precio, productoId) => set((estado) => ({
            total: estado.total + precio,
            productos: [...estado.productos, productoId]
        })),
        cerarTodo: () => set(() => ({
            cantidad:0, 
            total: 0,
            productos: []
        }))
    })
)