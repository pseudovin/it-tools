<script setup lang="ts">
import { useHead } from '@vueuse/head';
import { computed, ref } from 'vue';
import Draggable from 'vuedraggable';
import { IconSearch, IconSparkles } from '@tabler/icons-vue';
import ToolCard from '../components/ToolCard.vue';
import { useToolStore } from '@/tools/tools.store';

const toolStore = useToolStore();
const searchQuery = ref('');
useHead({
  title: 'Kotak Tools — Digital tools. All in one place.',
  meta: [{ name: 'description', content: 'A collection of practical online utilities for developers, IT professionals, and everyday digital tasks.' }],
});

const matchesSearch = (tool: { name: string; description?: string; category?: string }) => {
  const query = searchQuery.value.trim().toLocaleLowerCase();
  if (!query) return true;
  return [tool.name, tool.description ?? '', tool.category ?? ''].some(value => value.toLocaleLowerCase().includes(query));
};
const favoriteTools = computed(() => toolStore.favoriteTools.filter(matchesSearch));
const visibleTools = computed(() => toolStore.tools.filter(matchesSearch));
const newTools = computed(() => toolStore.newTools.filter(matchesSearch));

function onUpdateFavoriteTools() {
  toolStore.updateFavoriteTools(favoriteTools.value);
}
</script>

<template>
  <main class="home-page">
    <section class="hero-panel">
      <div class="hero-eyebrow"><span class="eyebrow-dot" />KOTAK DIGITAL TOOLBOX</div>
      <h1>Digital tools.<br><span>All in one place.</span></h1>
      <p class="hero-description">A carefully selected collection of practical utilities for developers, IT professionals, and everyday digital work.</p>
      <div class="search-wrap">
        <n-input v-model:value="searchQuery" size="large" clearable round placeholder="Search tools by name or category..." aria-label="Search tools">
          <template #prefix><n-icon :component="IconSearch" size="20" /></template>
        </n-input>
        <span class="search-shortcut">Search</span>
      </div>
      <div class="hero-footnote">
        <span><i />Fast, simple, and easy to use</span>
        <span><i />Many tools run directly in your browser</span>
      </div>
    </section>

    <section v-if="favoriteTools.length > 0" class="tool-section">
      <div class="section-heading">
        <div><div class="section-kicker">QUICK ACCESS</div><h2>Your favorites</h2></div>
        <span class="section-count">{{ favoriteTools.length }} saved</span>
      </div>
      <Draggable v-if="!searchQuery.trim()" :list="favoriteTools" class="tool-grid" ghost-class="ghost-favorites-draggable" item-key="name" @end="onUpdateFavoriteTools">
        <template #item="{ element: tool }"><ToolCard :tool="tool" /></template>
      </Draggable>
      <div v-else class="tool-grid"><ToolCard v-for="tool in favoriteTools" :key="tool.path" :tool="tool" /></div>
    </section>

    <section v-if="!searchQuery.trim() && newTools.length > 0" class="tool-section">
      <div class="section-heading"><div><div class="section-kicker">FRESH PICKS</div><h2>Recently added</h2></div></div>
      <div class="tool-grid"><ToolCard v-for="tool in newTools" :key="tool.path" :tool="tool" /></div>
    </section>

    <section class="tool-section">
      <div class="section-heading">
        <div><div class="section-kicker">{{ searchQuery.trim() ? 'SEARCH RESULTS' : 'EXPLORE' }}</div><h2>{{ searchQuery.trim() ? 'Matching tools' : 'All tools' }}</h2></div>
        <span class="section-count">{{ visibleTools.length }} tools</span>
      </div>
      <div v-if="visibleTools.length" class="tool-grid"><ToolCard v-for="tool in visibleTools" :key="tool.path" :tool="tool" /></div>
      <div v-else class="empty-state">
        <n-icon :component="IconSparkles" size="30" />
        <strong>No tools found</strong>
        <span>Try another keyword or category.</span>
      </div>
    </section>

    <footer class="home-footer"><span>Made for useful work.</span><span>© {{ new Date().getFullYear() }} Kotak Digital</span></footer>
  </main>
