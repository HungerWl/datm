import { createApp } from "vue";
import "@/assets/styles/indexs.scss";
import router from "@/router";
import Antd from "ant-design-vue";
import App from "./App.vue";

// 创建 Vue 应用实例
const app = createApp(App);

// 挂载应用
app.use(router);
app.use(Antd);
app.mount("#app");
