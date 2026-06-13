import { defineConfig } from "vitepress";

export default defineConfig({
  title: "Life Strategy OS",
  description:
    "An open framework for personal strategy, agency, structural positioning, verifiable work, and iterative bets.",
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: "English", link: "/en/" },
      { text: "中文", link: "/zh-CN/00-manifesto" },
      { text: "GitHub", link: "https://github.com/tseka-luk/life-strategy-os" },
    ],
    sidebar: {
      "/zh-CN/": [
        {
          text: "中文文档",
          items: [
            { text: "宣言", link: "/zh-CN/00-manifesto" },
            { text: "第一性原理", link: "/zh-CN/01-first-principles" },
            { text: "操作系统", link: "/zh-CN/02-operating-system" },
            { text: "核心模型", link: "/zh-CN/03-core-models" },
            { text: "OKR 框架", link: "/zh-CN/04-okr-framework" },
            { text: "案例研究方法", link: "/zh-CN/05-case-study-method" },
            { text: "Fallback 设计", link: "/zh-CN/06-fallback-design" },
            { text: "课程大纲", link: "/zh-CN/07-curriculum" },
            { text: "反模式", link: "/zh-CN/08-anti-patterns" },
            { text: "术语表", link: "/zh-CN/09-glossary" },
            { text: "案例索引", link: "/zh-CN/cases/" },
            { text: "案例模板", link: "/zh-CN/cases/template" },
          ],
        },
      ],
      "/en/": [
        {
          text: "English",
          items: [
            { text: "Overview", link: "/en/" },
            { text: "Glossary", link: "/en/glossary" },
          ],
        },
      ],
    },
    socialLinks: [{ icon: "github", link: "https://github.com/tseka-luk/life-strategy-os" }],
  },
});
