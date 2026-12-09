<script setup lang="ts">
import { IconInfoCircle } from '@tabler/icons-vue';
</script>
<template>
  <c-tooltip :tooltip="$t('home.nav.about')" position="bottom">
    <c-button circle variant="text" to="/about" :aria-label="$t('home.nav.aboutLabel')">
      <n-icon size="23" :component="IconInfoCircle" />
    </c-button>
  </c-tooltip>
</template>
