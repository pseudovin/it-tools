<script setup lang="ts">
import { useStyleStore } from '@/stores/style.store';

const styleStore = useStyleStore();
const { isMenuCollapsed, isSmallScreen } = toRefs(styleStore);
const siderPosition = computed(() => (isSmallScreen.value ? 'absolute' : 'static'));
</script>

<template>
  <n-layout has-sider>
    <n-layout-sider bordered collapse-mode="width" :collapsed-width="0" :width="240" :collapsed="isMenuCollapsed" :show-trigger="false" :native-scrollbar="false" :position="siderPosition">
      <slot name="sider" />
    </n-layout-sider>
    <n-layout class="content">
      <slot name="content" />
      <div v-show="isSmallScreen && !isMenuCollapsed" class="overlay" @click="isMenuCollapsed = true" />
    </n-layout>
  </n-layout>
</template>

<style lang="less" scoped>
.overlay { position:absolute; top:0; left:0; width:100%; height:100%; background:rgba(2,6,23,.72); backdrop-filter:blur(3px); cursor:pointer; }
.content { background:#0b1220; ::v-deep(.n-layout-scroll-container) { padding:20px clamp(14px,2.4vw,34px) 30px; } }
.n-layout { height:100vh; background:#0b1220; }
</style>
