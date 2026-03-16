<template>
  <div class="inicio-container">
    <div class="terminal-box">
      <div class="terminal-header">
        <span class="dot red"></span>
        <span class="dot yellow"></span>
        <span class="dot green"></span>
        <span class="terminal-title">~/tienda-vue</span>
      </div>
      <div class="terminal-body">
        <p class="terminal-line"><span class="prompt">$</span> system.init()</p>
        <p class="terminal-line"><span class="success">✔</span> Conexión establecida...</p>
        <p class="terminal-line"><span class="success">✔</span> Pinia store cargado...</p>
        <p class="terminal-line"><span class="success">✔</span> Vue Router activo...</p>
        <p class="terminal-line blink-line">
          <span class="prompt">$</span> Bienvenido a <span class="accent">TIENDA_VUE</span>
        </p>
        <p class="terminal-desc">
          Gestiona productos, administra tu inventario y realiza compras desde una sola aplicación.
        </p>
        <div class="btn-group-inicio">
          <router-link to="/productos" class="btn-accent"> → Ver Productos </router-link>
          <router-link to="/carrito" class="btn-outline"> → Ver Carrito </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.inicio-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 75vh;
}

.terminal-box {
  background-color: #111111;
  border: 1px solid #2a2a2a;
  border-radius: 10px;
  width: 100%;
  max-width: 650px;
  box-shadow: 0 0 40px rgba(0, 255, 136, 0.08);
  overflow: hidden;
}

.terminal-header {
  background-color: #1a1a1a;
  padding: 0.7rem 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  border-bottom: 1px solid #2a2a2a;
}

.dot {
  width: 12px;
  height: 12px;
  border-radius: 50%;
}
.dot.red {
  background: #ff5f57;
}
.dot.yellow {
  background: #ffbd2e;
}
.dot.green {
  background: #28ca42;
}

.terminal-title {
  margin-left: 0.5rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: #555;
}

.terminal-body {
  padding: 1.8rem 2rem;
}

.terminal-line {
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.95rem;
  color: #aaa;
  margin-bottom: 0.6rem;
}

.prompt {
  color: #00ff88;
  margin-right: 0.5rem;
}
.success {
  color: #00ff88;
  margin-right: 0.5rem;
}
.accent {
  color: #00ff88;
  font-weight: 700;
}

.blink-line {
  color: #e0e0e0;
  font-size: 1.1rem;
  margin-top: 1rem;
}

.terminal-desc {
  font-family: 'Inter', sans-serif;
  font-size: 0.9rem;
  color: #555;
  margin: 1.2rem 0 1.8rem 0;
  line-height: 1.6;
}

.btn-group-inicio {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
}
</style>
