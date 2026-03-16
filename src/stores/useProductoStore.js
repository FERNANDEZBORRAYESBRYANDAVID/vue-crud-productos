import { defineStore } from 'pinia'

export const useProductoStore = defineStore('productos', {
  state: () => ({
    productos: [
      { id: 1, nombre: 'Laptop', precio: 15000 },
      { id: 2, nombre: 'Mouse', precio: 350 },
      { id: 3, nombre: 'Teclado', precio: 550 },
      { id: 4, nombre: 'Monitor', precio: 4500 },
      { id: 5, nombre: 'Audífonos', precio: 800 },
    ],
  }),

  actions: {
    crearProducto(producto) {
      const nuevoId = Date.now()
      this.productos.push({ ...producto, id: nuevoId })
    },

    actualizarProducto(id, productoActualizado) {
      const index = this.productos.findIndex((p) => p.id === id)
      if (index !== -1) {
        this.productos[index] = { ...productoActualizado, id }
      }
    },

    eliminarProducto(id) {
      this.productos = this.productos.filter((p) => p.id !== id)
    },
  },

  getters: {
    obtenerProductoPorId: (state) => (id) => {
      return state.productos.find((p) => p.id === id)
    },
  },
})
