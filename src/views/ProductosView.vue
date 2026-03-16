<template>
  <div>
    <div class="d-flex-custom">
      <h2 class="page-title">Productos</h2>
      <router-link to="/productos/crear" class="btn-accent"> + nuevo_producto </router-link>
    </div>

    <div v-if="productoStore.productos.length === 0" class="alert-custom">
      // No hay productos registrados en el sistema.
    </div>

    <div v-else class="table-wrapper">
      <table class="table-custom">
        <thead>
          <tr>
            <th>#ID</th>
            <th>nombre</th>
            <th>precio</th>
            <th>acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="producto in productoStore.productos" :key="producto.id">
            <td class="id-cell">{{ producto.id }}</td>
            <td>{{ producto.nombre }}</td>
            <td class="precio-cell">${{ producto.precio.toLocaleString() }}</td>
            <td>
              <div class="actions-group">
                <router-link :to="`/productos/${producto.id}`" class="btn-warning-custom">
                  editar
                </router-link>
                <button @click="eliminar(producto.id)" class="btn-danger-custom">eliminar</button>
                <button @click="agregar(producto)" class="btn-info-custom">+ carrito</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { useProductoStore } from '../stores/useProductoStore'
import { useCarritoStore } from '../stores/useCarritoStore'

const productoStore = useProductoStore()
const carritoStore = useCarritoStore()

function eliminar(id) {
  if (confirm('¿Confirmas eliminar este producto?')) {
    productoStore.eliminarProducto(id)
  }
}

function agregar(producto) {
  carritoStore.agregarAlCarrito(producto)
  alert(`"${producto.nombre}" agregado al carrito ✅`)
}
</script>

<style scoped>
.d-flex-custom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.table-wrapper {
  background-color: #111111;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  overflow: hidden;
}

.id-cell {
  font-family: 'JetBrains Mono', monospace;
  color: #444;
  font-size: 0.8rem;
}

.precio-cell {
  font-family: 'JetBrains Mono', monospace;
  color: #00ff88;
  font-weight: 700;
}

.actions-group {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}
</style>
