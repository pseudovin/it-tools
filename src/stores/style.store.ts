import { useDark, useMediaQuery, useStorage } from '@vueuse/core';
import { defineStore } from 'pinia';
import { type Ref, watch } from 'vue';

export const useStyleStore = defineStore('style', {
  state: () => {
    const isDarkTheme = useDark({ storageKey: 'kotak-tools-theme', initialValue: 'dark' });
    isDarkTheme.value = true;
    const isSmallScreen = useMediaQuery('(max-width: 700px)');
    const isMenuCollapsed = useStorage('isMenuCollapsed', isSmallScreen.value) as Ref<boolean>;

    watch(isDarkTheme, (value) => {
      if (!value) isDarkTheme.value = true;
    });
    watch(isSmallScreen, v => (isMenuCollapsed.value = v));

    return { isDarkTheme, isMenuCollapsed, isSmallScreen };
  },
});
