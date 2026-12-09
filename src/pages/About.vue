<script setup lang="ts">
import { useHead } from '@unhead/vue';

useHead({ title: 'About Kotak Tools' });
</script>

<template>
  <c-markdown :markdown="$t('about.content')" mx-auto mt-50px max-w-700px />
</template>
