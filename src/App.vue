<script setup lang="ts">
import { RouterView, useRoute } from 'vue-router';
import { NGlobalStyle, NMessageProvider, NNotificationProvider, darkTheme } from 'naive-ui';
import { darkThemeOverrides } from './themes';
import { layouts } from './layouts';

const route = useRoute();
const layout = computed(() => route?.meta?.layout ?? layouts.base);
</script>

<template>
  <n-config-provider :theme="darkTheme" :theme-overrides="darkThemeOverrides">
    <NGlobalStyle />
    <NMessageProvider placement="bottom">
      <NNotificationProvider placement="bottom-right">
        <component :is="layout">
          <RouterView />
        </component>
      </NNotificationProvider>
    </NMessageProvider>
  </n-config-provider>
</template>

<style>
html, body {
  height: 100%;
  min-height: 100%;
  margin: 0;
  padding: 0;
  background: #0b1220;
  color-scheme: dark;
}
* { box-sizing: border-box; }
</style>
