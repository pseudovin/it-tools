<script lang="ts" setup>
import { NIcon } from 'naive-ui';
import { RouterLink } from 'vue-router';
import { Home2, Menu2 } from '@vicons/tabler';
import { storeToRefs } from 'pinia';
import MenuLayout from '../components/MenuLayout.vue';
import NavbarButtons from '../components/NavbarButtons.vue';
import { useStyleStore } from '@/stores/style.store';
import type { ToolCategory } from '@/tools/tools.types';
import { useToolStore } from '@/tools/tools.store';
import CollapsibleToolMenu from '@/components/CollapsibleToolMenu.vue';

const styleStore = useStyleStore();
const { t } = useI18n();
const toolStore = useToolStore();
const { favoriteTools, toolsByCategory } = storeToRefs(toolStore);

const tools = computed<ToolCategory[]>(() => [
  ...(favoriteTools.value.length > 0 ? [{ name: t('tools.categories.favorite-tools'), components: favoriteTools.value }] : []),
  ...toolsByCategory.value,
]);
</script>

<template>
  <MenuLayout class="menu-layout" :class="{ isSmallScreen: styleStore.isSmallScreen }">
    <template #sider>
      <RouterLink to="/" class="brand-wrapper">
        <div class="brand-lockup">
          <span class="brand-mark" aria-hidden="true"><i /><i /><i /><i /></span>
          <span class="brand-copy">
            <strong>Kotak Tools</strong>
            <small>BY KOTAK DIGITAL</small>
          </span>
        </div>
        <div class="brand-caption">{{ $t('home.subtitle') }}</div>
      </RouterLink>

      <div class="sider-content">
        <div class="sider-section-label">WORKSPACE</div>
        <CollapsibleToolMenu :tools-by-category="tools" />
        <div class="footer">
          <div class="footer-brand">Kotak Digital</div>
          <div>Based on the open-source IT Tools project by</div>
          <a href="https://corentin.tech" target="_blank" rel="noopener noreferrer">Corentin Thomasset</a>
          <div class="footer-copy">© {{ new Date().getFullYear() }} Kotak Digital</div>
        </div>
      </div>
    </template>

    <template #content>
      <div class="topbar">
        <div class="topbar-left">
          <c-button circle variant="text" :aria-label="$t('home.toggleMenu')" @click="styleStore.isMenuCollapsed = !styleStore.isMenuCollapsed">
            <NIcon size="23" :component="Menu2" />
          </c-button>
          <c-tooltip :tooltip="$t('home.home')" position="bottom">
            <c-button to="/" circle variant="text" :aria-label="$t('home.home')">
              <NIcon size="22" :component="Home2" />
            </c-button>
          </c-tooltip>
        </div>
        <div class="topbar-right">
          <span class="topbar-domain">TOOLS.KOTAKDIGITAL.COM</span>
          <NavbarButtons />
        </div>
      </div>
      <slot />
    </template>
  </MenuLayout>
</template>

<style lang="less" scoped>
.topbar { display:flex; align-items:center; justify-content:space-between; min-height:50px; margin-bottom:18px; }
.topbar-left,.topbar-right { display:flex; align-items:center; gap:8px; }
.topbar-domain { color:#64748b; font-size:11px; letter-spacing:.12em; font-weight:700; }
.brand-wrapper {
  position:absolute; display:block; top:0; left:0; width:100%; padding:26px 20px 22px;
  text-decoration:none; border-bottom:1px solid rgba(148,163,184,.13);
  background:linear-gradient(145deg,#182944 0%,#111c30 70%,#14283a 100%);
}
.brand-lockup { display:flex; align-items:center; justify-content:center; gap:11px; }
.brand-mark { display:grid; grid-template-columns:repeat(2,10px); gap:3px; transform:rotate(-4deg); }
.brand-mark i { width:10px; height:10px; display:block; border-radius:3px; background:#38bdf8; }
.brand-mark i:nth-child(2),.brand-mark i:nth-child(3) { background:#6366f1; }
.brand-mark i:nth-child(4) { background:#2dd4bf; }
.brand-copy { display:flex; flex-direction:column; line-height:1.15; }
.brand-copy strong { color:#f8fafc; font-size:21px; font-weight:750; letter-spacing:-.04em; }
.brand-copy small { color:#94a3b8; font-size:9px; letter-spacing:.18em; margin-top:5px; font-weight:700; }
.brand-caption { text-align:center; margin-top:13px; color:#cbd5e1; font-size:11px; }
.sider-content { padding-top:124px; padding-bottom:28px; }
.sider-section-label { margin:0 0 8px 18px; color:#64748b; font-size:10px; font-weight:800; letter-spacing:.16em; }
.footer { margin:30px 16px 0; padding:18px 8px 8px; border-top:1px solid rgba(148,163,184,.13); text-align:center; color:#7f8da3; font-size:11px; line-height:1.8; }
.footer-brand { color:#cbd5e1; font-size:12px; font-weight:700; }
.footer a { color:#94a3b8; text-decoration:underline; text-underline-offset:3px; }
.footer-copy { margin-top:8px; color:#64748b; }
</style>
