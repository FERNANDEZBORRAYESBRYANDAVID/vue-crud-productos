import { defineStore } from 'pinia'

export const useCarritoStore = defineStore('carrito', {
  state: () => ({
    carrito: [],
  }),

  actions: {
    agregarAlCarrito(producto) {
      const existe = this.carrito.find((p) => p.id === producto.id)
      if (!existe) {
        this.carrito.push({ ...producto })
      }
    },

    eliminarDelCarrito(id) {
      this.carrito = this.carrito.filter((p) => p.id !== id)
    },

    vaciarCarrito() {
      this.carrito = []
    },
  },

  getters: {
    totalArticulos: (state) => state.carrito.length,

    totalPrecio: (state) => {
      return state.carrito.reduce((acc, p) => acc + p.precio, 0)
    },
  },
})
