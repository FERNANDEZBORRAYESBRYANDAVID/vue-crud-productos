<template>
  <canvas id="matrix-canvas"></canvas>

  <nav class="navbar-custom">
    <router-link to="/" class="navbar-brand-custom"> <span>//</span> TIENDA_VUE </router-link>
    <ul class="nav-links">
      <li><router-link to="/">inicio</router-link></li>
      <li><router-link to="/productos">productos</router-link></li>
      <li>
        <router-link to="/carrito">carrito [{{ carritoStore.totalArticulos }}]</router-link>
      </li>
    </ul>
  </nav>

  <div class="page-container">
    <router-view />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useCarritoStore } from './stores/useCarritoStore'

const carritoStore = useCarritoStore()

onMounted(() => {
  const canvas = document.getElementById('matrix-canvas')
  const ctx = canvas.getContext('2d')

  canvas.width = window.innerWidth
  canvas.height = window.innerHeight

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
  })

  const chars =
    'アイウエオカキクケコサシスセソタチツテトナニヌネノ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const fontSize = 14
  const columns = Math.floor(canvas.width / fontSize)
  const drops = Array(columns).fill(1)

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    ctx.fillStyle = '#00ff88'
    ctx.font = `${fontSize}px JetBrains Mono, monospace`

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)]
      ctx.fillStyle = i % 3 === 0 ? '#ffffff' : '#00ff88'
      ctx.fillText(char, i * fontSize, drops[i] * fontSize)

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0
      }
      drops[i]++
    }
  }

  setInterval(draw, 40)
})
</script>

<style scoped>
#matrix-canvas {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  opacity: 0.15;
}
</style>
