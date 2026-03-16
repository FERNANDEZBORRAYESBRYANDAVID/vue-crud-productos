<template>
  <div>
    <h2 class="page-title">Carrito</h2>

    <div v-if="carritoStore.carrito.length === 0" class="alert-custom">
      // El carrito está vacío. Agrega productos desde la lista.
    </div>

    <div v-else>
      <div class="table-wrapper">
        <table class="table-custom">
          <thead>
            <tr>
              <th>nombre</th>
              <th>precio</th>
              <th>acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="producto in carritoStore.carrito" :key="producto.id">
              <td>{{ producto.nombre }}</td>
              <td class="precio-cell">${{ producto.precio.toLocaleString() }}</td>
              <td>
                <button
                  @click="carritoStore.eliminarDelCarrito(producto.id)"
                  class="btn-danger-custom"
                >
                  eliminar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="total-card">
        <div class="total-row">
          <span class="total-label">total_articulos</span>
          <span class="total-value">{{ carritoStore.totalArticulos }}</span>
        </div>
        <div class="total-row">
          <span class="total-label">total_precio</span>
          <span class="total-value accent">${{ carritoStore.totalPrecio.toLocaleString() }}</span>
        </div>
        <button @click="carritoStore.vaciarCarrito()" class="btn-danger-custom vaciar-btn">
          🗑 vaciar_carrito
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCarritoStore } from '../stores/useCarritoStore'
const carritoStore = useCarritoStore()
</script>

<style scoped>
.table-wrapper {
  background-color: #111111;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  overflow: hidden;
}

.precio-cell {
  font-family: 'JetBrains Mono', monospace;
  color: #00ff88;
  font-weight: 700;
}

.total-label {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: #555;
}

.total-value {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
  color: #e0e0e0;
}

.total-value.accent {
  color: #00ff88;
  font-size: 1.2rem;
  font-weight: 700;
}

.vaciar-btn {
  margin-top: 1.2rem;
  width: 100%;
  padding: 0.7rem;
  font-size: 0.9rem;
}
</style>
