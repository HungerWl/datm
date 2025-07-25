<template>
  <div v-for="item in 100">
    <a-space wrap>
      {{ item }}
    </a-space>
  </div>
</template>

<script setup>
import * as api from "@/api/user.js";

const login = async () => {
  const res = await api.userLogin({
    username: "admin",
    password: "123456",
  });
  console.log(res);
};
login();
</script>

<style lang="scss" scoped></style>
