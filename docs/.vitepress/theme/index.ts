import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import LandingHome from "./components/LandingHome.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("LandingHome", LandingHome);
  },
} satisfies Theme;
