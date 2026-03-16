<template>
  <div class="form-container">
    <h2 class="page-title">Editar Producto</h2>

    <div class="card-custom">
      <div class="terminal-line-top">
        <span class="prompt">$</span> producto.update(<span class="accent">id: {{ id }}</span
        >)
      </div>

      <div class="form-group">
        <label class="form-label-custom">NOMBRE</label>
        <input v-model="producto.nombre" type="text" class="form-input-custom" />
      </div>

      <div class="form-group">
        <label class="form-label-custom">PRECIO</label>
        <input v-model="producto.precio" type="number" class="form-input-custom" />
      </div>

      <div class="form-actions">
        <button @click="guardar" class="btn-accent">✔ actualizar_producto</button>
        <router-link to="/productos" class="btn-outline"> ✕ cancelar </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useProductoStore } from '../stores/useProductoStore'
import { useRouter, useRoute } from 'vue-router'

const productoStore = useProductoStore()
const router = useRouter()
const route = useRoute()

const id = Number(route.params.id)
const encontrado = productoStore.obtenerProductoPorId(id)

const producto = reactive({ ...encontrado })

function guardar() {
  if (!producto.nombre || !producto.precio) {
    alert('// Error: completa todos los campos')
    return
  }
  productoStore.actualizarProducto(id, { ...producto, precio: Number(producto.precio) })
  router.push('/productos')
}
</script>

<style scoped>
.form-container {
  max-width: 550px;
  margin: 0 auto;
}

.terminal-line-top {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.85rem;
  color: #444;
  margin-bottom: 1.8rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #2a2a2a;
}

.prompt {
  color: #00ff88;
  margin-right: 0.5rem;
}
.accent {
  color: #00ff88;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
  flex-wrap: wrap;
}
</style>
