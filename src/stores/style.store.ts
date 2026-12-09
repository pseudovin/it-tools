import { useDark, useMediaQuery, useStorage, useToggle } from '@vueuse/core';
import { defineStore } from 'pinia';
import { type Ref, watch } from 'vue';

export const useStyleStore = defineStore('style', {
  state: () => {
    // Keep the existing theme state/toggle logic for compatibility.
    // The public interface deliberately hides the theme toggle and stays dark-only.
    const isDarkTheme = useDark({ storageKey: 'kotak-tools-theme', initialValue: 'dark' });
    const toggleDark = useToggle(isDarkTheme);
    isDarkTheme.value = true;

    const isSmallScreen = useMediaQuery('(max-width: 700px)');
    const isMenuCollapsed = useStorage('isMenuCollapsed', isSmallScreen.value) as Ref<boolean>;

    watch(isDarkTheme, (value) => {
      if (!value) isDarkTheme.value = true;
    });
    watch(isSmallScreen, v => (isMenuCollapsed.value = v));

    return {
      isDarkTheme,
      toggleDark,
      isMenuCollapsed,
      isSmallScreen,
    };
  },
});
