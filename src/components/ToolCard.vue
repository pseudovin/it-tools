<script setup lang="ts">
import { useThemeVars } from 'naive-ui';
import FavoriteButton from './FavoriteButton.vue';
import type { Tool } from '@/tools/tools.types';

const props = defineProps<{ tool: Tool & { category: string } }>();
const { tool } = toRefs(props);
const theme = useThemeVars();
</script>

<template>
  <router-link :to="tool.path" class="tool-card-link">
    <c-card class="tool-card">
      <div class="tool-card-top">
        <div class="tool-icon"><n-icon size="27" :component="tool.icon" /></div>
        <div class="tool-card-actions">
          <span v-if="tool.isNew" class="new-label" :style="{ backgroundColor: theme.primaryColor }">{{ $t('toolCard.new') }}</span>
          <FavoriteButton :tool="tool" />
        </div>
      </div>
      <div class="tool-title">{{ tool.name }}</div>
      <div class="tool-description">{{ tool.description }}</div>
      <div class="tool-category">{{ tool.category }}</div>
    </c-card>
  </router-link>
</template>

<style lang="less" scoped>
.tool-card-link { display:block; min-width:0; color:inherit; text-decoration:none; }
.tool-card { height:100%; min-height:166px; border-radius:16px !important; border:1px solid rgba(126,151,185,.18) !important; background:linear-gradient(145deg,#172338 0%,#131e30 100%) !important; box-shadow:0 5px 18px rgba(0,0,0,.10) !important; transition:transform .18s ease,border-color .18s ease,box-shadow .18s ease !important; }
.tool-card-link:hover .tool-card { transform:translateY(-3px); border-color:rgba(99,102,241,.72) !important; box-shadow:0 12px 28px rgba(0,0,0,.2),0 0 0 1px rgba(99,102,241,.12) !important; }
.tool-card :deep(.n-card__content) { height:100%; display:flex; flex-direction:column; padding:17px !important; }
.tool-card-top { display:flex; align-items:center; justify-content:space-between; margin-bottom:15px; }
.tool-icon { display:flex; align-items:center; justify-content:center; width:42px; height:42px; border-radius:12px; color:#7dd3fc; background:rgba(56,189,248,.10); border:1px solid rgba(56,189,248,.12); }
.tool-card-actions { display:flex; align-items:center; gap:8px; }
.new-label { padding:3px 8px; border-radius:99px; color:#fff; font-size:9px; font-weight:800; letter-spacing:.04em; }
.tool-title { color:#e5edf7; font-size:14px; font-weight:700; line-height:1.35; margin-bottom:6px; }
.tool-description { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; color:#91a1b7; font-size:11px; line-height:1.55; min-height:34px; }
.tool-category { margin-top:auto; padding-top:11px; color:#6f83a0; font-size:9px; font-weight:800; text-transform:uppercase; letter-spacing:.1em; }
</style>