</template>

<style lang="less" scoped>
.home-page { max-width:1480px; margin:0 auto; padding:0 0 28px; }
.hero-panel {
  position:relative; overflow:hidden; padding:clamp(28px,5vw,58px);
  border:1px solid rgba(129,158,198,.18); border-radius:24px;
  background:radial-gradient(ellipse at 87% 12%,rgba(79,70,229,.24),transparent 38%),radial-gradient(ellipse at 12% 100%,rgba(6,182,212,.12),transparent 38%),linear-gradient(135deg,#17243a 0%,#111c30 72%,#12273a 100%);
  box-shadow:0 18px 55px rgba(0,0,0,.16);
}
.hero-eyebrow { display:flex; align-items:center; gap:9px; color:#9fb4d0; font-size:10px; font-weight:800; letter-spacing:.18em; }
.eyebrow-dot { width:7px; height:7px; border-radius:99px; background:#2dd4bf; box-shadow:0 0 14px rgba(45,212,191,.8); }
.hero-panel h1 { margin:21px 0 12px; color:#f8fafc; font-size:clamp(34px,5vw,54px); line-height:1.08; letter-spacing:-.055em; font-weight:800; }
.hero-panel h1 span { color:#7dd3fc; }
.hero-description { max-width:650px; margin:0; color:#a7b6cb; font-size:15px; line-height:1.7; }
.search-wrap { display:flex; align-items:center; position:relative; max-width:690px; margin-top:30px; }
.search-wrap :deep(.n-input) { background:#0d1728; border:1px solid rgba(148,163,184,.27); box-shadow:0 8px 24px rgba(0,0,0,.14); }
.search-wrap :deep(.n-input .n-input__input-el) { height:48px; color:#f8fafc; }
.search-wrap :deep(.n-input .n-input__placeholder) { color:#71819a; }
.search-shortcut { position:absolute; right:14px; color:#64748b; border:1px solid rgba(148,163,184,.2); border-radius:6px; padding:2px 7px; font-size:10px; pointer-events:none; }
.hero-footnote { display:flex; flex-wrap:wrap; gap:18px; margin-top:18px; color:#8396b1; font-size:11px; }
.hero-footnote span { display:flex; align-items:center; gap:7px; }
.hero-footnote i { width:5px; height:5px; background:#2dd4bf; border-radius:50%; }
.tool-section { margin-top:34px; }
.section-heading { display:flex; align-items:end; justify-content:space-between; margin-bottom:14px; }
.section-kicker { color:#72839d; font-size:9px; font-weight:800; letter-spacing:.17em; margin-bottom:4px; }
.section-heading h2 { margin:0; color:#e5edf7; font-size:20px; font-weight:700; letter-spacing:-.025em; }
.section-count { color:#7f91aa; font-size:11px; padding-bottom:3px; }
.tool-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:13px; }
.empty-state { display:flex; flex-direction:column; align-items:center; justify-content:center; gap:9px; padding:48px 12px; color:#7e91aa; border:1px dashed rgba(148,163,184,.22); border-radius:16px; }
.empty-state strong { color:#cbd5e1; font-size:15px; }
.empty-state span { font-size:12px; }
.home-footer { display:flex; align-items:center; justify-content:space-between; margin-top:44px; padding-top:18px; border-top:1px solid rgba(148,163,184,.12); color:#64748b; font-size:11px; }
.ghost-favorites-draggable { opacity:.4; border:1px dashed #64748b; }
@media (max-width:1200px) { .tool-grid { grid-template-columns:repeat(3,minmax(0,1fr)); } }
@media (max-width:850px) { .tool-grid { grid-template-columns:repeat(2,minmax(0,1fr)); } }
@media (max-width:560px) { .hero-panel { padding:25px 20px; border-radius:18px; } .hero-panel h1 { font-size:35px; } .hero-description { font-size:13px; } .tool-grid { grid-template-columns:1fr; } .home-footer { gap:10px; flex-direction:column; align-items:flex-start; } .search-shortcut { display:none; } }
</style>
