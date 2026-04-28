<!-- src/views/HomeView.vue -->
<template>
  <div class="app">
    <aside :class="['menu', { aberto: menuAberto }]">
      <button class="toggle coiny-regular" @click="menuAberto = !menuAberto">
        <!-- seta para fechar -->
        <img
          v-if="menuAberto"
          src="@/assets/seta-esquerda.png"
          alt="Fechar menu"
          class="icon"
        />
        <!-- seta para abrir -->
        <img
          v-else
          src="@/assets/seta-direita.png"
          alt="Abrir menu"
          class="icon"
        />
      </button>
      <ul v-if="menuAberto" class="menu-list">
        <li>HOME</li>
        <li>CLIENTE</li>
        <li>FORMAS DE PAGAMENTO</li>
        <li>SERVIÇOS</li>
        <li>RECEITA</li>
        <li>CONFIGURAÇÃO</li>
      </ul>
    </aside>

    <main class="conteudo">
      <img src="@/assets/logo.png" alt="Logo" class="logo" />
    </main>
  </div>
</template>

<script setup>
import { ref } from "vue";
import "./stylesview/HomeStyle.css"; // importa o CSS separado

const menuAberto = ref(false);
</script>
