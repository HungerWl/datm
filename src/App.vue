<script setup>
import { RouterView, useRoute } from "vue-router";

// 获取当前路由实例
const route = useRoute();
</script>

<template>
  <div id="app">
    <RouterView />
  </div>
</template>
<style>
html,
body,
#app {
  height: 100%;
  margin: 0;
  padding: 0;
}

#app {
  display: flex;
  flex-direction: column;
}
</style>
