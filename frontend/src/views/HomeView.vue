<script setup>
import { ref } from "vue";
import {
  Home,
  User,
  CreditCard,
  Settings,
  DollarSign,
  ArrowLeft,
  ArrowRight,
  LogOut
} from "lucide-vue-next";

import "./stylesview/HomeStyle.css";

const menuAberto = ref(false);

const imagemPerfil = ref(null);

function selecionarImagem(event) {
  const file = event.target.files[0];
  if (file) {
    imagemPerfil.value = URL.createObjectURL(file);
  }
}
</script>

<template>
  <div class="app">
    <aside :class="['menu', { aberto: menuAberto }]">

      <button class="toggle" @click="menuAberto = !menuAberto">
        <ArrowLeft v-if="menuAberto" />
        <ArrowRight v-else />
      </button>

      <div v-if="menuAberto" class="perfil">

        <label class="avatar">
          <input type="file" accept="image/*" @change="selecionarImagem" hidden />

          <img v-if="imagemPerfil" :src="imagemPerfil" />
          <span v-else>+</span>
        </label>

        <a href="#" class="perfil-link">MEU PERFIL</a>
      </div>

      <ul v-if="menuAberto" class="menu-list">
        <li><Home /> <span>HOME</span></li>
        <li><User /> <span>CLIENTE</span></li>
        <li><CreditCard /> <span>FORMAS DE PAGAMENTO</span></li>
        <li>< /> <span>SERVIÇOS</span></li>
        <li><DollarSign /> <span>RECEITA</span></li>
        <li><Settings /> <span>CONFIGURAÇÃO</span></li>
      </ul>

<div v-if="menuAberto" class="menu-footer">
  <button class="btn-sair" @click="sair">
    <LogOut />
    <span>SAIR</span>
  </button>
</div>

    </aside>

    <main class="conteudo"></main>
  </div>
</template>