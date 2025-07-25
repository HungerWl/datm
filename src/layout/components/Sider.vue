<template>
  <a-layout-sider width="200" style="background: #fff">
    <a-menu
      v-model:selectedKeys="selectedKeys2"
      v-model:openKeys="openKeys"
      mode="inline"
      :style="{ height: '100%', borderRight: 0 }"
    >
      <a-sub-menu key="sub1">
        <template #title>
          <div class="flex items-center">
            <SvgIcon name="ant-design:user-outlined" />
            <div>ces</div>
          </div>
        </template>
        <a-menu-item key="1">option1</a-menu-item>
        <a-menu-item key="2">option2</a-menu-item>
        <a-menu-item key="3">option3</a-menu-item>
        <a-menu-item key="4">option4</a-menu-item>
      </a-sub-menu>
      <!-- 其他菜单项 -->
    </a-menu>
  </a-layout-sider>
</template>

<script setup>
import { ref } from "vue";
import SvgIcon from "@/components/svg-icon/index.vue";

const selectedKeys2 = ref(["1"]);
const openKeys = ref(["sub1"]);
</script>
