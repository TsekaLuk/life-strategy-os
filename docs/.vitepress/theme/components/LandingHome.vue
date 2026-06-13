<script setup lang="ts">
import { withBase } from "vitepress";

const loopSteps = [
  "Observe",
  "Model",
  "Position",
  "Bet",
  "Build",
  "Validate",
  "Compound",
  "Review",
];

const entries = [
  {
    label: "FIELD SIGNAL",
    title: "选择战场",
    body: "先判断时代斜率，再投入努力。低 Beta 勤奋不是战略。",
    href: "/zh-CN/01-first-principles",
  },
  {
    label: "WORK CREDIT",
    title: "制造证据",
    body: "用作品、用户、交付记录和时间戳替代长期自我解释。",
    href: "/zh-CN/03-core-models",
  },
  {
    label: "BET DESIGN",
    title: "保留筹码",
    body: "每次押注都提前写清上行、下行、验证信号和 fallback。",
    href: "/zh-CN/06-fallback-design",
  },
];

const templates = [
  ["Personal OKR", "/templates/personal-okr"],
  ["Structural-Hole Map", "/templates/structural-hole-map"],
  ["Bet Log", "/templates/bet-log"],
  ["Weekly Review", "/templates/weekly-review"],
];
</script>

<template>
  <main class="lso-home">
    <nav class="lso-nav" aria-label="Primary">
      <a class="lso-wordmark" :href="withBase('/')">LIFE STRATEGY OS</a>
      <div class="lso-nav-links">
        <a :href="withBase('/zh-CN/00-manifesto')">MANIFESTO</a>
        <a :href="withBase('/zh-CN/03-core-models')">MODELS</a>
        <a :href="withBase('/zh-CN/06-fallback-design')">FALLBACK</a>
        <a href="https://github.com/TsekaLuk/life-strategy-os">GITHUB</a>
      </div>
    </nav>

    <section
      class="lso-hero"
      :style="{ backgroundImage: `url(${withBase('/assets/hero-hacker-growth.png')})` }"
    >
      <div class="lso-hero-copy">
        <p class="lso-eyebrow">OPEN FRAMEWORK / PERSONAL STRATEGY</p>
        <h1>STOP TREATING LIFE AS A SINGLE EXAM</h1>
        <p class="lso-lead">
          Build a long-term system of judgment, assets, structural positioning, and iterative bets.
        </p>
        <div class="lso-actions">
          <a class="lso-button" :href="withBase('/zh-CN/00-manifesto')">READ THE MANIFESTO</a>
          <a
            class="lso-button lso-button-secondary"
            href="https://github.com/TsekaLuk/life-strategy-os"
          >
            VIEW SOURCE
          </a>
        </div>
      </div>
      <div class="lso-scroll">MISSION ↓</div>
    </section>

    <section class="lso-band lso-band-tight">
      <div class="lso-band-inner">
        <p class="lso-eyebrow">MISSION PROFILE</p>
        <h2>从低质量消耗，进入高密度结构洞。</h2>
        <p>
          这不是成功学，也不是反学历。它把个人战略拆成可复盘的增长系统：观察变化、建立模型、选择位置、设计押注、交付作品、接受验证、沉淀资产、复盘现实。
        </p>
      </div>
    </section>

    <section class="lso-band lso-loop-section">
      <div class="lso-band-inner">
        <p class="lso-eyebrow">OPERATING LOOP</p>
        <h2>一套能被现实修正的战略飞轮。</h2>
        <div class="lso-loop" aria-label="Life Strategy OS operating loop">
          <span v-for="step in loopSteps" :key="step">{{ step }}</span>
        </div>
      </div>
    </section>

    <section class="lso-band lso-entry-section">
      <div class="lso-entry-grid">
        <a
          v-for="entry in entries"
          :key="entry.title"
          class="lso-entry"
          :href="withBase(entry.href)"
        >
          <span>{{ entry.label }}</span>
          <strong>{{ entry.title }}</strong>
          <p>{{ entry.body }}</p>
        </a>
      </div>
    </section>

    <section class="lso-band lso-template-section">
      <div class="lso-band-inner lso-template-inner">
        <div>
          <p class="lso-eyebrow">ACTIVATION PATH</p>
          <h2>10 分钟内开始一次真实复盘。</h2>
          <p>先填一个模板，不要先解释人生。把模糊野心压缩成目标、位置、押注、信号和下周检查点。</p>
        </div>
        <div class="lso-template-list">
          <a v-for="[label, href] in templates" :key="label" :href="withBase(href)">{{ label }}</a>
        </div>
      </div>
    </section>

    <footer class="lso-footer">
      <span>THIS FRAMEWORK IMPROVES DECISION QUALITY. IT DOES NOT GUARANTEE OUTCOMES.</span>
      <a :href="withBase('/en/')">ENGLISH</a>
      <a :href="withBase('/zh-CN/00-manifesto')">中文文档</a>
    </footer>
  </main>
</template>
