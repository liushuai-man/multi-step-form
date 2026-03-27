<template>
  <div class="language-switcher">
    <button @click="switchLanguage('zh-CN')">简体中文</button>
    <button @click="switchLanguage('zh-TW')">繁体中文</button>
    <button @click="switchLanguage('en')">English</button>
  </div>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n';
const { locale } = useI18n();
const switchLanguage = (lang: string) => {
  locale.value = lang;
  localStorage.setItem('language', lang);
};
</script>